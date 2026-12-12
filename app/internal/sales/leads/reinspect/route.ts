import { NextResponse } from "next/server";
import { isAdminToken } from "@/lib/metrics/admin-auth";
import { claimIfVercelCron } from "@/lib/cron-lock";
import { reinspectNoContact } from "@/lib/sales/leads";
import { setSetting } from "@/lib/social/store";

// 「連絡先なし」で外れた見込み先のサイトを読みなおし、送れる先にもどす（/internal/sales/leads/harvest?only=reinspect と同じ）。
// Places API は使わない（公式サイトを読むだけ＝無料）。Vercel Cron が毎時45分に呼ぶ（2026-12-12〜。vercel.json）。
export const dynamic = "force-dynamic";
export const maxDuration = 240;

function isCron(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  return Boolean(secret) && req.headers.get("authorization") === `Bearer ${secret}`;
}

export async function GET(req: Request) {
  if (!isAdminToken(req) && !isCron(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  if (!(await claimIfVercelCron(req, "leads-reinspect", 60))) return NextResponse.json({ ok: true, skipped: "same-slot" });
  const reinspect = await reinspectNoContact({ limit: 400, budgetMs: 200_000 }).catch((e) => ({ error: e instanceof Error ? e.message : String(e) }));
  await setSetting("sales_reinspect_last", JSON.stringify({ at: new Date().toISOString(), reinspect })).catch(() => undefined);
  return NextResponse.json({ ok: true, only: "reinspect", reinspect }, { headers: { "Cache-Control": "no-store" } });
}
