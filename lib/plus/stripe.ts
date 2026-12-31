import "server-only";
import { randomBytes } from "node:crypto";
import { getStripe } from "@bluespring/aoharu-entitlements";
import { sendMail as notifyStaff } from "@/lib/social/alert";
import { getSetting, setSetting } from "@/lib/social/store";
import { PLUS } from "./config";
import { linkMail, noticeMail, welcomeMail, yearMail, type Mail, type NoticeKind } from "./mail";
import { PAY_PLANS, extendPass, planPrice, subAlive, subEnded, subFrom, type PayPlan, type PlusRecord } from "./rules";
import { bumpCount, claimOnce, getPlus, getPlusBySub, listSubUsers, newKey, registerPlus, releaseOnce, savePlus } from "./store";

// アオハル プラスルームのお支払い（2026-12-31 じゅんさん決定：月500円・家族 月800円・1年パス5,000円）。
//
// 流れ：保護者の方のページ（/plus/hogosha）で、お子さんが使うアカウントにログインした状態で申し込む → 申し込みの控えを保存（plus_apply:<id>）
//   → Stripe の画面で支払う → Webhook（と、戻ってきた画面）で、そのアカウントの記録（plus:<ユーザーID>）に写す → 控えのメール（設定ページの鍵つき）。
// 見守りコース（lib/station/mimamori-stripe.ts）と同じ作り。Pro・受験シーズンパス（subscriptions の表）とは、別の契約。まざらないように：
//   ・Stripe の顧客は、そのアカウントの顧客を使い回さず、新しく作る（払うのは保護者の方。メールアドレスも、支払いの画面で入れた保護者の方のもの）
//   ・client_reference_id と metadata.clerk_user_id は付けない（付けると、共通の処理が Pro の行を書きかえてしまう）
//   ・metadata.kind = "plus" を、支払いの画面と契約・支払いの両方に付け、Webhook は共通の処理より先に、これで見分ける（app/api/stripe/webhook/route.ts）
// 契約の状態は、いつも Stripe から読み直して写す（syncPlus）。Webhook と、毎日の定時処理の両方から呼ぶ。
// Webhook が届かなくても取りこぼさない：開いた支払いの画面をアカウントごとに覚えておき、次にそのアカウントで何かを開いたときに確かめ直す（healPlus）。
// 毎日の定時処理も、この3日に済んだ支払いを Stripe から引いて確かめる（reconcileRecent）。
// 解約は「期間の終わりで止める」（cancel_at_period_end）。お支払いずみの1か月の終わりまで使え、日割りの返金はしない。
// 値段（Price）は、無ければプログラムが1回だけ作る（lookup_key で見つける）。1年パスのコンビニ払いは、Stripe の設定で「コンビニ決済」を有効にすると、支払いの画面に出る。

export class PlusError extends Error {}

const LOOKUP: Record<PayPlan, string> = {
  monthly: `plus_monthly_${PLUS.price.monthly}`,
  family: `plus_family_${PLUS.price.family}`,
  year: `plus_year_${PLUS.price.year}`,
};
const cached: Partial<Record<PayPlan, string>> = {};

async function findPrice(plan: PayPlan): Promise<string | null> {
  const r = await getStripe().prices.list({ lookup_keys: [LOOKUP[plan]], active: true, limit: 1 });
  return r.data[0]?.id ?? null;
}

async function priceId(plan: PayPlan): Promise<string> {
  if (cached[plan]) return cached[plan];
  let id = await findPrice(plan);
  if (!id) {
    try {
      const p = await getStripe().prices.create({
        currency: "jpy",
        ...(plan === "year" ? {} : { recurring: { interval: "month" as const } }),
        tax_behavior: "inclusive",
        lookup_key: LOOKUP[plan],
        unit_amount: PAY_PLANS[plan].price,
        // 請求書・領収書に出る名前
        product_data: { name: `${PLUS.full} ${PAY_PLANS[plan].name}${plan === "year" ? "（1年・1回払い）" : "（1か月）"}` },
      });
      id = p.id;
    } catch (e) {
      // ほぼ同時に2人が申し込んで、先に作られていたとき
      id = await findPrice(plan);
      if (!id) throw e;
    }
  }
  cached[plan] = id;
  return id;
}

interface Apply {
  id: string;
  userId: string;
  plan: PayPlan;
  /** 保護者の方の設定ページの鍵。申し込みのときに決めておく（Webhook と、戻ってきた画面が、同じ鍵で記録を作るように） */
  key: string;
  at: string;
}

