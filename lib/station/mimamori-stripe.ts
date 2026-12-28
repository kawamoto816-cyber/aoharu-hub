import { randomBytes } from "node:crypto";
import type Stripe from "stripe";
import { getStripe } from "@bluespring/aoharu-entitlements";
import { sendMail as notifyStaff } from "@/lib/social/alert";
import { getSetting, setSetting } from "@/lib/social/store";
import { JISHU } from "./brand";
import { MIMAMORI, checkConfig, noticeMail, scheduleLabel, subEnded, welcomeMail, type MimamoriConfig, type MimamoriSub, type NoticeKind } from "./mimamori";
import { claimOnce, getRecord, getRecordBySub, listMembers, newKey, registerRecord, saveRecord, sendMimamoriMail, type MimamoriRecord } from "./mimamori-store";
import { getRoomMember } from "./room-store";

// アオハル自習室「見守りコース」の月額の契約（2026-12-28 じゅんさん決定：月額980円・毎月自動で更新・いつでも解約）。
//
// 流れ：/station/mimamori（お子さんのアカウントでログインして、保護者の方が申し込む）→ 申し込みの控えを保存（mimamori_apply:<id>）
//   → Stripe の画面で1回目を支払う → Webhook（と、戻ってきた画面）で契約を作る → 控えのメール（設定ページの鍵つき）。
// Pro・Max の契約（subscriptions の表）とは、別の契約。まざらないように：
//   ・Stripe の顧客は、お子さんのアカウントの顧客を使い回さず、新しく作る（払うのは保護者の方。メールアドレスも保護者の方のもの）
//   ・client_reference_id と metadata.clerk_user_id は付けない（付けると、共通の処理が Pro・Max の行を書きかえてしまう）
//   ・metadata.kind = "mimamori" を、支払いの画面と契約の両方に付け、Webhook は共通の処理より先に、これで見分ける（app/api/stripe/webhook/route.ts）
// 契約の状態は、いつも Stripe から読み直して写す（syncRecord）。Webhook と、毎日の定時処理（app/internal/metrics/publish）の両方から呼ぶ。
// 解約は「期間の終わりで止める」（cancel_at_period_end）。お支払いずみの1か月の終わりまで使え、日割りの返金はしない。

export class MimamoriError extends Error {}

const LOOKUP = `mimamori_monthly_${MIMAMORI.priceJpy}`;
let cachedPrice: string | null = null;

async function findPrice(): Promise<string | null> {
  const r = await getStripe().prices.list({ lookup_keys: [LOOKUP], active: true, limit: 1 });
  return r.data[0]?.id ?? null;
}

/** Stripe の値段（Price）。無ければ1回だけ作る */
async function priceId(): Promise<string> {
  if (cachedPrice) return cachedPrice;
  let id = await findPrice();
  if (!id) {
    try {
      const p = await getStripe().prices.create({
        currency: "jpy",
        recurring: { interval: "month" },
        tax_behavior: "inclusive",
        lookup_key: LOOKUP,
        unit_amount: MIMAMORI.priceJpy,
        // 請求書・領収書に出る名前
        product_data: { name: `${JISHU.name} ${MIMAMORI.name}（1か月）` },
      });
      id = p.id;
    } catch (e) {
      // ほぼ同時に2人が申し込んで、先に作られていたとき
      id = await findPrice();
      if (!id) throw e;
    }
  }
  cachedPrice = id;
  return id;
}

interface Apply {
  id: string;
  userId: string;
  /** 保護者の方の設定ページの鍵。申し込みのときに決めておく（Webhook と、戻ってきた画面が、同じ鍵で契約を作るように） */
  key: string;
  config: MimamoriConfig;
  at: string;
}

const idOf = (x: string | { id: string } | null | undefined): string | null => (!x ? null : typeof x === "string" ? x : x.id);

/**
 * 申し込み：設定を確かめ、控えを保存して、Stripe の支払いの画面のURLを返す。
 * 受けつけていないとき・もう契約があるとき・入力がおかしいときは MimamoriError。
 * opts.trial：受付を始める前の、ためしの申し込み（2026-12-29）。管理者かどうかは、呼ぶ側（app/api/station/mimamori/route.ts）が確かめてから渡す。
 *   ためしでも、本物のお支払いになる（Stripe の本番の鍵のとき）。支払ったあとの流れ（控えのメール・記録・報告・解約）は、ふつうの申し込みと同じ。
 */
