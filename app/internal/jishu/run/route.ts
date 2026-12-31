import { NextResponse } from "next/server";
import { claimIfVercelCron } from "@/lib/cron-lock";
import { isAdminToken } from "@/lib/metrics/admin-auth";
import { runPlusWeekly } from "@/lib/plus/weekly-run";
import { runMimamori } from "@/lib/station/mimamori-store";

// アオハル自習室「見守りコース」の定時の処理（2026-12-28）。中身は lib/station/mimamori-store.ts の runMimamori。
//   GET /internal/jishu/run  + Authorization: Bearer CRON_SECRET（Vercel Cron。5分ごと・日本時間の6時〜23時。vercel.json）
//   GET /internal/jishu/run?token=...（管理トークン）… 手で1回動かす（同じメールは二度送らないので、何度呼んでもよい）
// すること：契約が生きている人について、きょうの予定を見て、入室の記録・未着のお知らせ・当日の報告を出す。月曜の朝は、週の報告。
// 2026-12-31：アオハル プラスルームの「週のまとめ」（月曜の朝7時〜）も、ここから送る。
// 契約している人がいないあいだは、一覧を1回読むだけで終わる。
export const dynamic = "force-dynamic";
export const maxDuration = 60;

function isCron(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  return Boolean(secret) && req.headers.get("authorization") === `Bearer ${secret}`;
}

export async function GET(req: Request) {
  if (!isAdminToken(req) && !isCron(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const noStore = { headers: { "Cache-Control": "no-store" } };
  // Vercel Cron は、まれに同じ実行を2回届ける。同じ5分の枠では、1回だけ動かす
  if (!(await claimIfVercelCron(req, "jishu-run", 5))) return NextResponse.json({ ok: true, skipped: "同じ枠で、もう動いています" }, noStore);
  try {
    const r = await runMimamori();
    if (r.errors.length) console.error("[mimamori] run", r.errors.join(" / "));
    // アオハル プラスルームの「週のまとめ」（月曜の朝7時〜。それ以外の時間は、何もせずに帰る。lib/plus/weekly-run.ts）
    const plus = await runPlusWeekly().catch((e) => ({ error: e instanceof Error ? e.message : String(e) }));
    if ("error" in plus || plus.errors.length) console.error("[plus] weekly", "error" in plus ? plus.error : plus.errors.join(" / "));
    return NextResponse.json({ ok: r.errors.length === 0, ...r, plusWeekly: plus }, noStore);
  } catch (e) {
    console.error("[mimamori] run", e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false, error: e instanceof Error ? e.message : String(e) }, { status: 500, ...noStore });
  }
}