const idOf = (x: string | { id: string } | null | undefined): string | null => (!x ? null : typeof x === "string" ? x : x.id);
const blank = (userId: string): PlusRecord => ({ userId, createdAt: new Date(Date.now()).toISOString(), trialEnds: null, passEnds: null, passKind: null, sub: null });

/** 1通送る。鍵（RESEND_API_KEY）が無いときは false。送れなかったときは投げる */
export async function sendPlusMail(to: string | undefined, mail: Mail): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key || !to) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: PLUS.mailFrom, to: [to], reply_to: PLUS.replyTo, subject: mail.subject, text: mail.text }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
  return true;
}

/**
 * 送り先を、支払いの画面のアドレスに入れかえたときの印（どこで受け取ったか・いつ）。
 * 支払いの画面でアドレスが取れなかったとき・前と同じアドレスのときは、前の印のまま（保護者の方のページで登録した、という記録を消さない）。
 */
function mailFrom(mail: string | undefined, cur: PlusRecord | null | undefined): Pick<PlusRecord, "mailBy" | "mailAt"> {
  if (!mail || (cur?.mail && cur.mail.toLowerCase() === mail.toLowerCase())) return {};
  return { mailBy: "pay", mailAt: new Date(Date.now()).toISOString() };
}

/** 支払いの画面を開いた回数（1つのアカウントで、1日 APPLY_PER_DAY 回まで。控えの行が、際限なく増えないように）。数えられないときは通す */
const APPLY_PER_DAY = 10;
async function countApply(userId: string): Promise<boolean> {
  try {
    const day = new Date(Date.now()).toISOString().slice(0, 10);
    const k = `plus_applies:${userId}`;
    const v = JSON.parse((await getSetting(k)) ?? "{}") as { day?: string; n?: number };
    const n = v.day === day && typeof v.n === "number" ? v.n : 0;
    if (n >= APPLY_PER_DAY) return false;
    await setSetting(k, JSON.stringify({ day, n: n + 1 }));
    return true;
  } catch {
    return true;
  }
}

/**
 * 申し込み：控えを保存して、Stripe の支払いの画面のURLを返す。もう月払いの契約があるときは PlusError。
 * 受けつけてよいか（公開ずみか、管理者のためしか）は、呼ぶ側（app/api/plus/pay/route.ts）が確かめてから呼ぶ。
 */
export async function createCheckout(userId: string, plan: PayPlan, origin: string): Promise<string> {
  const current = await getPlus(userId);
  if (plan !== "year" && current && subAlive(current.sub)) throw new PlusError("このアカウントは、もう月払いでご利用中です。変更や解約は、保護者の方に届いたメールの「設定ページ」からできます。");
  if (!(await countApply(userId))) throw new PlusError("お申し込みの操作が、続けて何度も行われました。時間をあけて、もう一度おためしください。");
  const a: Apply = { id: randomBytes(12).toString("hex"), userId, plan, key: current?.key ?? newKey(), at: new Date(Date.now()).toISOString() };
  await setSetting(`plus_apply:${a.id}`, JSON.stringify(a));
  const metadata = { kind: PLUS.metadataKind, apply: a.id, plus_plan: plan };
  const back = `${origin}${PLUS.parentPath}`;
  const message =
    plan === "year"
      ? `${planPrice("year")}の1回払いです。自動では更新しません。お支払いが確認できた日から${PLUS.yearDays}日のあいだ使えます。デジタルのサービスのため、お支払いのあとの返金はありません。`
      : `きょう1回目の${PAY_PLANS[plan].price}円（税込）をお支払いいただき、その後は毎月同じ日に、自動でお支払いになります。いつでも解約でき、お支払いずみの1か月の終わりまで使えます。日割りの返金はありません。解約は、控えのメールの「設定ページ」からできます。`;
  const session = await getStripe().checkout.sessions.create({
    mode: plan === "year" ? "payment" : "subscription",
    line_items: [{ price: await priceId(plan), quantity: 1 }],
    metadata,
    ...(plan === "year" ? { payment_intent_data: { metadata } } : { subscription_data: { metadata, description: `${PLUS.full}（${PAY_PLANS[plan].name}）` } }),
    success_url: `${back}?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${back}?checkout=cancel`,
    custom_text: { submit: { message } },
  });
  if (!session.url) throw new Error("Stripe の支払いの画面を作れませんでした");
  await noteOpen(userId, session.id).catch(() => null);
  return session.url;
}

