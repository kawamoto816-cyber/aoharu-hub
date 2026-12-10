"use server";

import { redirect } from "next/navigation";
import { isAdminUser } from "@/lib/metrics/admin-auth";
import { GAKUDO_DAILY, runGakudo, sendGakudoTest, setGakudoAutoOn, getGakudoAuto, gakudoRoom } from "@/lib/sales/campaign-gakudo";
import { jstNow } from "@/lib/social/queue";
import { setFollowupAutoOn } from "@/lib/sales/campaign-followup";
import { enqueueCampaignForms, runCampaign, sendCampaignTest, setCampaignAutoOn, setCampaignSkip } from "@/lib/sales/campaign";

// /admin/sales/campaign のボタン。社内アカウント (@bluespring.co.jp) だけが実行できる。
// 送るのは、ここでボタンを押したときと、自動送信のスイッチをオンにしているとき（lib/sales/campaign.ts の runCampaignAuto）。

export async function sendCampaignTestAction(): Promise<void> {
  const admin = await isAdminUser();
  if (!admin.ok || !admin.email) throw new Error("権限がありません");
  let msg: string;
  try {
    await sendCampaignTest(admin.email);
    msg = `確認用の1通を ${admin.email} に送りました`;
  } catch (e) {
    msg = `確認用のメールを送れませんでした：${e instanceof Error ? e.message : String(e)}`;
  }
  redirect(`/admin/sales/campaign?msg=${encodeURIComponent(msg)}`);
}

export async function skipCampaignAction(formData: FormData): Promise<void> {
  const admin = await isAdminUser();
  if (!admin.ok) throw new Error("権限がありません");
  const email = String(formData.get("email") ?? "");
  const skip = formData.get("skip") === "1";
  let msg: string;
  try {
    await setCampaignSkip(email, skip);
    msg = skip ? `${email} には送らないようにしました` : `${email} を送る宛先にもどしました`;
  } catch (e) {
    msg = `変えられませんでした：${e instanceof Error ? e.message : String(e)}`;
  }
  redirect(`/admin/sales/campaign?msg=${encodeURIComponent(msg)}`);
}

export async function runCampaignAction(): Promise<void> {
  const admin = await isAdminUser();
  if (!admin.ok) throw new Error("権限がありません");
  let msg: string;
  try {
    const r = await runCampaign();
    console.log(`[sales] campaign run by ${admin.email}: sent=${r.sent} failed=${r.failed} left=${r.left}`);
    // 2026-12-11 S88：受け口のないドメインで送らなかった数、同じドメインへきょう送り済みであとまわしにした数も出す
    const extra = [
      r.skippedDeadDomain ? `受け口なし ${r.skippedDeadDomain}件` : "",
      r.skippedSameDomainToday ? `同じドメインへきょう送り済みであとまわし ${r.skippedSameDomainToday}件` : "",
    ].filter(Boolean);
    msg = r.note ?? `${r.sent}通を送りました（失敗 ${r.failed}通・残り ${r.left}件${extra.length ? `・${extra.join("・")}` : ""}）`;
  } catch (e) {
    msg = `送れませんでした：${e instanceof Error ? e.message : String(e)}`;
  }
  redirect(`/admin/sales/campaign?msg=${encodeURIComponent(msg)}`);
}

export async function enqueueCampaignFormsAction(formData: FormData): Promise<void> {
  const admin = await isAdminUser();
  if (!admin.ok) throw new Error("権限がありません");
  const n = Number(formData.get("n")) || undefined;
  let msg: string;
  try {
    const r = await enqueueCampaignForms(n, formData.get("again") === "1");
    console.log(`[sales] campaign forms queued by ${admin.email}: queued=${r.queued} left=${r.left}`);
    msg = r.note ?? `フォーム宛て ${r.queued}件を、送信待ちの列に並べました（残り ${r.left}件）。平日12:30 の自動送信が、古い順に送ります`;
  } catch (e) {
    msg = `並べられませんでした：${e instanceof Error ? e.message : String(e)}`;
  }
  redirect(`/admin/sales/campaign?msg=${encodeURIComponent(msg)}`);
}

