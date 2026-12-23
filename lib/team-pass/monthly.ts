import type Stripe from "stripe";
import {
  getOrCreateSubscription,
  getStripe,
  grantSeasonPass,
} from "@bluespring/aoharu-entitlements";
import { getSetting, setSetting } from "@/lib/social/store";
import {
  EARLY_NAME,
  EARLY_PAYMENTS,
  EARLY_PER_STUDENT,
  MIN_STUDENTS,
  MONTHLY_PER_STUDENT,
  MONTHLY_PER_STUDENT_OVER10,
  yen,
} from "./pricing";
import {
  amountOf,
  checkStart,
  dateLabel,
  isEarlyStart,
  isImmediate,
  MAX_STUDENTS,
  payDayLabel,
  paymentNo,
  startAtOf,
} from "./schedule";
import {
  dashboardUrl,
  getTeamPass,
  getTeamPassByManagerKey,
  newCode,
  newManagerKey,
  saveTeamPass,
  TEACHER_SEATS,
  TEAM_METADATA_KIND,
  type TeamPass,
} from "./store";

// 塾向けの月払いの本契約（2026-12-24 じゅんさんの判断）。料金は pricing.ts、日付の計算は schedule.ts。
//
// 流れ：/juku/moushikomi → 申し込みの控えを保存（team_apply:<id>）→ Stripe の画面 → 招待コードが使えるようになる。
//  - きょう始める：Checkout の subscription で、その場で1回目を支払う。
//  - 先の日に始める：Checkout の setup でカードだけ登録し、契約は「開始日までは trialing」で作る。開始日の10時に1回目を引き落とす。
//    （Checkout の trial を使うと「無料トライアル」と表示され、無料期間があるように見えるため）
//  - 早期スタート割は、最初の12回が別の値段（Price）。12回目の期間に入ったら、定価の Price に入れかえる。
//  - 契約の状態は、いつも Stripe から読み直して TeamPass に写す（syncMonthly）。Webhook と毎日の定時処理の両方から呼ぶ。
// 保存先は app_settings（新しいテーブルは無い）：
//   team_apply:<id> 申し込みの控え／team_pass_sub:<契約ID> → コード／team_pass_contract:<鍵> → コード／team_pass_monthlies コードの一覧

export const MONTHLY_KIND = "team_monthly";
const LIST_KEY = "team_pass_monthlies";
const DAY = 86400000;
/** 期間の終わりから、引き落としの処理が終わるまでの余裕 */
const RENEW_MARGIN = 2 * DAY;
/** 支払いに失敗してから、使えなくなるまでの日数 */
export const PAST_DUE_GRACE_DAYS = 7;

/** 申し込み画面を開けるか。本番の確認がすむまでは閉じておく（環境変数 JUKU_MONTHLY_CHECKOUT=on で開く） */
export const isMonthlyOpen = () => process.env.JUKU_MONTHLY_CHECKOUT === "on";

export const contractUrl = (key: string) =>
  `https://app.bluespring.co.jp/juku/keiyaku?k=${encodeURIComponent(key)}`;

export type MonthlyApply = {
  id: string;
  org: string;
  students: number;
  startDate: string;
  early: boolean;
  /** 発行する（または引きつぐ）招待コード。先に決めておき、何度処理しても同じ結果にする */
  code: string;
  mgr: string;
  contractKey: string;
  /** お試しなどのコードを引きつぐか */
  carry: boolean;
  /** 引きつがない人（userId） */
  drop: string[];
  createdAt: string;
};

export class ApplyError extends Error {}

// ---- 申し込み ----