// ---- 開いた支払いの画面を、アカウントごとに覚えておく（plus_open:<ユーザーID>。25時間ぶん・5つまで）。
// Stripe の通知（Webhook）が届かなくても、支払いのあとにページへ戻らなくても、次にそのアカウントで何かを開いたときに、ここから確かめ直して記録に写す。
/** 毎日の見直し（reconcileRecent）が見る日数 */
const OPEN_DAYS = 3;
/** アカウントごとに覚えておく時間（支払いの画面は、作ってから24時間で使えなくなる）と数 */
const OPEN_MS = 25 * 60 * 60 * 1000;
const OPEN_MAX = 5;
const openKey = (userId: string) => `plus_open:${userId}`;
type OpenRow = { id: string; at: number };
async function readOpen(userId: string): Promise<OpenRow[]> {
  try {
    const v = JSON.parse((await getSetting(openKey(userId))) ?? "[]") as unknown;
    return Array.isArray(v) ? v.filter((x): x is OpenRow => !!x && typeof x.id === "string" && typeof x.at === "number") : [];
  } catch {
    return [];
  }
}
async function noteOpen(userId: string, sessionId: string): Promise<void> {
  const list = (await readOpen(userId)).filter((x) => x.id !== sessionId && Date.now() - x.at < OPEN_MS);
  await setSetting(openKey(userId), JSON.stringify([...list, { id: sessionId, at: Date.now() }].slice(-OPEN_MAX)));
}

const healedAt = new Map<string, number>();
/**
 * そのアカウントで開いた支払いの画面を確かめ直して、済んでいるものを記録に写す。写したものがあれば true。
 * 覚えている画面が無ければ、Stripe には聞かない（保存先を1回読むだけ）。同じサーバーの中では、30秒に1回まで。
 */
export async function healPlus(userId: string): Promise<boolean> {
  const now = Date.now();
  if (now - (healedAt.get(userId) ?? 0) < 30_000) return false;
  healedAt.set(userId, now);
  if (healedAt.size > 5000) for (const [k, v] of healedAt) if (now - v > 60_000) healedAt.delete(k);
  const list = await readOpen(userId);
  if (!list.length) return false;
  const keep: OpenRow[] = [];
  let done = false;
  for (const x of list) {
    if (now - x.at >= OPEN_MS) continue;
    try {
      const r = await ensureForSession(x.id);
      if (r?.state === "done") done = true;
      // まだ支払っていない（画面を開いただけ）・コンビニ払いの入金待ちは、覚えたままにする
      else keep.push(x);
    } catch (e) {
      keep.push(x);
      console.error("[plus] heal", e instanceof Error ? e.message : e);
    }
  }
  if (keep.length !== list.length) await setSetting(openKey(userId), JSON.stringify(keep));
  return done;
}

/**
 * 毎日の定時処理：この3日に済んだ支払いを Stripe から引いて、写しもれが無いか確かめる（何度呼んでも同じ結果）。
 * Webhook が届かず、支払いのあとに誰もページを開いていないときも、1日以内に使えるようになる。
 */
export async function reconcileRecent(): Promise<number> {
  const since = Math.floor(Date.now() / 1000) - OPEN_DAYS * 86_400;
  let seen = 0;
  let after: string | undefined;
  for (let page = 0; page < 5; page++) {
    const r = await getStripe().checkout.sessions.list({ created: { gte: since }, limit: 100, ...(after ? { starting_after: after } : {}) });
    for (const s of r.data) {
      if (s.metadata?.kind !== PLUS.metadataKind || s.status !== "complete") continue;
      seen++;
      await ensureForSession(s.id).catch((e) => console.error("[plus] reconcile", e instanceof Error ? e.message : e));
    }
    if (!r.has_more || !r.data.length) break;
    after = r.data[r.data.length - 1].id;
  }
  return seen;
}

/**
 * 支払いが済んだ申し込みを、記録に写す。Webhook と、支払いから戻った画面の両方から呼ばれ、何度呼んでも同じ結果になる。
 * 返り値：done＝写した（写してあった）／pending＝コンビニ払いなどで、まだお支払いを待っている／null＝プラスルームの支払いではない・済んでいない
 */
