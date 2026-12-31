import { NextResponse } from "next/server";
import { isAdminToken } from "@/lib/metrics/admin-auth";
import { publishMetricsDoc } from "@/lib/metrics/publish";
import { expireSeasonPasses } from "@bluespring/aoharu-entitlements";
import { syncAllMonthly } from "@/lib/team-pass/monthly";
import { syncAllMimamori } from "@/lib/station/mimamori-stripe";
import { syncAllPlus } from "@/lib/plus/stripe";

// 指標レポートを Google ドキュメント「指標レポート YYYY-MM-DD」として承認キューフォルダに書き出す。
//   GET /internal/metrics/publish?token=...        (管理トークン)
//   GET /internal/metrics/publish  + Authorization: Bearer CRON_SECRET  (GitHub Actions / Vercel Cron)
// アナリスト・編集長の定期タスクは、このドキュメントを Google Drive から読む (ページ取得の許可待ちを避ける)。
export const dynamic = "force-dynamic";
export const maxDuration = 60;

function isCron(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  return Boolean(secret) && req.headers.get("authorization") === `Bearer ${secret}`;
}

export async function GET(req: Request) {
  if (!isAdminToken(req) && !isCron(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const daysParam = Number(new URL(req.url).searchParams.get("days") ?? "14");
  const days = Number.isFinite(daysParam) ? Math.min(Math.max(Math.round(daysParam), 1), 90) : 14;
  // 塾向けの月払い：Stripe の通知を取りこぼしていても、契約の状態を1日1回合わせる（期限切れの処理より先に行う）
  const jukuMonthly = await syncAllMonthly().catch((e) => `error: ${e instanceof Error ? e.message : String(e)}`);
  // 見守りコース（アオハル自習室）の月額：同じく、契約の状態を1日1回合わせる
  const mimamori = await syncAllMimamori().catch((e) => `error: ${e instanceof Error ? e.message : String(e)}`);
  // アオハル プラスルームの月払い・コンビニ払い待ちの1年パス：同じく、1日1回合わせる
  const plus = await syncAllPlus().catch((e) => `error: ${e instanceof Error ? e.message : String(e)}`);
  // 毎日の定時処理のついでに、期限の過ぎた受験シーズンパスを無料プランにもどす（失敗してもレポートは出す）
  const expiredPasses = await expireSeasonPasses().catch((e) => `error: ${e instanceof Error ? e.message : String(e)}`);
  try {
    const result = await publishMetricsDoc(days);
    return NextResponse.json({ ok: true, expiredPasses, jukuMonthly, mimamori, plus, ...result }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ ok: false, error: message }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