export async function createMonthlyApply(
  input: {
    org: string;
    students: number;
    startDate: string;
    /** 先生用ページの鍵。あれば、そのコードと生徒さんを引きつぐ */
    managerKey?: string;
    /** 引きつがない人の番号（1から） */
    drop?: number[];
  },
  origin: string,
  now = Date.now(),
): Promise<string> {
  const org = input.org.trim().slice(0, 80);
  if (!org) throw new ApplyError("塾・教室の名前を入れてください。");
  const students = Math.floor(input.students);
  if (!(students >= MIN_STUDENTS && students <= MAX_STUDENTS))
    throw new ApplyError(
      `人数は${MIN_STUDENTS}〜${MAX_STUDENTS}人で入れてください。`,
    );
  if (!checkStart(input.startDate, now))
    throw new ApplyError("開始日は、きょうから90日先までで選んでください。");

  let base: TeamPass | null = null;
  let drop: string[] = [];
  if (input.managerKey) {
    base = await getTeamPassByManagerKey(input.managerKey);
    if (!base)
      throw new ApplyError(
        "先生用のページが見つかりませんでした。先生用のページから、もう一度お進みください。",
      );
    if (base.monthly && !isEnded(base))
      throw new ApplyError("この招待コードは、すでに本契約ずみです。");
    const nos = new Set(input.drop ?? []);
    drop = base.users.filter((_, i) => nos.has(i + 1));
    const keep = base.users.length - drop.length;
    if (keep > students + TEACHER_SEATS)
      throw new ApplyError(
        `続けて使う人が${keep}人います。先生1人を入れて${students + TEACHER_SEATS}人までなので、人数をふやすか、続けない人を選んでください。`,
      );
  }
  let code = base?.code ?? newCode();
  while (!base && (await getTeamPass(code))) code = newCode();
  const early = isEarlyStart(input.startDate);
  const apply: MonthlyApply = {
    id: newManagerKey(),
    org,
    students,
    startDate: input.startDate,
    early,
    code,
    mgr: base?.mgr ?? newManagerKey(),
    contractKey: newManagerKey(),
    carry: !!base,
    drop,
    createdAt: new Date(now).toISOString(),
  };
  await setSetting(`team_apply:${apply.id}`, JSON.stringify(apply));
  const session = await createSession(apply, origin, now);
  if (!session.url) throw new Error("no checkout url");
  return session.url;
}

