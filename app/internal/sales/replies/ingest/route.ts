import { NextResponse } from "next/server";
import { isAdminToken } from "@/lib/metrics/admin-auth";
import { jstNow } from "@/lib/social/queue";
import { ingestReplies } from "@/lib/sales/replies-ingest";

// 法人営業エージェントが Google ドライブに書く「返信記録 YYYY-MM-DD」を取り込み、
// sales_outreach の replied_at / meeting_at を更新する (冪等: 何度呼んでも同じ結果)。
//   GET /internal/sales/replies/ingest?token=...                            (管理トークン / 手動)
//   GET /internal/sales/replies/ingest + Authorization: Bearer CRON_SECRET  (GitHub Actions)
//   GET /internal/sales/replies/ingest?date=YYYY-MM-DD  その日のファイルだけ
//   GET /internal/sales/replies/ingest?all=1            日付を指定せず、見つかる「返信記録」全件を再取り込み
export const dynamic = "force-dynamic";
export const maxDuration = 60;

function isCron(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  return Boolean(secret) && req.headers.get("authorization") === `Bearer ${secret}`;
}

export async function GET(req: Request) {
  if (!isAdminToken(req) && !isCron(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const p = new URL(req.url).searchParams;
  const all = p.get("all") === "1";
  const date = all ? undefined : p.get("date") ?? jstNow().date;

  const r = await ingestReplies(date);
  if ("stage" in r) return NextResponse.json(r, { status: 502 });
  return NextResponse.json(r, { headers: { "Cache-Control": "no-store" } });
}