export async function ensureForSession(sessionId: string): Promise<{ state: "done" | "pending"; rec: PlusRecord | null; plan: PayPlan } | null> {
  if (!/^cs_[A-Za-z0-9_]{10,200}$/.test(sessionId)) return null;
  const stripe = getStripe();
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  if (session.metadata?.kind !== PLUS.metadataKind || !session.metadata.apply || session.status !== "complete") return null;
  const raw = await getSetting(`plus_apply:${session.metadata.apply}`);
  if (!raw) throw new Error(`プラスルーム：申し込みの控えがありません（${sessionId}）`);
  const a = JSON.parse(raw) as Apply;
  const mail = session.customer_details?.email ?? undefined;

  // ---- 1年パス（1回払い。コンビニ払いは、お支払いの確認が、あとから来る）
  if (a.plan === "year") {
    if (session.payment_status !== "paid") {
      // コンビニ払いなど：お支払いの確認を待つ。通知を取りこぼしても、毎日の定時処理が確かめ直せるように、覚えておく
      await notePending(sessionId).catch(() => null);
      return { state: "pending", rec: await getPlus(a.userId), plan: "year" };
    }
    // 同じ支払いで、期限を二重にのばさない
    if (await claimOnce(`year:${sessionId}`)) {
      try {
        const cur = (await getPlus(a.userId)) ?? blank(a.userId);
        const next: PlusRecord = { ...extendPass(cur, "year", PLUS.yearDays, Date.now()), key: cur.key ?? a.key, mail: mail ?? cur.mail, ...mailFrom(mail, cur) };
        await registerPlus(next);
        await bumpCount("year_sold").catch(() => null);
        await sendPlusMail(next.mail, yearMail(next.passEnds!, next.key)).catch((e) => console.error("[plus] year mail", e instanceof Error ? e.message : e));
        await notifyStaff("プラスルームの1年パスが、1つ売れました", `支払い：${sessionId}\n奨学コードの在庫が、1つ増えました。\n（お子さんの名前・保護者の方の連絡先は、このメールには書いていません）`).catch(() => null);
      } catch (e) {
        await releaseOnce(`year:${sessionId}`).catch(() => null);
        throw e;
      }
    }
    return { state: "done", rec: await getPlus(a.userId), plan: "year" };
  }

  // ---- 月払い・家族プラン
  if (session.payment_status !== "paid") return null;
  const subId = idOf(session.subscription);
  if (!subId) return null;
  const current = await getPlus(a.userId);
  if (current?.sub?.subId === subId) return { state: "done", rec: current, plan: a.plan };
  const sub = await stripe.subscriptions.retrieve(subId);
  // もう終わっている契約の申し込み（解約したあとに申し込み直した人の、前の申し込み。毎日の見直しが、3日ぶんを見るので通る）：何もしない
  if (["canceled", "unpaid", "incomplete_expired"].includes(sub.status)) return { state: "done", rec: current, plan: a.plan };
  // 同じアカウントで、申し込みを2つ進めたとき：先の契約を残し、あとの契約は請求が続かないように止める（1回目の返金は、人が確かめる）
  if (current && subAlive(current.sub)) {
    await stripe.subscriptions.cancel(subId).catch(() => null);
    console.error("[plus] 二重の申し込み", sessionId);
    await notifyStaff("プラスルームで、申し込みが二重に入りました", `同じアカウントで、月払いの申し込みが2つ進みました。先の契約を残し、あとの契約（${subId}）は止めました。1回目のお支払いが二重になっていないか、Stripe で確かめて、必要なら返金してください。`).catch(() => null);
    return { state: "done", rec: current, plan: a.plan };
  }
  const rec: PlusRecord = { ...(current ?? blank(a.userId)), sub: subFrom(sub as unknown as Parameters<typeof subFrom>[0], a.plan), key: current?.key ?? a.key, mail: mail ?? current?.mail, ...mailFrom(mail, current), welcomed: false };
  await registerPlus(rec);
  // 控えのメールと社内へのお知らせは、1つの契約に1回だけ（Webhook と、戻ってきた画面が重なっても）
  if (await claimOnce(`welcome:${subId}`)) {
    await sendWelcomeOnce(a.userId).catch((e) => console.error("[plus] welcome", e instanceof Error ? e.message : e));
    await notifyStaff(`プラスルーム（${PAY_PLANS[a.plan].name}）に、お申し込みがありました`, `契約：${subId}\n（お子さんの名前・保護者の方の連絡先は、このメールには書いていません）`).catch(() => null);
  }
  return { state: "done", rec: (await getPlus(a.userId)) ?? rec, plan: a.plan };
}