async function createSession(a: MonthlyApply, origin: string, now: number) {
  const stripe = getStripe();
  const metadata = { kind: MONTHLY_KIND, apply: a.id };
  const first = amountOf(a.students, a.early, 1);
  const common = {
    payment_method_types: ["card" as const],
    metadata,
    success_url: `${origin}/juku/keiyaku-kanryo?checkout=success&plan=juku_monthly&value=${first}&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: a.carry
      ? `${origin}/juku/moushikomi?k=${encodeURIComponent(a.mgr)}`
      : `${origin}/juku/moushikomi`,
  };
  const later = a.early
    ? `${EARLY_PAYMENTS}回目までは生徒1人 月${EARLY_PER_STUDENT}円、そのあとは定価（1人 月${MONTHLY_PER_STUDENT}円、11人目から${MONTHLY_PER_STUDENT_OVER10}円）です。`
    : "";
  if (isImmediate(a.startDate, now)) {
    return stripe.checkout.sessions.create({
      ...common,
      mode: "subscription",
      line_items: [{ price: await priceId(a.early), quantity: a.students }],
      subscription_data: { metadata, description: `${a.org}（生徒${a.students}人）` },
      custom_text: {
        submit: {
          message: `きょう1回目の${yen(first)}（税込）をお支払いいただき、その後は${payDayLabel(a.startDate)}に自動でお支払いになります。${later}いつでも解約できます。`,
        },
      },
    });
  }
  return stripe.checkout.sessions.create({
    ...common,
    mode: "setup",
    customer_creation: "always",
    setup_intent_data: { metadata },
    custom_text: {
      submit: {
        message: `いまはカードの登録だけで、お支払いはありません。開始日の${dateLabel(startAtOf(a.startDate)!)}に1回目の${yen(first)}（税込）、その後は${payDayLabel(a.startDate)}に自動でお支払いになります。${later}開始日の前日までの解約なら、請求はありません。`,
      },
    },
  });
}

// ---- Stripe の値段（Price）。無ければ1回だけ作る ----

const LOOKUP = {
  early: `juku_monthly_early_${EARLY_PER_STUDENT}`,
  regular: `juku_monthly_${MONTHLY_PER_STUDENT}_${MONTHLY_PER_STUDENT_OVER10}`,
};
const priceCache = new Map<string, string>();

async function findPrice(key: string): Promise<string | null> {
  const r = await getStripe().prices.list({
    lookup_keys: [key],
    active: true,
    limit: 1,
  });
  return r.data[0]?.id ?? null;
}

async function priceId(early: boolean): Promise<string> {
  const key = early ? LOOKUP.early : LOOKUP.regular;
  const cached = priceCache.get(key);
  if (cached) return cached;
  let id = await findPrice(key);
  if (!id) {
    const base = {
      currency: "jpy",
      recurring: { interval: "month" as const },
      tax_behavior: "inclusive" as const,
      lookup_key: key,
    };
    try {
      const p = await getStripe().prices.create(
        early
          ? {
              ...base,
              unit_amount: EARLY_PER_STUDENT,
              product_data: {
                name: `アオハルOS 塾向けプラン（生徒1人・1か月）${EARLY_NAME}`,
              },
            }
          : {
              ...base,
              billing_scheme: "tiered",
              tiers_mode: "graduated",
              tiers: [
                { up_to: 10, unit_amount: MONTHLY_PER_STUDENT },
                { up_to: "inf", unit_amount: MONTHLY_PER_STUDENT_OVER10 },
              ],
              product_data: {
                name: "アオハルOS 塾向けプラン（生徒1人・1か月）",
              },
            },
      );
      id = p.id;
    } catch (e) {
      // ほぼ同時に2人が申し込んで、先に作られていたとき
      id = await findPrice(key);
      if (!id) throw e;
    }
  }
  priceCache.set(key, id);
  return id;
}

// ---- 支払い（またはカードの登録）が済んだあと ----

/**
 * Checkout が済んだ申し込みを契約にする。Webhook と完了ページの両方から呼ばれ、何度呼んでも同じ契約になる。
 * 済んでいなければ null
 */
export async function ensureMonthlyForSession(
  sessionId: string,
): Promise<TeamPass | null> {
  const stripe = getStripe();
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  if (
    session.metadata?.kind !== MONTHLY_KIND ||
    !session.metadata.apply ||
    session.status !== "complete"
  )
    return null;
  const raw = await getSetting(`team_apply:${session.metadata.apply}`);
  if (!raw) throw new Error(`申し込みの控えがありません: ${sessionId}`);
  const a = JSON.parse(raw) as MonthlyApply;

  const current = await getTeamPass(a.code);
  if (current?.monthly?.key === a.contractKey) return current;
  // 同じコードの申し込みを2つ開いて、両方とも進めたとき：先の契約を残し、あとの契約は請求が続かないように止める
  if (current?.monthly && !isEnded(current)) {
    const extra = idOf(session.subscription);
    if (extra) await stripe.subscriptions.cancel(extra).catch(() => null);
    console.error("[juku-monthly] 二重の申し込み", a.code, sessionId, extra);
    await notifyStaff(
      `塾向けプランで、同じ招待コード ${a.code}（${a.org}）の申し込みが二重に入りました。先の契約を残し、あとの契約は止めました。${extra ? "1回目のお支払いが済んでいるので、Stripe で返金してください。" : "お支払いはありません。"}Checkout: ${sessionId}`,
    ).catch(() => null);
    return current;
  }

  const customerId = idOf(session.customer);
  if (!customerId) throw new Error(`Stripe の顧客がありません: ${sessionId}`);
  await stripe.customers.update(customerId, {
    name: a.org,
    metadata: { kind: MONTHLY_KIND, code: a.code },
    preferred_locales: ["ja"],
  });

  let subscriptionId = idOf(session.subscription);
  if (!subscriptionId) {
    if (session.payment_status === "unpaid") return null;
    const setupId = idOf(session.setup_intent);
    if (!setupId) throw new Error(`カードの登録がありません: ${sessionId}`);
    const setup = await stripe.setupIntents.retrieve(setupId);
    const card = idOf(setup.payment_method);
    if (setup.status !== "succeeded" || !card) return null;
    const startAt = Math.floor(startAtOf(a.startDate)! / 1000);
    const nowSec = Math.floor(Date.now() / 1000);
    const sub = await stripe.subscriptions.create(
      {
        customer: customerId,
        items: [{ price: await priceId(a.early), quantity: a.students }],
        default_payment_method: card,
        // 開始日まで請求しない。登録に時間がかかって開始の時刻を過ぎていたら、すぐ始める
        ...(startAt > nowSec + 60 ? { trial_end: startAt } : {}),
        description: `${a.org}（生徒${a.students}人）`,
        metadata: { kind: MONTHLY_KIND, apply: a.id },
      },
      { idempotencyKey: `juku-monthly-${a.id}` },
    );
    subscriptionId = sub.id;
  } else {
    if (session.payment_status !== "paid") return null;
  }

  const now = new Date().toISOString();
  const base = a.carry ? current : null;
  const drop = new Set(a.drop);
  const pass: TeamPass = {
    ...(base ?? {
      users: [],
      createdAt: now,
      // 開始日までは使えない（契約の状態を写すときに、期限をのばす）
      endsAt: now,
    }),
    code: a.code,
    plan: "monthly",
    seats: a.students + TEACHER_SEATS,
    users: (base?.users ?? []).filter((u) => !drop.has(u)),
    sessionId,
    email: session.customer_details?.email ?? base?.email ?? null,
    org: a.org,
    mgr: a.mgr,
    monthly: {
      customerId,
      subscriptionId,
      students: a.students,
      startDate: a.startDate,
      early: a.early,
      status: "trialing",
      periodEnd: new Date(startAtOf(a.startDate)!).toISOString(),
      payments: 0,
      cancelAtPeriodEnd: false,
      key: a.contractKey,
    },
  };
  await saveTeamPass(pass);
  await setSetting(`team_pass_mgr:${a.mgr}`, a.code);
  await setSetting(`team_pass_contract:${a.contractKey}`, a.code);
  await setSetting(`team_pass_sub:${subscriptionId}`, a.code);
  const list = await monthlyCodes();
  if (!list.includes(a.code))
    await setSetting(LIST_KEY, JSON.stringify([a.code, ...list]));
  return (await syncMonthly(a.code)) ?? pass;
}

const idOf = (x: string | { id: string } | null | undefined): string | null =>
  !x ? null : typeof x === "string" ? x : x.id;

export async function monthlyCodes(): Promise<string[]> {
  const v = await getSetting(LIST_KEY);
  try {
    const a = v ? JSON.parse(v) : [];
    return Array.isArray(a) ? a.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export async function listMonthlyPasses(): Promise<TeamPass[]> {
  const all = await Promise.all(
    (await monthlyCodes()).slice(0, 200).map((c) => getTeamPass(c)),
  );
  return all.filter((p): p is TeamPass => !!p?.monthly);
}

export async function getTeamPassByContractKey(
  key: string,
): Promise<TeamPass | null> {
  if (!/^[A-Z0-9]{20,40}$/.test(key)) return null;
  const code = await getSetting(`team_pass_contract:${key}`);
  const pass = code ? await getTeamPass(code) : null;
  return pass?.monthly?.key === key ? pass : null;
}

export const isEnded = (p: TeamPass) =>
  !p.monthly ||
  ["canceled", "unpaid", "incomplete_expired"].includes(p.monthly.status);

/** 次の支払いの額。次が無ければ null */
export function nextAmount(p: TeamPass): number | null {
  const m = p.monthly;
  if (!m || m.cancelAtPeriodEnd || isEnded(p)) return null;
  return amountOf(m.students, m.early, m.payments + 1);
}

// ---- Stripe の契約の状態を写す ----

/** Stripe から契約を読み直して、招待コードの期限・人数と、生徒さんの利用権に写す。契約が無ければ null */
export async function syncMonthly(code: string): Promise<TeamPass | null> {
  const first = await getTeamPass(code);
  if (!first?.monthly) return null;
  const sub = await getStripe().subscriptions.retrieve(
    first.monthly.subscriptionId,
  );
  // Stripe を待つあいだに、生徒さんがコードを入れているかもしれないので読み直す
  const pass = await getTeamPass(code);
  const m = pass?.monthly;
  if (!pass || !m || m.subscriptionId !== sub.id) return pass;

  const now = Date.now();
  const before = { status: m.status, early: m.early, payments: m.payments };
  const item = sub.items.data[0];
  const periodEnd = sub.current_period_end * 1000;
  m.status = sub.status;
  m.students = item?.quantity ?? m.students;
  m.periodEnd = new Date(periodEnd).toISOString();
  m.cancelAtPeriodEnd = sub.cancel_at_period_end;
  m.payments =
    sub.status === "trialing"
      ? 0
      : paymentNo(
          sub.billing_cycle_anchor * 1000,
          sub.current_period_start * 1000,
        );
  pass.seats = m.students + TEACHER_SEATS;

  let mail: "past_due" | "regular" | "ended" | null = null;
  if (sub.status === "active") {
    delete m.pastDueAt;
    pass.endsAt = new Date(
      periodEnd + (sub.cancel_at_period_end ? 0 : RENEW_MARGIN),
    ).toISOString();
  } else if (sub.status === "past_due") {
    if (!m.pastDueAt) {
      m.pastDueAt = new Date(now).toISOString();
      mail = "past_due";
    }
    pass.endsAt = new Date(
      Date.parse(m.pastDueAt) + PAST_DUE_GRACE_DAYS * DAY,
    ).toISOString();
  } else if (isEnded(pass)) {
    const end = Math.min((sub.ended_at ?? now / 1000) * 1000, now);
    if (Date.parse(pass.endsAt) > end) pass.endsAt = new Date(end).toISOString();
    if (!["canceled", "unpaid", "incomplete_expired"].includes(before.status))
      mail = "ended";
  }
  // trialing（開始日の前）は、期限をそのままにする：お試し中ならお試しの期限まで、新しいコードなら、まだ使えない

  // 早期スタート割の最後の回に入ったら、次の支払いから定価にする（日割りの請求は作らない）
  if (
    m.early &&
    sub.status === "active" &&
    m.payments >= EARLY_PAYMENTS &&
    item
  ) {
    const regular = await priceId(false);
    if (item.price.id !== regular) {
      await getStripe().subscriptions.update(sub.id, {
        items: [{ id: item.id, price: regular, quantity: m.students }],
        proration_behavior: "none",
      });
      mail = mail ?? "regular";
    }
  }

  await saveTeamPass(pass);
  if (sub.status !== "trialing") await grantAll(pass);
  if (mail)
    await sendMail(pass, mail).catch((e) =>
      console.error("[juku-monthly] mail", e instanceof Error ? e.message : e),
    );
  return pass;
}

export async function syncMonthlyBySubscription(
  subscriptionId: string,
): Promise<TeamPass | null> {
  const code = await getSetting(`team_pass_sub:${subscriptionId}`);
  // 申し込みの処理より先に契約の通知が来たときは、まだ対応が無い（申し込みの処理の中で写す）
  return code ? syncMonthly(code) : null;
}

/** 毎日の定時処理：通知を取りこぼしていても、1日以内に正しい状態にもどす */
export async function syncAllMonthly(): Promise<{ ok: number; ng: number }> {
  let ok = 0;
  let ng = 0;
  for (const p of await listMonthlyPasses()) {
    if (isEnded(p)) continue;
    try {
      await syncMonthly(p.code);
      ok++;
    } catch (e) {
      ng++;
      console.error(
        "[juku-monthly] sync",
        p.code,
        e instanceof Error ? e.message : e,
      );
    }
  }
  return { ok, ng };
}

const grantKey = (code: string) => `${TEAM_METADATA_KIND}:${code}`;

/** コードを入れた人の利用権の期限を、契約に合わせる。自分で契約した人・ほかのコードの人にはさわらない */
async function grantAll(pass: TeamPass): Promise<void> {
  for (const userId of pass.users) {
    try {
      const row = await getOrCreateSubscription(userId);
      if (row.plan !== "free" && row.stripe_price_id !== grantKey(pass.code))
        continue;
      const active = Date.parse(pass.endsAt) > Date.now();
      if (row.plan === "free" && !active) continue;
      await grantSeasonPass({
        userId,
        stripePriceId: grantKey(pass.code),
        endsAt: pass.endsAt,
      });
    } catch (e) {
      console.error(
        "[juku-monthly] grant",
        e instanceof Error ? e.message : e,
      );
    }
  }
}

// ---- 契約の変更（/juku/keiyaku から） ----

export async function setStudents(
  pass: TeamPass,
  students: number,
): Promise<TeamPass | null> {
  const n = Math.floor(students);
  if (!(n >= MIN_STUDENTS && n <= MAX_STUDENTS))
    throw new ApplyError(
      `人数は${MIN_STUDENTS}〜${MAX_STUDENTS}人で入れてください。`,
    );
  if (pass.users.length > n + TEACHER_SEATS)
    throw new ApplyError(
      `いまコードを使っている人が${pass.users.length}人います。先に、使わなくなった人を外してください。`,
    );
  const sub = await openSubscription(pass);
  const item = sub.items.data[0];
  await getStripe().subscriptions.update(sub.id, {
    items: [{ id: item.id, quantity: n }],
    // 増やした分・減らした分の日割りはしない。次の支払日から新しい人数の料金になる
    proration_behavior: "none",
  });
  return syncMonthly(pass.code);
}

export async function setCancel(
  pass: TeamPass,
  cancel: boolean,
): Promise<TeamPass | null> {
  const sub = await openSubscription(pass);
  if (sub.cancel_at_period_end !== cancel)
    await getStripe().subscriptions.update(sub.id, {
      cancel_at_period_end: cancel,
    });
  const next = await syncMonthly(pass.code);
  if (next && sub.cancel_at_period_end !== cancel)
    await sendMail(next, cancel ? "cancel" : "resume").catch((e) =>
      console.error("[juku-monthly] mail", e instanceof Error ? e.message : e),
    );
  return next;
}

async function openSubscription(pass: TeamPass): Promise<Stripe.Subscription> {
  if (!pass.monthly) throw new ApplyError("契約が見つかりませんでした。");
  const sub = await getStripe().subscriptions.retrieve(
    pass.monthly.subscriptionId,
  );
  if (["canceled", "unpaid", "incomplete_expired"].includes(sub.status))
    throw new ApplyError("この契約は、すでに終わっています。");
  return sub;
}

/** コードを使っている人を外す（番号は1から。表示のあとで並びが変わっていたら、まちがえて外さないように名前も確かめる） */
export async function removeUser(
  code: string,
  no: number,
  name: string,
): Promise<void> {
  const pass = await getTeamPass(code);
  const userId = pass?.users[no - 1];
  if (!pass || !userId || (pass.names?.[userId] || `${no}人目`) !== name)
    throw new ApplyError(
      "一覧が新しくなっています。ページを開き直してください。",
    );
  pass.users.splice(no - 1, 1);
  if (pass.names) delete pass.names[userId];
  await saveTeamPass(pass);
  const row = await getOrCreateSubscription(userId);
  if (row.plan !== "free" && row.stripe_price_id === grantKey(code))
    await grantSeasonPass({
      userId,
      stripePriceId: grantKey(code),
      endsAt: new Date(Date.now() - 1000).toISOString(),
    });
}

/** カードを変えるためだけの Stripe の画面（ほかのプランへの変更は出さない） */
export async function cardUpdateUrl(
  pass: TeamPass,
  origin: string,
): Promise<string> {
  if (!pass.monthly) throw new ApplyError("契約が見つかりませんでした。");
  const back = `${origin}/juku/keiyaku?k=${encodeURIComponent(pass.monthly.key)}`;
  const s = await getStripe().billingPortal.sessions.create({
    customer: pass.monthly.customerId,
    return_url: back,
    flow_data: {
      type: "payment_method_update",
      after_completion: { type: "redirect", redirect: { return_url: back } },
    },
  });
  return s.url;
}

// ---- メール ----

/** 申し込みの控え。1つの契約に1回だけ送る（Webhook から呼ぶ） */
export async function sendWelcomeOnce(code: string): Promise<void> {
  const pass = await getTeamPass(code);
  if (!pass?.monthly || pass.monthly.mailed) return;
  await sendMail(pass, "welcome");
  const again = await getTeamPass(code);
  if (!again?.monthly) return;
  again.monthly.mailed = true;
  await saveTeamPass(again);
}

type MailKind =
  | "welcome"
  | "past_due"
  | "regular"
  | "cancel"
  | "resume"
  | "ended";

export function mailText(
  p: TeamPass,
  kind: MailKind,
): { subject: string; lines: string[] } {
  const m = p.monthly!;
  const next = nextAmount(p);
  const head = `${p.org ?? "塾・教室"} 様`;
  const manage = ["▼ 契約の確認・人数の変更・解約（申し込まれた方だけでお持ちください）", contractUrl(m.key)];
  switch (kind) {
    case "welcome":
      return {
        subject: "【アオハルOS】塾向けプランのお申し込みを受け付けました",
        lines: [
          head,
          "",
          "アオハルOS 塾向けプランをお申し込みいただき、ありがとうございます。",
          "",
          `招待コード: ${p.code}`,
          `人数: 生徒${m.students}人＋先生${TEACHER_SEATS}人`,
          `開始日: ${dateLabel(startAtOf(m.startDate)!)}${m.status === "trialing" ? "（この日の10時ごろから使えます）" : ""}`,
          `お支払い: ${payDayLabel(m.startDate)}に自動で${yen(amountOf(m.students, m.early, 1))}（税込）`,
          ...(m.early
            ? [
                `${EARLY_NAME}: 最初の${EARLY_PAYMENTS}回のお支払いが、生徒1人 月${EARLY_PER_STUDENT}円です。${EARLY_PAYMENTS + 1}回目からは定価（1人 月${MONTHLY_PER_STUDENT}円、11人目から${MONTHLY_PER_STUDENT_OVER10}円）になります。`,
              ]
            : []),
          "",
          "▼ 生徒さん・先生ご自身がコードを入れるページ（各自のアカウントで登録・ログインしてから入れてください）",
          `https://app.bluespring.co.jp/juku/code?c=${encodeURIComponent(p.code)}`,
          ...(p.users.length
            ? ["すでにコードを入れている方は、入れ直さなくても、開始日から使えます。"]
            : []),
          "",
          ...(p.mgr
            ? [
                "▼ 先生用のページ（生徒さんの学習状況が見られます。先生だけでお持ちください）",
                dashboardUrl(p.mgr),
                "",
              ]
            : []),
          ...manage,
        ],
      };
    case "past_due":
      return {
        subject: "【アオハルOS】お支払いが確認できませんでした",
        lines: [
          head,
          "",
          "塾向けプランの今月のお支払いが、カード会社で承認されませんでした。",
          `カードを確かめて、下のページから新しいカードを登録してください。${dateLabel(p.endsAt)}までにお支払いが確認できない場合、招待コードが使えなくなります。`,
          "",
          ...manage,
        ],
      };
    case "regular":
      return {
        subject: `【アオハルOS】次のお支払いから定価になります（${EARLY_NAME}の終わり）`,
        lines: [
          head,
          "",
          `${EARLY_NAME}の${EARLY_PAYMENTS}回のお支払いが終わりました。`,
          `次の${dateLabel(m.periodEnd)}のお支払いから、定価の${yen(amountOf(m.students, false, 1))}（税込・生徒${m.students}人）になります。`,
          "続けない場合は、その前日までに、下のページから解約してください。",
          "",
          ...manage,
        ],
      };
    case "cancel":
      return {
        subject: "【アオハルOS】塾向けプランの解約を受け付けました",
        lines: [
          head,
          "",
          m.status === "trialing"
            ? "開始日の前に解約されたので、請求はありません。"
            : `${dateLabel(m.periodEnd)}で終わります。それまでは、いままでどおり使えます。この先の請求はありません。`,
          "取り消したいときは、終わる前に、下のページから「解約を取り消す」を押してください。",
          "",
          ...manage,
        ],
      };
    case "resume":
      return {
        subject: "【アオハルOS】解約を取り消しました",
        lines: [
          head,
          "",
          `塾向けプランは、このまま続きます。次のお支払いは${dateLabel(m.periodEnd)}、${next === null ? "" : `${yen(next)}（税込）`}です。`,
          "",
          ...manage,
        ],
      };
    case "ended":
      return {
        subject: "【アオハルOS】塾向けプランが終わりました",
        lines: [
          head,
          "",
          "塾向けプランの契約が終わりました。ご利用いただき、ありがとうございました。",
          "もう一度使いたいときは、先生用のページから、同じ招待コードのまま申し込めます。",
          ...(p.mgr ? [dashboardUrl(p.mgr)] : []),
        ],
      };
  }
}

async function sendMail(p: TeamPass, kind: MailKind): Promise<void> {
  if (!p.email) return;
  const { subject, lines } = mailText(p, kind);
  await post(
    p.email,
    subject,
    [
      ...lines,
      "",
      "ご不明な点は pr@bluespring.co.jp までご返信ください。",
      "株式会社ブルースプリング アオハルOS担当",
    ].join("\n"),
  );
  if (kind === "welcome" || kind === "past_due" || kind === "ended")
    await notifyStaff(
      `${subject}\n${p.org ?? ""}（${p.code}）・生徒${p.monthly?.students}人・開始日 ${p.monthly?.startDate}・いまの状態 ${p.monthly?.status}\n一覧：https://app.bluespring.co.jp/admin/team-pass`,
    ).catch(() => null);
}

const notifyStaff = (text: string) =>
  post("pr@bluespring.co.jp", "【社内】塾向けプランのお知らせ", text);

async function post(to: string, subject: string, text: string): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  const from =
    process.env.ONBOARDING_FROM_EMAIL ??
    process.env.SALES_FROM_EMAIL ??
    "アオハルOS（株式会社ブルースプリング） <pr@bluespring.co.jp>";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject,
      text,
      reply_to: "pr@bluespring.co.jp",
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
}