/** 自動送信のスイッチ（オン・オフ）。オンにすると、次の平日の送信ジョブから、ボタンなしで送る。 */
export async function setCampaignAutoAction(formData: FormData): Promise<void> {
  const admin = await isAdminUser();
  if (!admin.ok) throw new Error("権限がありません");
  const on = formData.get("on") === "1";
  let msg: string;
  try {
    await setCampaignAutoOn(on);
    console.log(`[sales] campaign auto switched ${on ? "on" : "off"} by ${admin.email}`);
    msg = on ? "自動送信をオンにしました。次の平日の朝から、上限の範囲で自動で送ります" : "自動送信をオフにしました";
  } catch (e) {
    msg = `変えられませんでした：${e instanceof Error ? e.message : String(e)}`;
  }
  redirect(`/admin/sales/campaign?msg=${encodeURIComponent(msg)}`);
}

// ---- 学童むけご案内（lib/sales/campaign-gakudo.ts）----

export async function sendGakudoTestAction(): Promise<void> {
  const admin = await isAdminUser();
  if (!admin.ok || !admin.email) throw new Error("権限がありません");
  let msg: string;
  try {
    await sendGakudoTest(admin.email);
    msg = `学童むけの確認用の1通を ${admin.email} に送りました`;
  } catch (e) {
    msg = `確認用のメールを送れませんでした：${e instanceof Error ? e.message : String(e)}`;
  }
  redirect(`/admin/sales/campaign?msg=${encodeURIComponent(msg)}`);
}

/** ボタンで送る（1回に10通まで。きょうの上限の中で）。 */
export async function runGakudoAction(): Promise<void> {
  const admin = await isAdminUser();
  if (!admin.ok) throw new Error("権限がありません");
  let msg: string;
  try {
    const { date } = jstNow();
    const st = await getGakudoAuto();
    const room = await gakudoRoom(date, st.date === date ? st.sentToday : 0);
    if (room <= 0) msg = `きょうの上限（学童むけ${GAKUDO_DAILY}通、または全体の天井）まで送っています`;
    else {
      const r = await runGakudo(Math.min(10, room));
      console.log(`[sales] gakudo run by ${admin.email}: sent=${r.sent} failed=${r.failed} left=${r.left}`);
      msg = r.note ?? `学童むけ ${r.sent}通を送りました（失敗 ${r.failed}通・残り ${r.left}件）`;
    }
  } catch (e) {
    msg = `送れませんでした：${e instanceof Error ? e.message : String(e)}`;
  }
  redirect(`/admin/sales/campaign?msg=${encodeURIComponent(msg)}`);
}

export async function setGakudoAutoAction(formData: FormData): Promise<void> {
  const admin = await isAdminUser();
  if (!admin.ok) throw new Error("権限がありません");
  const on = formData.get("on") === "1";
  let msg: string;
  try {
    await setGakudoAutoOn(on);
    console.log(`[sales] gakudo auto switched ${on ? "on" : "off"} by ${admin.email}`);
    msg = on ? "学童むけの自動送信をオンにしました" : "学童むけの自動送信をオフにしました";
  } catch (e) {
    msg = `変えられませんでした：${e instanceof Error ? e.message : String(e)}`;
  }
  redirect(`/admin/sales/campaign?msg=${encodeURIComponent(msg)}`);
}

// ---- 塾向けご案内の2通目（lib/sales/campaign-followup.ts）。文面がOKになるまでオフのまま ----
export async function setFollowupAutoAction(formData: FormData): Promise<void> {
  const admin = await isAdminUser();
  if (!admin.ok) throw new Error("権限がありません");
  const on = formData.get("on") === "1";
  let msg: string;
  try {
    await setFollowupAutoOn(on);
    console.log(`[sales] followup auto switched ${on ? "on" : "off"} by ${admin.email}`);
    msg = on ? "2通目の自動送信をオンにしました" : "2通目の自動送信をオフにしました";
  } catch (e) {
    msg = `変えられませんでした：${e instanceof Error ? e.message : String(e)}`;
  }
  redirect(`/admin/sales/campaign?msg=${encodeURIComponent(msg)}`);
}