// ---- お支払いの確認を待っている1年パス（コンビニ払い）。7日たったものは、一覧から外す
const PENDING_KEY = "plus_pending";
const PENDING_DAYS = 7;
async function readPending(): Promise<{ id: string; at: number }[]> {
  try {
    const v = JSON.parse((await getSetting(PENDING_KEY)) ?? "[]") as unknown;
    return Array.isArray(v) ? v.filter((x): x is { id: string; at: number } => !!x && typeof x.id === "string" && typeof x.at === "number") : [];
  } catch {
    return [];
  }
}
async function notePending(sessionId: string): Promise<void> {
  const list = await readPending();
  if (!list.some((x) => x.id === sessionId)) await setSetting(PENDING_KEY, JSON.stringify([...list, { id: sessionId, at: Date.now() }].slice(-200)));
}
/** 毎日の定時処理：待っている支払いを確かめ直す */
export async function checkPending(): Promise<number> {
  const list = await readPending();
  const keep: { id: string; at: number }[] = [];
  let done = 0;
  for (const x of list) {
    const r = await ensureForSession(x.id).catch(() => null);
    if (r?.state === "done") done++;
    else if (Date.now() - x.at < PENDING_DAYS * 86_400_000) keep.push(x);
  }
  if (keep.length !== list.length) await setSetting(PENDING_KEY, JSON.stringify(keep));
  return done;
}

/**
 * 申し込みの控え。1つの契約に1回だけ送る。
 * 「送った」しるしは、記録（welcomed）とは別に、契約ごとにも持つ（plus_sent:<契約のID>）。
 * Webhook と、戻ってきた画面が重なって、記録の welcomed が false に書きもどされても、毎日の定時処理が二重に送らないように。
 */
export async function sendWelcomeOnce(userId: string): Promise<void> {
  const rec = await getPlus(userId);
  if (!rec || rec.welcomed || !rec.sub || !rec.mail) return;
  const mark = `plus_sent:${rec.sub.subId}`;
  if (!(await getSetting(mark))) {
    if (!(await sendPlusMail(rec.mail, welcomeMail(rec.sub.plan, rec.sub, rec.key)))) return;
    await setSetting(mark, new Date(Date.now()).toISOString());
  }
  const fresh = (await getPlus(userId)) ?? rec;
  if (fresh.sub?.subId === rec.sub.subId) await savePlus({ ...fresh, welcomed: true });
}

async function sendNotice(rec: PlusRecord, kind: NoticeKind): Promise<void> {
  if (!rec.sub || !rec.mail) return;
  await sendPlusMail(rec.mail, noticeMail(kind, rec.sub, rec.key)).catch((e) => console.error("[plus] notice", kind, e instanceof Error ? e.message : e));
}

/** 契約の状態を、Stripe から読み直して写す。支払いの失敗・終了に気づいたら、1回だけお知らせを送る */
export async function syncPlus(userId: string): Promise<PlusRecord | null> {
  const first = await getPlus(userId);
  if (!first?.sub) return first;
  const sub = await getStripe().subscriptions.retrieve(first.sub.subId);
  // Stripe を待つあいだに、記録が変わっているかもしれないので読み直す
  const rec = await getPlus(userId);
  if (!rec?.sub || rec.sub.subId !== sub.id) return rec;
  const before = rec.sub;
  // プランは、契約に付けた印（metadata.plus_plan）から読む（設定ページで家族プランに変えたとき、印も書きかえる）
  const marked = sub.metadata?.plus_plan;
  const next = subFrom(sub as unknown as Parameters<typeof subFrom>[0], marked === "family" || marked === "monthly" ? marked : before.plan, before);
  if (JSON.stringify(before) === JSON.stringify(next)) return rec;
  const saved: PlusRecord = { ...rec, sub: next };
  await savePlus(saved);
  if (next.status === "past_due" && before.status !== "past_due") await sendNotice(saved, "past_due");
  if (subEnded(next) && !subEnded(before)) await sendNotice(saved, "ended");
  return saved;
}

/** Stripe の通知（契約の更新・終了）から */
export async function syncPlusBySubscription(subId: string): Promise<PlusRecord | null> {
  const rec = await getPlusBySub(subId);
  // 申し込みの処理より先に、契約の通知が来たときは、まだ対応が無い（申し込みの処理の中で写す）
  return rec ? syncPlus(rec.userId) : null;
}

