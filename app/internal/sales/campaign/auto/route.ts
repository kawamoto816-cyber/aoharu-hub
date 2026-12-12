import { NextResponse } from "next/server";
import { isAdminToken } from "@/lib/metrics/admin-auth";
import { claimIfVercelCron } from "@/lib/cron-lock";
import { runCampaignAuto } from "@/lib/sales/campaign";
import { runGakudoAuto } from "@/lib/sales/campaign-gakudo";
import { runFollowupAuto } from "@/lib/sales/campaign-followup";

// 塾向けご案内の自動送信を1回ぶん進める（lib/sales/campaign.ts の runCampaignAuto）。
//   GET /internal/sales/campaign/auto   Authorization: Bearer CRON_SECRET（GitHub Actions）または管理トークン
// スイッチがオフなら何も送らない。平日・日本時間9〜17時台・1日の上限は、サーバー側で守る。
// 時間切れで今日の分がのこったら more: true を返すので、呼ぶ側がもう一度呼ぶ。
// 2026-12-12〜：Vercel Cron が平日 9:40 と 10〜17時台の20分おきに呼ぶ（vercel.json）。のこりは次の回で送る。
export const dynamic = "force-dynamic";
export const maxDuration = 120;

function isCron(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  return Boolean(secret) && req.headers.get("authorization") === `Bearer ${secret}`;
}

export async function GET(req: Request) {
  if (!isAdminToken(req) && !isCron(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  // Vercel Cron（2026-12-12〜・平日20分おき）がまれに同じ実行を2回届けても、送るのは1回だけ
  if (!(await claimIfVercelCron(req, "campaign-auto", 20))) return NextResponse.json({ ok: true, skipped: "same-slot" });
  try {
    const r = await runCampaignAuto();
    console.log(`[sales] campaign auto: on=${r.on} sent=${r.sent} failed=${r.failed} today=${r.sentToday}/${r.cap} left=${r.left}`);
    // 学童むけのご案内（別のスイッチ。はじめはオフ）。塾むけのきょうの分が終わってから、のこりの枠で送る。
    let gakudo: unknown = null;
    if (!r.more) {
      try {
        const g = await runGakudoAuto();
        console.log(`[sales] gakudo auto: on=${g.on} sent=${g.sent} failed=${g.failed} today=${g.sentToday} left=${g.left}`);
        gakudo = g;
      } catch (e) {
        gakudo = { error: e instanceof Error ? e.message : String(e) };
      }
    }
    // 塾向けご案内の2通目（別のスイッチ。文面がOKになるまでオフ）。塾むけ・学童むけのあと、のこりの枠で送る。
    let followup: unknown = null;
    if (!r.more) {
      try {
        followup = await runFollowupAuto();
      } catch (e) {
        followup = { error: e instanceof Error ? e.message : String(e) };
      }
    }
    return NextResponse.json({ ok: true, ...r, gakudo, followup }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    return NextResponse.json({ ok: false, error: e instanceof Error ? e.message : String(e) }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