export async function createApply(userId: string, input: unknown, origin: string, opts: { trial?: boolean } = {}): Promise<string> {
  if (!MIMAMORI.open && !opts.trial) throw new MimamoriError("お申し込みの受付は、準備中です。");
  const c = checkConfig(input, true);
  if (!c.ok) throw new MimamoriError(c.error);
  const current = await getRecord(userId);
  if (current && !subEnded(current.sub)) throw new MimamoriError("このアカウントは、もう見守りコースをご利用中です。設定の変更は、保護者の方に届いたメールのリンクからできます。");

  const a: Apply = { id: randomBytes(12).toString("hex"), userId, key: newKey(), config: { ...c.value, paused: false }, at: new Date(Date.now()).toISOString() };
  await setSetting(`mimamori_apply:${a.id}`, JSON.stringify(a));
  const metadata = { kind: MIMAMORI.metadataKind, apply: a.id };
  const session = await getStripe().checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price: await priceId(), quantity: 1 }],
    // 控え・領収書が、報告の送り先と同じアドレスに届くように（支払いの画面では変えられない）
    customer_email: a.config.email,
    metadata,
    subscription_data: { metadata, description: `${MIMAMORI.name}（${scheduleLabel(a.config)}）` },
    success_url: `${origin}${MIMAMORI.path}?checkout=success&plan=mimamori&value=${MIMAMORI.priceJpy}&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}${MIMAMORI.path}?checkout=cancel`,
    custom_text: {
      submit: {
        message: `きょう1回目の${MIMAMORI.priceJpy}円（税込）をお支払いいただき、その後は毎月同じ日に、自動でお支払いになります。いつでも解約でき、お支払いずみの1か月の終わりまで使えます。`,
      },
    },
  });
  if (!session.url) throw new Error("Stripe の支払いの画面を作れませんでした");
  return session.url;
}

const subOf = (sub: Stripe.Subscription, before?: MimamoriSub | null): MimamoriSub => {
  // API のバージョン（2025-02-24.acacia）では、期間の終わりは契約の本体にある（lib/aoharu-entitlements/stripe/webhook.ts の注意を参照）
  const end = (sub as unknown as { current_period_end?: number }).current_period_end;
  const out: MimamoriSub = {
    status: sub.status,
    subId: sub.id,
    customerId: idOf(sub.customer) ?? before?.customerId ?? "",
    periodEnd: end ? new Date(end * 1000).toISOString() : (before?.periodEnd ?? null),
    cancelAtPeriodEnd: sub.cancel_at_period_end === true,
  };
  if (sub.status === "past_due") out.pastDueAt = before?.pastDueAt ?? new Date(Date.now()).toISOString();
  return out;
};

/**
 * 支払いが済んだ申し込みを、契約にする。Webhook と、支払いから戻った画面の両方から呼ばれ、何度呼んでも同じ契約になる。
 * 済んでいなければ null。
 */
export async function ensureForSession(sessionId: string): Promise<MimamoriRecord | null> {
  if (!/^cs_[A-Za-z0-9_]{10,200}$/.test(sessionId)) return null;
  const stripe = getStripe();
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  if (session.metadata?.kind !== MIMAMORI.metadataKind || !session.metadata.apply || session.status !== "complete" || session.payment_status !== "paid") return null;
  const subId = idOf(session.subscription);
  if (!subId) return null;
  const raw = await getSetting(`mimamori_apply:${session.metadata.apply}`);
  if (!raw) throw new Error(`見守りコース：申し込みの控えがありません（${sessionId}）`);
  const a = JSON.parse(raw) as Apply;

  const current = await getRecord(a.userId);
  if (current?.sub?.subId === subId) return current;
  // 同じアカウントで、申し込みを2つ進めたとき：先の契約を残し、あとの契約は請求が続かないように止める（1回目の返金は、人が確かめる）
  if (current && !subEnded(current.sub)) {
    await stripe.subscriptions.cancel(subId).catch(() => null);
    console.error("[mimamori] 二重の申し込み", sessionId);
    await notifyStaff(
      "見守りコースで、申し込みが二重に入りました",
      `同じアカウントで、見守りコースの申し込みが2つ進みました。先の契約を残し、あとの契約（${subId}）は止めました。1回目のお支払い（${MIMAMORI.priceJpy}円）が二重になっているので、Stripe の画面で確かめて、返金してください。`,
    ).catch(() => null);
    return current;
  }

  const sub = await stripe.subscriptions.retrieve(subId);
  const rec: MimamoriRecord = {
    userId: a.userId,
    // 前に契約していた人が、もう一度申し込んだときは、鍵が新しくなる（前のリンクは使えなくなる）
    key: a.key,
    config: a.config,
    sub: subOf(sub),
    createdAt: new Date(Date.now()).toISOString(),
    days: {},
  };
  await registerRecord(rec);
  // 控えのメールと社内へのお知らせは、1つの契約に1回だけ（Webhook と、戻ってきた画面が重なっても）
  if (await claimOnce(`welcome:${subId}`)) {
    await sendWelcomeOnce(a.userId).catch((e) => console.error("[mimamori] welcome", e instanceof Error ? e.message : e));
    await notifyStaff("見守りコースに、お申し込みがありました", `予定：${scheduleLabel(rec.config)}\n契約：${subId}\n（お子さんの名前・保護者の方の連絡先は、このメールには書いていません。Stripe の画面で確かめられます）`).catch(() => null);
  }
  return (await getRecord(a.userId)) ?? rec;
}