/** 毎日の定時処理：通知を取りこぼしていても、1日以内に正しい状態にもどす */
export async function syncAllPlus(): Promise<{ ok: number; ng: number }> {
  let ok = 0;
  let ng = 0;
  await checkPending().catch((e) => console.error("[plus] pending", e instanceof Error ? e.message : e));
  await reconcileRecent().catch((e) => console.error("[plus] reconcile", e instanceof Error ? e.message : e));
  for (const id of await listSubUsers()) {
    try {
      const rec = await getPlus(id);
      if (!rec?.sub || subEnded(rec.sub)) continue;
      await syncPlus(id);
      if (!rec.welcomed) await sendWelcomeOnce(id);
      ok++;
    } catch (e) {
      ng++;
      console.error("[plus] sync", e instanceof Error ? e.message : e);
    }
  }
  return { ok, ng };
}

/** 解約する（期間の終わりで止める）・解約を取り消す */
export async function setCancel(rec: PlusRecord, cancel: boolean): Promise<PlusRecord | null> {
  if (!rec.sub) throw new PlusError("月払いのご契約が見つかりませんでした。");
  const sub = await getStripe().subscriptions.retrieve(rec.sub.subId);
  if (["canceled", "unpaid", "incomplete_expired"].includes(sub.status)) throw new PlusError("このご契約は、すでに終わっています。");
  const changed = sub.cancel_at_period_end !== cancel;
  if (changed) await getStripe().subscriptions.update(sub.id, { cancel_at_period_end: cancel });
  const next = await syncPlus(rec.userId);
  if (next && changed) await sendNotice(next, cancel ? "cancel" : "resume");
  return next;
}

/**
 * 月払い → 家族プラン。値段は、次のお支払いから変わる（途中の日割りの請求はしない）。きょうだい用のコードは、すぐ使える。
 * 家族プラン → 月払いは、ここでは受けない（お支払いずみの期間の、きょうだいの分をどうするかを、人が確かめる）。
 */
export async function upgradeToFamily(rec: PlusRecord): Promise<PlusRecord | null> {
  if (!rec.sub || !subAlive(rec.sub)) throw new PlusError("月払いのご契約が見つかりませんでした。");
  if (rec.sub.plan === "family") return rec;
  const stripe = getStripe();
  const sub = await stripe.subscriptions.retrieve(rec.sub.subId);
  if (["canceled", "unpaid", "incomplete_expired"].includes(sub.status)) throw new PlusError("このご契約は、すでに終わっています。");
  if (sub.cancel_at_period_end) throw new PlusError("解約の手続きずみです。家族プランに変えるときは、先に、解約を取り消してください。");
  const item = sub.items.data[0];
  if (!item) throw new Error("プラスルーム：契約の中身が読めませんでした");
  await stripe.subscriptions.update(sub.id, {
    items: [{ id: item.id, price: await priceId("family") }],
    proration_behavior: "none",
    metadata: { ...sub.metadata, kind: PLUS.metadataKind, plus_plan: "family" },
    description: `${PLUS.full}（${PAY_PLANS.family.name}）`,
  });
  const next = await syncPlus(rec.userId);
  if (next?.sub?.plan === "family") {
    await sendNotice(next, "family");
    await notifyStaff("プラスルームで、月払いから家族プランへの変更がありました", `契約：${sub.id}\n（お子さんの名前・保護者の方の連絡先は、このメールには書いていません）`).catch(() => null);
  }
  return next;
}

/** カードを変えるためだけの Stripe の画面（ほかのプランへの変更は出さない） */
export async function cardUpdateUrl(rec: PlusRecord, origin: string): Promise<string> {
  if (!rec.sub?.customerId || !rec.key) throw new PlusError("月払いのご契約が見つかりませんでした。");
  // もどる先は、設定ページのリンク（鍵つき。開くと、鍵をクッキーに入れ直して、鍵の無いURLに移る）
  const back = `${origin}${PLUS.parentPath}/k/${encodeURIComponent(rec.key)}`;
  const s = await getStripe().billingPortal.sessions.create({
    customer: rec.sub.customerId,
    return_url: back,
    flow_data: { type: "payment_method_update", after_completion: { type: "redirect", redirect: { return_url: back } } },
  });
  return s.url;
}

/** 設定ページのリンクを、登録してある保護者の方のアドレスに送り直す（1時間に1回まで） */
export async function resendLink(rec: PlusRecord): Promise<boolean> {
  if (!rec.key || !rec.mail) return false;
  const hour = new Date(Date.now()).toISOString().slice(0, 13);
  if (!(await claimOnce(`link:${rec.userId}:${hour}`))) return false;
  return sendPlusMail(rec.mail, linkMail(rec.key));
}
