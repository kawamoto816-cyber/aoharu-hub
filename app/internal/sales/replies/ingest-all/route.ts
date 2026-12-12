import { NextResponse } from "next/server";
import { isAdminToken } from "@/lib/metrics/admin-auth";
import { ingestReplies } from "@/lib/sales/replies-ingest";

// 「返信記録」を日付を問わず全件取り込む（/internal/sales/replies/ingest?all=1 と同じ）。
// Vercel Cron は呼ぶ先に ? つきの指定を使わないので、別の入口を用意した（2026-12-12）。冪等：何度呼んでも同じ結果。
export const dynamic = "force-dynamic";
export const maxDuration = 60;

function isCron(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  return Boolean(secret) && req.headers.get("authorization") === `Bearer ${secret}`;
}

export async function GET(req: Request) {
  if (!isAdminToken(req) && !isCron(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const r = await ingestReplies(undefined);
  if ("stage" in r) return NextResponse.json(r, { status: 502 });
  return NextResponse.json(r, { headers: { "Cache-Control": "no-store" } });
}
