import { NextResponse } from "next/server";
import { isAdminToken } from "@/lib/metrics/admin-auth";
import { syncResendEvents } from "@/lib/sales/events-sync";

// 送った営業メールの開封・クリック・バウンス・苦情を、Resend に聞いて記録する（2026-12-10。送信はしない）。
//   GET /internal/sales/events?token=...   または Authorization: Bearer CRON_SECRET（GitHub Actions）
export const dynamic = "force-dynamic";
export const maxDuration = 60;

function isCron(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  return Boolean(secret) && req.headers.get("authorization") === `Bearer ${secret}`;
}

export async function GET(req: Request) {
  if (!isAdminToken(req) && !isCron(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  try {
    const result = await syncResendEvents({ limit: 60, days: 7, budgetMs: 45_000 });
    return NextResponse.json({ ok: true, ...result }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    return NextResponse.json({ ok: false, error: e instanceof Error ? e.message : String(e) }, { status: 502 });
  }
}
