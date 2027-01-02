import type Stripe from "stripe";
import { getStripe } from "@bluespring/aoharu-entitlements";
import { KOU_ON } from "@/lib/juku/kou";
import { getSetting, setSetting } from "@/lib/social/store";
import { pruneKou } from "./course-store";
import { dropKouOfCode, dropKouOfUser } from "./kou-store";
import {
  cleanSeats,
  emptySeats,
  fullSeats,
  MAX_STUDENTS,
  MIN_STUDENTS,
  monthlyPrice,
  PLAN_NAME,
  SEAT_KEYS,
  SEATS,
  seatsLabel,
  seatTotal,
  yen,
  type SeatCount,
  type SeatKey,
} from "./pricing";
import {
  checkStart,
  dateLabel,
  isImmediate,
  payDayLabel,
  paymentNo,
  startAtOf,
} from "./schedule";
import { fillSeats, overSeats, ROLE_NAME, type SeatRole } from "./seats";
import {
  applySeat,
  clearSeat,
  dashboardUrl,
  getTeamPass,
  getTeamPassByManagerKey,
  newCode,
  newManagerKey,
  saveTeamPass,
  TEACHER_SEATS,
  type TeamPass,
} from "./store";

// 塾向け「教室版」の月払いの本契約（2026-12-24 じゅんさんの判断。席を3種類にしたのは 2026-12-27）。料金は pricing.ts、席の決まりは seats.ts、日付の計算は schedule.ts。
//
// 流れ：/juku/moushikomi → 申し込みの控えを保存（team_apply:<id>）→ Stripe の画面 → 招待コードが使えるようになる。
//  - きょう始める：Checkout の subscription で、その場で1回目を支払う。
//  - 先の日に始める：Checkout の setup でカードだけ登録し、契約は「開始日までは trialing」で作る。開始日の10時に1回目を引き落とす。
//    （Checkout の trial を使うと「無料トライアル」と表示され、無料期間があるように見えるため）
//  - 席の種類ごとに、Stripe の品目（Price）が1つ。契約には、人数が1人以上の席の品目だけが入る。
//  - だれがどの席かは、先生が先生用のページで決める（assignSeats）。入ったときは、空いている席に安い順で入る。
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
  /** 席の種類ごとの数。前の料金（2026-12-26 まで）の控えには無く、students だけがある */
  seats?: SeatCount;
  /** 生徒の人数（席の合計） */
  students: number;
  startDate: string;
  /** 前の料金の早期スタート割。いまは使わない */
  early?: boolean;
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
    seats: SeatCount;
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
  const seats = cleanSeats(input.seats);
  if (!seats) throw new ApplyError(SEATS_ERROR);
  const students = seatTotal(seats);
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
  const apply: MonthlyApply = {
    id: newManagerKey(),
    org,
    seats,
    students,
    startDate: input.startDate,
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

const SEATS_ERROR = `席の数は、合わせて${MIN_STUDENTS}〜${MAX_STUDENTS}人で入れてください。`;

/** 申し込みの控えの席の数。前の料金の控え（人数だけ）は、全員を両方の席として読む */
const seatsOfApply = (a: MonthlyApply): SeatCount =>
  a.seats ? fullSeats(a.seats) : { ...emptySeats(), both: a.students };

/** Stripe の契約に入れる品目（人数が1人以上の席だけ） */
async function lineItems(seats: SeatCount) {
  const out: { price: string; quantity: number }[] = [];
  for (const k of SEAT_KEYS)
    if (seats[k] > 0) out.push({ price: await priceId(k), quantity: seats[k] });
  return out;
}

async function createSession(a: MonthlyApply, origin: string, now: number) {
  const stripe = getStripe();
  const metadata = { kind: MONTHLY_KIND, apply: a.id };
  const seats = seatsOfApply(a);
  const first = monthlyPrice(seats);
  const common = {
    payment_method_types: ["card" as const],
    metadata,
    success_url: `${origin}/juku/keiyaku-kanryo?checkout=success&plan=juku_monthly&value=${first}&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: a.carry
      ? `${origin}/juku/moushikomi?k=${encodeURIComponent(a.mgr)}`
      : `${origin}/juku/moushikomi`,
  };
  if (isImmediate(a.startDate, now)) {
    return stripe.checkout.sessions.create({
      ...common,
      mode: "subscription",
      line_items: await lineItems(seats),
      subscription_data: { metadata, description: `${a.org}（${seatsLabel(seats)}）` },
      custom_text: {
        submit: {
          message: `きょう1回目の${yen(first)}（税込）をお支払いいただき、その後は${payDayLabel(a.startDate)}に自動でお支払いになります。いつでも解約できます。`,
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
        message: `いまはカードの登録だけで、お支払いはありません。開始日の${dateLabel(startAtOf(a.startDate)!)}に1回目の${yen(first)}（税込）、その後は${payDayLabel(a.startDate)}に自動でお支払いになります。開始日の前日までの解約なら、請求はありません。`,
      },
    },
  });
}

// ---- Stripe の値段（Price）。無ければ1回だけ作る ----

const LOOKUP: Record<SeatKey, string> = {
  kyoka: `juku_seat_kyoka_${SEATS.kyoka.price}`,
  sogo: `juku_seat_sogo_${SEATS.sogo.price}`,
  both: `juku_seat_both_${SEATS.both.price}`,
  course: `juku_seat_course_${SEATS.course.price}`,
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

async function priceId(seat: SeatKey): Promise<string> {
  const key = LOOKUP[seat];
  const cached = priceCache.get(key);
  if (cached) return cached;
  let id = await findPrice(key);
  if (!id) {
    try {
      const p = await getStripe().prices.create({
        currency: "jpy",
        recurring: { interval: "month" },
        tax_behavior: "inclusive",
        lookup_key: key,
        unit_amount: SEATS[seat].price,
        // 請求書・領収書に出る名前。教材の代金ではなく、席（先生のしくみ）の料金だと分かる書き方にする
        product_data: {
          name: `アオハルOS ${PLAN_NAME} ${SEATS[seat].name}（生徒1人・1か月）`,
        },
      });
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

/** Stripe の品目が、どの席のものか。いまの席（4種類）でなければ null（前の料金の品目など） */
const seatOfPrice = (price: { lookup_key?: string | null }): SeatKey | null =>
  SEAT_KEYS.find((k) => LOOKUP[k] === price.lookup_key) ?? null;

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
      `${PLAN_NAME}で、同じ招待コード ${a.code}（${a.org}）の申し込みが二重に入りました。先の契約を残し、あとの契約は止めました。${extra ? "1回目のお支払いが済んでいるので、Stripe で返金してください。" : "お支払いはありません。"}Checkout: ${sessionId}`,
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
        items: await lineItems(seatsOfApply(a)),
        default_payment_method: card,
        // 開始日まで請求しない。登録に時間がかかって開始の時刻を過ぎていたら、すぐ始める
        ...(startAt > nowSec + 60 ? { trial_end: startAt } : {}),
        description: `${a.org}（${seatsLabel(seatsOfApply(a))}）`,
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
  const seats = seatsOfApply(a);
  const users = (base?.users ?? []).filter((u) => !drop.has(u));
  // 引きついだ人の席：前の契約で決めた席が空いていればそのまま、そうでなければ空いている席に安い順で入れる（先生が、あとで直す）
  const filled = fillSeats(seats, users, base?.seatOf ?? {});
  const pass: TeamPass = {
    ...(base ?? {
      users: [],
      createdAt: now,
      // 開始日までは使えない（契約の状態を写すときに、期限をのばす）
      endsAt: now,
    }),
    code: a.code,
    plan: "monthly",
    seats: seatTotal(seats) + TEACHER_SEATS,
    seatPlan: seats,
    seatOf: filled.seatOf,
    seatAuto: filled.auto,
    users,
    sessionId,
    email: session.customer_details?.email ?? base?.email ?? null,
    org: a.org,
    mgr: a.mgr,
    monthly: {
      customerId,
      subscriptionId,
      students: seatTotal(seats),
      seats,
      startDate: a.startDate,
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

/** 契約の席の数。前の料金で申し込まれた契約（席の種類がない）は、全員を両方の席として読む */
export const seatsOf = (p: TeamPass): SeatCount =>
  p.monthly?.seats ?? p.seatPlan ?? { ...emptySeats(), both: p.monthly?.students ?? 0 };

/** 次の支払いの額。次が無ければ null */
export function nextAmount(p: TeamPass): number | null {
  const m = p.monthly;
  if (!m || m.cancelAtPeriodEnd || isEnded(p)) return null;
  return monthlyPrice(seatsOf(p));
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
  const before = { status: m.status };
  const periodEnd = sub.current_period_end * 1000;
  // 席の数は、Stripe の契約の品目から読む。いまの席（4種類）ではない品目（前の料金）は、両方の席として数え、社内に1回だけ知らせる
  const seats = emptySeats();
  let odd = false;
  for (const it of sub.items.data) {
    const k = seatOfPrice(it.price);
    if (!k) odd = true;
    seats[k ?? "both"] += it.quantity ?? 0;
  }
  let oddNote = false;
  if (odd && !m.oddPrice) {
    m.oddPrice = true;
    oddNote = true;
  }
  m.status = sub.status;
  if (seatTotal(seats) > 0) {
    m.seats = seats;
    m.students = seatTotal(seats);
    pass.seatPlan = seats;
    // だれがどの席か：決めてある席はそのまま。席の数がへって入りきらない人・まだ決まっていない人は、空いている席に入れる
    const filled = fillSeats(seats, pass.users, pass.seatOf ?? {});
    pass.seatOf = filled.seatOf;
    pass.seatAuto = [...new Set([...(pass.seatAuto ?? []), ...filled.auto])].filter((u) => pass.users.includes(u));
  }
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

  let mail: "past_due" | "ended" | null = null;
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

  await saveTeamPass(pass);
  if (sub.status !== "trialing") await grantAll(pass);
  // 下書きを先生に見せる（lib/juku/kou.ts）：契約が終わったら、その教室で預かっている下書きを全部消す
  if (KOU_ON && mail === "ended")
    await dropKouOfCode(pass.code).catch((e) =>
      console.error("[juku-monthly] kou", e instanceof Error ? e.message : e),
    );
  if (mail)
    await sendMail(pass, mail).catch((e) =>
      console.error("[juku-monthly] mail", e instanceof Error ? e.message : e),
    );
  if (oddNote)
    await notifyStaff(
      `${PLAN_NAME}の契約 ${pass.code}（${pass.org ?? ""}）に、いまの席（4種類）ではない値段の品目が入っています（前の料金での申し込み）。Stripe の契約 ${sub.id} を確かめてください。画面では、全員を「両方の席」として出しています。`,
    ).catch(() => null);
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

/** コードを入れた人の利用権を、契約の期限と席に合わせる。自分で契約した人・ほかのコードの人にはさわらない（store.ts の applySeat） */
async function grantAll(pass: TeamPass): Promise<void> {
  for (const userId of pass.users) {
    try {
      await applySeat(pass, userId);
    } catch (e) {
      console.error(
        "[juku-monthly] grant",
        e instanceof Error ? e.message : e,
      );
    }
  }
}

// ---- 契約の変更（/juku/keiyaku から） ----

/** 席の数を変える（契約のページから）。増やした席はすぐに使え、料金は次の支払日から変わる */
export async function setSeats(
  pass: TeamPass,
  input: SeatCount,
): Promise<TeamPass | null> {
  const seats = cleanSeats(input);
  if (!seats) throw new ApplyError(SEATS_ERROR);
  if (pass.users.length > seatTotal(seats) + TEACHER_SEATS)
    throw new ApplyError(
      `いまコードを使っている人が${pass.users.length}人います。先に、使わなくなった人を外してください。`,
    );
  // 席をへらすとき：その席を使っている人がいるあいだは、へらせない
  const over = overSeats(
    seats,
    pass.users.map((u) => pass.seatOf?.[u] ?? "kyoka").filter((r) => r !== "teacher"),
  );
  if (over)
    throw new ApplyError(
      `いま「${ROLE_NAME[over.role]}」を使っている人が${over.want}人います。先に、先生用のページで席の種類を変えるか、使わなくなった人を外してください。`,
    );
  const sub = await openSubscription(pass);
  const left = { ...seats };
  const items: Stripe.SubscriptionUpdateParams.Item[] = [];
  for (const it of sub.items.data) {
    const k = seatOfPrice(it.price);
    if (k && left[k] > 0) {
      items.push({ id: it.id, quantity: left[k] });
      left[k] = 0;
    } else items.push({ id: it.id, deleted: true });
  }
  for (const k of SEAT_KEYS)
    if (left[k] > 0) items.push({ price: await priceId(k), quantity: left[k] });
  await getStripe().subscriptions.update(sub.id, {
    items,
    // 増やした分・減らした分の日割りはしない。次の支払日から新しい席の数の料金になる
    proration_behavior: "none",
  });
  return syncMonthly(pass.code);
}

/**
 * だれがどの席かを、先生が決める（先生用のページから）。
 * 番号は1から。表示のあとで並びが変わっていたら、まちがえないように名前も確かめる。契約の数をこえる割り当ては受けない。
 */
export async function assignSeats(
  code: string,
  list: { no: number; name: string; role: SeatRole }[],
): Promise<TeamPass> {
  const pass = await getTeamPass(code);
  if (!pass?.seatPlan)
    throw new ApplyError("このコードでは、席の種類は選べません。");
  const next: Record<string, SeatRole> = { ...(pass.seatOf ?? {}) };
  for (const x of list) {
    const userId = pass.users[x.no - 1];
    if (!userId || (pass.names?.[userId] || `${x.no}人目`) !== x.name)
      throw new ApplyError(
        "一覧が新しくなっています。ページを開き直してください。",
      );
    next[userId] = x.role;
  }
  const over = overSeats(
    pass.seatPlan,
    pass.users.map((u) => next[u] ?? "kyoka"),
  );
  if (over)
    throw new ApplyError(
      over.role === "teacher"
        ? `先生の席は${over.have}人分です（いま選んだのは${over.want}人）。`
        : `「${ROLE_NAME[over.role]}」は${over.have}人分の契約です（いま選んだのは${over.want}人）。席の数は、契約のページでふやせます。`,
    );
  const changed = pass.users.filter(
    (u) => (pass.seatOf?.[u] ?? "kyoka") !== (next[u] ?? "kyoka"),
  );
  pass.seatOf = Object.fromEntries(
    pass.users.map((u) => [u, next[u] ?? "kyoka"]),
  );
  pass.seatAuto = [];
  await saveTeamPass(pass);
  for (const u of changed)
    await applySeat(pass, u).catch((e) =>
      console.error("[juku-monthly] seat", e instanceof Error ? e.message : e),
    );
  // 下書きを先生に見せる（lib/juku/kou.ts）：コースの名簿から外れた人の下書きが残っていたら、ここで消す
  if (KOU_ON && changed.length)
    await pruneKou(pass).catch((e) =>
      console.error("[juku-monthly] kou", e instanceof Error ? e.message : e),
    );
  return pass;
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
  if (pass.seatOf) delete pass.seatOf[userId];
  if (pass.seatAuto) pass.seatAuto = pass.seatAuto.filter((u) => u !== userId);
  await saveTeamPass(pass);
  await clearSeat(code, userId);
  // 下書きを先生に見せる（lib/juku/kou.ts）：教室から外れた人の下書きは、その場で消す
  if (KOU_ON)
    await dropKouOfUser(code, userId).catch((e) =>
      console.error("[juku-monthly] kou", e instanceof Error ? e.message : e),
    );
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
  const seats = seatsOf(p);
  const mixed = SEAT_KEYS.filter((k) => seats[k] > 0).length > 1;
  const manage = ["▼ 契約の確認・席の数の変更・解約（申し込まれた方だけでお持ちください）", contractUrl(m.key)];
  switch (kind) {
    case "welcome":
      return {
        subject: `【アオハルOS】${PLAN_NAME}のお申し込みを受け付けました`,
        lines: [
          head,
          "",
          `アオハルOS ${PLAN_NAME}（塾・教室向けプラン）をお申し込みいただき、ありがとうございます。`,
          "",
          `招待コード: ${p.code}`,
          `席: ${seatsLabel(seats)}＋先生${TEACHER_SEATS}人（無料）`,
          `開始日: ${dateLabel(startAtOf(m.startDate)!)}${m.status === "trialing" ? "（この日の10時ごろから使えます）" : ""}`,
          `お支払い: ${payDayLabel(m.startDate)}に自動で${yen(monthlyPrice(seats))}（税込）`,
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
                ...(mixed
                  ? [
                      "席の種類は、このページの「席の割り当て」で、生徒さんごとに選べます。コードを入れた人は、はじめは空いている席に安い順で入ります。",
                    ]
                  : []),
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
          `${PLAN_NAME}の今月のお支払いが、カード会社で承認されませんでした。`,
          `カードを確かめて、下のページから新しいカードを登録してください。${dateLabel(p.endsAt)}までにお支払いが確認できない場合、招待コードが使えなくなります。`,
          "",
          ...manage,
        ],
      };
    case "cancel":
      return {
        subject: `【アオハルOS】${PLAN_NAME}の解約を受け付けました`,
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
          `${PLAN_NAME}は、このまま続きます。次のお支払いは${dateLabel(m.periodEnd)}、${next === null ? "" : `${yen(next)}（税込）`}です。`,
          "",
          ...manage,
        ],
      };
    case "ended":
      return {
        subject: `【アオハルOS】${PLAN_NAME}が終わりました`,
        lines: [
          head,
          "",
          `${PLAN_NAME}の契約が終わりました。ご利用いただき、ありがとうございました。`,
          "生徒さんは、教科の教材を、これからも無料で使えます（一部の機能は有料です）。",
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
      `${subject}\n${p.org ?? ""}（${p.code}）・${seatsLabel(seatsOf(p))}・開始日 ${p.monthly?.startDate}・いまの状態 ${p.monthly?.status}\n一覧：https://app.bluespring.co.jp/admin/team-pass`,
    ).catch(() => null);
}

const notifyStaff = (text: string) =>
  post("pr@bluespring.co.jp", `【社内】${PLAN_NAME}（塾向けプラン）のお知らせ`, text);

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
