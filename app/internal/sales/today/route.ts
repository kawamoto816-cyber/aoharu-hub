import { NextResponse } from "next/server";
import { isAdminToken } from "@/lib/metrics/admin-auth";
import { campaignFormStatus, campaignHealth, campaignStatus, getCampaignAuto } from "@/lib/sales/campaign";
import { getSalesControls, listRepliedOutreach } from "@/lib/sales/outreach";
import { formResultsYesterday, mailQuota, mailSkipsYesterday, RESEND_FREE_DAILY, salesVolume } from "@/lib/sales/volume";

// 朝の確認（平日 09:05）で見る「きょう押せるもの」を、チャットにそのまま貼れる短い文で返す（2026-12-11 S35）。
//   GET /internal/sales/today?token=...  → text/plain
// 数字を読むだけ。送信・並べる・設定の変更はしない。
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  if (!isAdminToken(req)) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const safe = async <T,>(p: Promise<T>): Promise<T | null> => p.catch(() => null);
  const [st, fs, health, controls, auto, quota, volume, replied, formsY, skipsY] = await Promise.all([
    safe(campaignStatus()),
    safe(campaignFormStatus()),
    safe(campaignHealth()),
    safe(getSalesControls()),
    safe(getCampaignAuto()),
    safe(mailQuota()),
    safe(salesVolume()),
    safe(listRepliedOutreach(7, 50)),
    safe(formResultsYesterday()),
    safe(mailSkipsYesterday()),
  ]);
  const q = (v: number | null | undefined) => (v === null || v === undefined ? "？" : String(v));
  const warn: string[] = [];
  if (controls?.paused) warn.push("送信は止まっています");
  if (health && health.complained > 0) warn.push(`直近7日に苦情 ${health.complained}件`);
  if (health && health.sent >= 20 && health.bounced / health.sent > 0.02) warn.push(`届かなかった分が多め（${health.bounced}/${health.sent}）`);
  if (quota && quota.todayUtc >= RESEND_FREE_DAILY * 0.8) warn.push(`メールの無料の枠に近い（きょう ${quota.todayUtc}/${RESEND_FREE_DAILY}）`);
  const lines = [
    `【きょう押せるもの】メール ${q(st?.eligible.length)}件（はじめて ${q(st?.firstCount)}件）／フォーム はじめて ${q(fs?.eligible.length)}件・以前 ${q(fs?.again.length)}件`,
    `【自動送信】${auto ? (auto.on ? `オン（1日の上限 ${auto.cap}件）` : "オフ") : "？"}／きょう送ったメール ${q(quota?.todayUtc)}通（日本時間9時から）`,
    `【きょう（0時から）】見つけた先 メールあり ${q(volume?.today.newEmail)}件・フォームだけ ${q(volume?.today.newFormOnly)}件・見直しで戻った ${q(volume?.today.revived)}件`,
    `【きのう見つけた先】${volume ? `メールあり ${volume.yesterday.newEmail}件・フォームだけ ${volume.yesterday.newFormOnly}件・見直しで戻った ${volume.yesterday.revived}件／送ったメール ${volume.yesterday.sentEmail}通・フォーム ${volume.yesterday.sentForm}件` : "？"}`,
    `【きのうのフォーム】${formsY ? `${formsY.date}：送れた ${formsY.sent}件・見送り ${formsY.skipped}件・失敗 ${formsY.failed}件（12月11日から記録）` : "？"}`,
    `【きのうのメールで送らなかった分】${skipsY ? `${skipsY.date}：同じドメインへ送り済みであとまわし ${skipsY.sameDomain}件・受け口なし ${skipsY.deadDomain}件（12月11日から記録）` : "？"}`,
    `【返信】ここ7日 ${q(replied?.length)}件`,
    warn.length ? `【注意】${warn.join("・")}` : "【注意】なし",
  ];
  return new NextResponse(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