/** 申し込みの控え。1つの契約に1回だけ送る */
export async function sendWelcomeOnce(userId: string): Promise<void> {
  const rec = await getRecord(userId);
  if (!rec || rec.welcomed || !rec.sub || !rec.config.email) return;
  const nick = (await getRoomMember(userId))?.nick ?? "";
  if (!(await sendMimamoriMail(rec.config.email, welcomeMail(nick, rec.config, rec.sub, rec.key)))) return;
  const fresh = (await getRecord(userId)) ?? rec;
  await saveRecord({ ...fresh, welcomed: true });
}

async function sendNotice(rec: MimamoriRecord, kind: NoticeKind): Promise<void> {
  if (!rec.sub || !rec.config.email) return;
  await sendMimamoriMail(rec.config.email, noticeMail(kind, rec.sub, rec.key)).catch((e) => console.error("[mimamori] notice", kind, e instanceof Error ? e.message : e));
}

/** 契約の状態を、Stripe から読み直して写す。支払いの失敗・終了に気づいたら、1回だけお知らせを送る */
export async function syncRecord(userId: string): Promise<MimamoriRecord | null> {
  const first = await getRecord(userId);
  if (!first?.sub) return first;
  const sub = await getStripe().subscriptions.retrieve(first.sub.subId);
  // Stripe を待つあいだに、設定が変わっているかもしれないので読み直す
  const rec = await getRecord(userId);
  if (!rec?.sub || rec.sub.subId !== sub.id) return rec;
  const before = rec.sub;
  const next = subOf(sub, before);
  if (JSON.stringify(before) === JSON.stringify(next)) return rec;
  const saved: MimamoriRecord = { ...rec, sub: next };
  await saveRecord(saved);
  if (next.status === "past_due" && before.status !== "past_due") await sendNotice(saved, "past_due");
  if (subEnded(next) && !subEnded(before)) await sendNotice(saved, "ended");
  return saved;
}

/** Stripe の通知（契約の更新・終了）から */
export async function syncBySubscription(subId: string): Promise<MimamoriRecord | null> {
  const rec = await getRecordBySub(subId);
  // 申し込みの処理より先に、契約の通知が来たときは、まだ対応が無い（申し込みの処理の中で写す）
  return rec ? syncRecord(rec.userId) : null;
}

/** 毎日の定時処理：通知を取りこぼしていても、1日以内に正しい状態にもどす */
export async function syncAllMimamori(): Promise<{ ok: number; ng: number }> {
  let ok = 0;
  let ng = 0;
  for (const id of await listMembers()) {
    try {
      const rec = await getRecord(id);
      if (!rec?.sub || subEnded(rec.sub)) continue;
      await syncRecord(id);
      // 申し込みの控えが送れていなかったら、送り直す
      if (!rec.welcomed) await sendWelcomeOnce(id);
      ok++;
    } catch (e) {
      ng++;
      console.error("[mimamori] sync", e instanceof Error ? e.message : e);
    }
  }
  return { ok, ng };
}

async function openSubscription(rec: MimamoriRecord): Promise<Stripe.Subscription> {
  if (!rec.sub) throw new MimamoriError("ご契約が見つかりませんでした。");
  const sub = await getStripe().subscriptions.retrieve(rec.sub.subId);
  if (["canceled", "unpaid", "incomplete_expired"].includes(sub.status)) throw new MimamoriError("このご契約は、すでに終わっています。");
  return sub;
}

/** 解約する（期間の終わりで止める）・解約を取り消す */
export async function setCancel(rec: MimamoriRecord, cancel: boolean): Promise<MimamoriRecord | null> {
  const sub = await openSubscription(rec);
  const changed = sub.cancel_at_period_end !== cancel;
  if (changed) await getStripe().subscriptions.update(sub.id, { cancel_at_period_end: cancel });
  const next = await syncRecord(rec.userId);
  if (next && changed) await sendNotice(next, cancel ? "cancel" : "resume");
  return next;
}

/** カードを変えるためだけの Stripe の画面（ほかのプランへの変更は出さない） */
export async function cardUpdateUrl(rec: MimamoriRecord, origin: string): Promise<string> {
  if (!rec.sub?.customerId) throw new MimamoriError("ご契約が見つかりませんでした。");
  // もどる先は、設定ページのリンク（鍵つき。開くと、鍵をクッキーに入れ直して、鍵の無いURLに移る）
  const back = `${origin}${MIMAMORI.path}/k/${encodeURIComponent(rec.key)}`;
  const s = await getStripe().billingPortal.sessions.create({
    customer: rec.sub.customerId,
    return_url: back,
    flow_data: { type: "payment_method_update", after_completion: { type: "redirect", redirect: { return_url: back } } },
  });
  return s.url;
}
