import { NextResponse } from "next/server";
import { isAdminToken } from "@/lib/metrics/admin-auth";
import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { raiseAlert } from "@/lib/social/alert";

// Vercel Cron が時間どおりに届いているかを見張る（2026-12-13）。
//   GET /internal/cron/watch  (Bearer CRON_SECRET / 管理トークン)   &dry=1 で知らせずに結果だけ返す
// しくみ：送信などの入口は、Vercel Cron から呼ばれると app_settings に「cron_lock:<名前>:<時間枠>」の行を残す（lib/cron-lock.ts）。
//   その行のいちばん新しい時刻が、決めた時間より古ければ「届いていない」とみなして、運営者にメールで知らせる。
// 平日の 18:10（日本時間）に Vercel Cron から呼ぶ（vercel.json）。同じ内容の知らせは12時間に1回まで（raiseAlert の決まり）。
export const dynamic = "force-dynamic";

const WATCH: { name: string; label: string; maxHours: number }[] = [
  { name: "sales-run", label: "法人営業の送信（平日 9:30）", maxHours: 12 },
  { name: "campaign-auto", label: "営業メール・フォームの自動送信（平日 9:40〜17:40、20分おき）", maxHours: 2 },
  { name: "leads-harvest", label: "見込み先さがし（3時間おき）", maxHours: 5 },
  { name: "leads-reinspect", label: "連絡先の調べ直し（1時間おき）", maxHours: 3 },
  { name: "jishu-run", label: "見守りコースの定時の処理（5分おき・6時〜23時）", maxHours: 1 },
];

function isCron(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  return Boolean(secret) && req.headers.get("authorization") === `Bearer ${secret}`;
}

export async function GET(req: Request) {
  if (!isAdminToken(req) && !isCron(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const dry = new URL(req.url).searchParams.get("dry") === "1";
  const supabase = getSupabaseAdmin();
  const now = Date.now();
  const rows: { name: string; label: string; last: string | null; hours: number | null; late: boolean }[] = [];
  for (const w of WATCH) {
    const { data, error } = await supabase.from("app_settings").select("updated_at").like("key", `cron_lock:${w.name}:%`).order("updated_at", { ascending: false }).limit(1);
    if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 502 });
    const last = (data?.[0]?.updated_at as string | undefined) ?? null;
    const hours = last ? Math.round(((now - new Date(last).getTime()) / 3_600_000) * 10) / 10 : null;
    rows.push({ name: w.name, label: w.label, last, hours, late: hours === null || hours > w.maxHours });
  }
  const late = rows.filter((r) => r.late);
  let alerted = false;
  if (late.length && !dry) {
    alerted = await raiseAlert(
      "vercel-cron-late",
      `Vercel Cron が届いていません（${late.length}件）`,
      late.map((r) => `・${r.label}：${r.last ? `最後は ${r.hours} 時間前` : "まだ1回も届いていません"}`).join("\n"),
      "Vercel の画面（Project → Settings → Cron Jobs）で、止まっていないかを確かめてください。わからないときは Claude に調査を依頼してください。",
    );
  }
  return NextResponse.json({ ok: late.length === 0, rows, alerted }, { headers: { "Cache-Control": "no-store" } });
}
