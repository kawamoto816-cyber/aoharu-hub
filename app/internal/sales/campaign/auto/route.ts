import { NextResponse } from "next/server";
import { isAdminToken } from "@/lib/metrics/admin-auth";
import { runCampaignAuto } from "@/lib/sales/campaign";

// 塾向けご案内の自動送信を1回ぶん進める（lib/sales/campaign.ts の runCampaignAuto）。
//   GET /internal/sales/campaign/auto   Authorization: Bearer CRON_SECRET（GitHub Actions）または管理トークン
// スイッチがオフなら何も送らない。平日・日本時間9〜17時台・1日の上限は、サーバー側で守る。
// 時間切れで今日の分がのこったら more: true を返すので、呼ぶ側がもう一度呼ぶ。
export const dynamic = "force-dynamic";
export const maxDuration = 120;

function isCron(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  return Boolean(secret) && req.headers.get("authorization") === `Bearer ${secret}`;
}

export async function GET(req: Request) {
  if (!isAdminToken(req) && !isCron(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  try {
    const r = await runCampaignAuto();
    console.log(`[sales] campaign auto: on=${r.on} sent=${r.sent} failed=${r.failed} today=${r.sentToday}/${r.cap} left=${r.left}`);
    return NextResponse.json({ ok: true, ...r }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    return NextResponse.json({ ok: false, error: e instanceof Error ? e.message : String(e) }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
