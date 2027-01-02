import { randomInt } from "node:crypto";
import { getStripe, grantSeasonPass, getOrCreateSubscription, SEASON_PASS } from "@bluespring/aoharu-entitlements";
import { getSupabaseAdmin } from "@/lib/aoharu-entitlements/supabase/client";
import { getSetting, setSetting } from "@/lib/social/store";
import { fullSeats, type SeatCount } from "./pricing";
import { coversCourse, coversSogo, countRoles, pickSeat, TEACHER_SEATS, type SeatRole } from "./seats";

// 塾向けシーズンプラン（2026-11-10 じゅんさんの判断）。
// 塾・教室が1回払いで買うと、招待コードが1つ発行される。生徒（と指導者1人）が自分のアカウントでコードを入れると、
// 受験シーズンパスと同じく期限（2027年3月31日）まで全機能が使える。
// 保存先は app_settings（key/value）。新しいテーブルは作らない。
//   team_pass:<CODE>            → TeamPass（JSON）
//   team_pass_session:<セッションID> → CODE（同じ支払いで2つ発行しないため）

export type TeamPlanKey = "team5" | "team10";
export const TEAM_PLANS: Record<TeamPlanKey, { seats: number; priceJpy: number; label: string }> = {
  team5: { seats: 5, priceJpy: 14800, label: "生徒5人まで" },
  team10: { seats: 10, priceJpy: 24800, label: "生徒10人まで" },
};
/** 指導者用に足す人数（lib/team-pass/seats.ts） */
export { TEACHER_SEATS };
export const TEAM_METADATA_KIND = "team_pass";

export type TeamPass = {
  code: string;
  /** trial ＝ 管理画面から出した無料お試し用（支払いなし）、monthly ＝ 月払いの本契約 (lib/team-pass/monthly.ts) */
  plan: TeamPlanKey | "trial" | "monthly";
  /** 使える人数（生徒＋指導者） */
  seats: number;
  users: string[];
  endsAt: string;
  sessionId: string;
  email: string | null;
  createdAt: string;
  /** 無料お試しの発行先（塾・学校の名前）。管理画面の一覧に出す */
  org?: string;
  /** 発行した社内アカウント */
  issuedBy?: string;
  /** 先生用ダッシュボード (/juku/dashboard?k=…) の鍵。知っている人だけが、この塾の生徒の学習状況を見られる */
  mgr?: string;
  /** コードを入れたときに本人が決めた、先生に見せる名前（userId → 名前） */
  names?: Record<string, string>;
  /** 月払いの本契約（plan が monthly のときだけ） */
  monthly?: MonthlyContract;
  /**
   * 教室版の席の種類ごとの数（先生の分は入れない）。月払いの本契約にだけある。
   * 無いコード（無料お試し・1回払いのシーズンプラン）は、全員が「両方の席」と同じ。決まりは lib/team-pass/seats.ts
   */
  seatPlan?: SeatCount;
  /** だれがどの席か（userId → 席）。seatPlan があるときだけ使う */
  seatOf?: Record<string, SeatRole>;
  /** 席を自動で決めたままの人（先生がまだ確かめていない）。先生用のページで知らせる */
  seatAuto?: string[];
};

export type MonthlyContract = {
  customerId: string;
  subscriptionId: string;
  /** 契約の生徒の人数（席の合計。先生は入れない） */
  students: number;
  /** 席の種類ごとの数（TeamPass.seatPlan と同じもの。Stripe の契約から写す） */
  seats?: SeatCount;
  /** 開始日（日本時間 YYYY-MM-DD） */
  startDate: string;
  /** 前の料金（2026-12-26 まで）の早期スタート割だったか。いまの申し込みでは使わない */
  early?: boolean;
  /** Stripe の契約に、いまの席（4種類）ではない値段が入っている（前の料金で申し込まれた契約）。社内に1回だけ知らせる */
  oddPrice?: boolean;
  /** Stripe の契約の状態（trialing＝開始日の前） */
  status: string;
  /** いまの期間の終わり＝次の支払日（開始日の前は、開始日） */
  periodEnd: string;
  /** これまでの支払いの回数（いまの期間の分まで） */
  payments: number;
  cancelAtPeriodEnd: boolean;
  /** 支払いに失敗したと、はじめて気づいた時刻 */
  pastDueAt?: string;
  /** 契約の確認・変更のページ (/juku/keiyaku?k=…) の鍵。申し込んだ人だけに渡す */
  key: string;
  /** 申し込みの控えのメールを送ったか */
  mailed?: boolean;
};

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 0/O・1/I を除く

export function newCode(): string {
  const part = () => Array.from({ length: 4 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");
  return `JUKU-${part()}-${part()}`;
}

export function newManagerKey(): string {
  return Array.from({ length: 28 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");
}

/** 先生用ダッシュボードの鍵を用意する（前に出したコードには無いので、はじめて見るときに作る） */
export async function ensureManagerKey(pass: TeamPass): Promise<string> {
  if (pass.mgr) return pass.mgr;
  pass.mgr = newManagerKey();
  await saveTeamPass(pass);
  await setSetting(`team_pass_mgr:${pass.mgr}`, pass.code);
  return pass.mgr;
}

export async function getTeamPassByManagerKey(key: string): Promise<TeamPass | null> {
  if (!/^[A-Z0-9]{20,40}$/.test(key)) return null;
  const code = await getSetting(`team_pass_mgr:${key}`);
  if (!code) return null;
  const pass = await getTeamPass(code);
  return pass && pass.mgr === key ? pass : null;
}

export const dashboardUrl = (key: string) => `https://app.bluespring.co.jp/juku/dashboard?k=${encodeURIComponent(key)}`;

export function normalizeCode(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/^JUKU/, "").replace(/^(.{4})(.{4})$/, "JUKU-$1-$2");
}

export async function getTeamPass(code: string): Promise<TeamPass | null> {
  const v = await getSetting(`team_pass:${code}`);
  if (!v) return null;
  const pass = JSON.parse(v) as TeamPass;
  // 席の数は、いまの形にそろえて読む（コースの席を足す前に保存した契約には、course が入っていない）
  if (pass.seatPlan) pass.seatPlan = fullSeats(pass.seatPlan);
  if (pass.monthly?.seats) pass.monthly.seats = fullSeats(pass.monthly.seats);
  return pass;
}

export async function saveTeamPass(p: TeamPass): Promise<void> {
  await setSetting(`team_pass:${p.code}`, JSON.stringify(p));
}

/** 支払い済みの Checkout セッションから招待コードを用意する（何度呼んでも同じコードを返す）。未払いなら null */
export async function ensureTeamPassForSession(sessionId: string): Promise<TeamPass | null> {
  const existing = await getSetting(`team_pass_session:${sessionId}`);
  if (existing) return getTeamPass(existing);
  const session = await getStripe().checkout.sessions.retrieve(sessionId);
  if (session.metadata?.kind !== TEAM_METADATA_KIND || session.payment_status !== "paid") return null;
  const plan = (session.metadata?.plan as TeamPlanKey) ?? "team5";
  const conf = TEAM_PLANS[plan] ?? TEAM_PLANS.team5;
  const pass: TeamPass = {
    code: newCode(),
    plan,
    seats: conf.seats + TEACHER_SEATS,
    users: [],
    endsAt: session.metadata?.ends_at ?? SEASON_PASS.endsAt,
    sessionId,
    email: session.customer_details?.email ?? null,
    createdAt: new Date().toISOString(),
  };
  await saveTeamPass(pass);
  await setSetting(`team_pass_session:${sessionId}`, pass.code);
  await ensureManagerKey(pass);
  await sendCodeMail(pass).catch((e) => console.error("[team-pass] mail", e instanceof Error ? e.message : e));
  return pass;
}

// ---- 無料お試し用の招待コード（法人営業のメールで「試す」と返信をくれた塾・学校へ） ----
// 支払いを通さずに、管理画面 (/admin/team-pass) から1つずつ出す。使い方は有料のコードと同じ (/juku/code)。
// 出したコードの一覧は app_settings の team_pass_trials（コードの配列）に持つ。

/** お試しで出せる生徒の人数の上限（コードが広まっても、費用がふくらまないように） */
export const TRIAL_MAX_STUDENTS = 40;
const TRIALS_KEY = "team_pass_trials";

export async function createTrialTeamPass(input: {
  org: string;
  students: number;
  /** 期限の日付 (YYYY-MM-DD)。その日の終わり（日本時間）まで使える */
  endsOn: string;
  issuedBy: string | null;
}): Promise<TeamPass> {
  const org = input.org.trim().slice(0, 80);
  if (!org) throw new Error("発行先の名前を入れてください");
  const students = Math.floor(input.students);
  if (!(students >= 1 && students <= TRIAL_MAX_STUDENTS)) throw new Error(`人数は1〜${TRIAL_MAX_STUDENTS}人で入れてください`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.endsOn)) throw new Error("期限の日付を入れてください");
  const endsAt = new Date(`${input.endsOn}T23:59:59+09:00`);
  if (Number.isNaN(endsAt.getTime()) || endsAt.getTime() < Date.now()) throw new Error("期限は今日より後の日付にしてください");
  if (endsAt.getTime() > Date.parse(SEASON_PASS.endsAt)) throw new Error(`期限は ${SEASON_PASS.endsLabel} までにしてください`);
  let code = newCode();
  while (await getTeamPass(code)) code = newCode();
  const now = new Date().toISOString();
  const pass: TeamPass = {
    code,
    plan: "trial",
    seats: students + TEACHER_SEATS,
    users: [],
    endsAt: endsAt.toISOString(),
    sessionId: `trial:${now}`,
    email: null,
    createdAt: now,
    org,
    ...(input.issuedBy ? { issuedBy: input.issuedBy } : {}),
  };
  await saveTeamPass(pass);
  await ensureManagerKey(pass);
  const list = await listTrialCodes();
  await setSetting(TRIALS_KEY, JSON.stringify([code, ...list]));
  return pass;
}

async function listTrialCodes(): Promise<string[]> {
  const v = await getSetting(TRIALS_KEY);
  if (!v) return [];
  try {
    const a = JSON.parse(v);
    return Array.isArray(a) ? a.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

/** 管理画面の一覧用：これまでに出したお試しコード（新しい順） */
export async function listTrialTeamPasses(): Promise<TeamPass[]> {
  const codes = await listTrialCodes();
  const all = await Promise.all(codes.slice(0, 100).map((c) => getTeamPass(c)));
  return all.filter((p): p is TeamPass => !!p);
}

export type RedeemResult =
  | { ok: true; endsAt: string; left: number; seat: SeatRole }
  | {
      ok: false;
      reason: "not_found" | "full" | "expired" | "already_paid" | "not_started";
    };

const cleanName = (name: string) => name.replace(/[\u0000-\u001f]/g, "").trim().slice(0, 20);

/** 先生用のページに出す名前を、先生が直す。空なら「◯人目」にもどす。一覧がずれていたら何もせず false */
export async function renameTeamUser(pass: TeamPass, no: number, from: string, to: string): Promise<boolean> {
  const userId = pass.users[no - 1];
  if (!userId || (pass.names?.[userId] || `${no}人目`) !== from) return false;
  const names = { ...(pass.names ?? {}) };
  const shown = cleanName(to);
  if (shown) names[userId] = shown;
  else delete names[userId];
  pass.names = names;
  await saveTeamPass(pass);
  return true;
}

// ---- 席（教室版）。決まりは lib/team-pass/seats.ts ----

/** 席の種類で使い分けているコードか（月払いの本契約で、開始日を過ぎている）。開始日の前は、お試しの続きとして全員「両方の席」と同じ */
export const seatsActive = (pass: TeamPass) => !!pass.seatPlan && pass.monthly?.status !== "trialing";

/** この人の席。席の種類がないコードは、全員が両方の席と同じ */
export function roleOf(pass: TeamPass, userId: string): SeatRole {
  if (!seatsActive(pass)) return "both";
  return pass.seatOf?.[userId] ?? "kyoka";
}

/**
 * この人が、コースのしくみ（コースの名簿に載る・印が先生に届く・先生のチェック）を使えるか（2027-01-02 案B）。
 * 席の種類で使い分けているコードは、コースの席の人だけ。席の種類がないコード（無料お試し・開始日の前など）は、全員。
 */
export const courseOpen = (pass: TeamPass, userId: string) => !seatsActive(pass) || coversCourse(roleOf(pass, userId));

const passKey = (code: string) => `${TEAM_METADATA_KIND}:${code}`;

/**
 * この人の利用権を、席に合わせる。
 *   両方の席・総合型選抜の席・コースの席・先生 … 期限まで全アプリ（subscriptions は plan: max）。
 *   教科の席 … subscriptions は plan: free のまま、どのコードの人かだけを書く（stripe_price_id）。
 *     教科のAIの回数は、ハブの中で席を見て決める（lib/team-pass/kyoka-plan.ts）。総合型選抜のアプリは、無料の回数。
 * 自分で契約している人（月額・シーズンパス）と、ほかのコードの人には、さわらない。
 */
export async function applySeat(pass: TeamPass, userId: string): Promise<void> {
  const key = passKey(pass.code);
  const row = await getOrCreateSubscription(userId);
  const mine = row.stripe_price_id === key;
  if (row.plan !== "free" && !mine) return;
  const active = Date.parse(pass.endsAt) > Date.now();
  if (!coversSogo(roleOf(pass, userId))) {
    if (row.plan === "free" && mine) return;
    if (row.plan === "free" && !active) return;
    const { error } = await getSupabaseAdmin()
      .from("subscriptions")
      .upsert(
        {
          user_id: userId,
          plan: "free",
          status: "active",
          stripe_subscription_id: null,
          stripe_price_id: key,
          current_period_end: null,
          cancel_at_period_end: false,
        },
        { onConflict: "user_id" },
      );
    if (error) throw new Error(`教科の席の付与に失敗: ${error.message}`);
    return;
  }
  if (row.plan === "free" && !active) return;
  await grantSeasonPass({ userId, stripePriceId: key, endsAt: pass.endsAt });
}

/** この人をコードから外したあと、利用権をもとにもどす（自分で契約している人・ほかのコードの人には、さわらない） */
export async function clearSeat(code: string, userId: string): Promise<void> {
  const key = passKey(code);
  const row = await getOrCreateSubscription(userId);
  if (row.stripe_price_id !== key) return;
  if (row.plan !== "free") {
    await grantSeasonPass({ userId, stripePriceId: key, endsAt: new Date(Date.now() - 1000).toISOString() });
    return;
  }
  const { error } = await getSupabaseAdmin().from("subscriptions").update({ stripe_price_id: null }).eq("user_id", userId);
  if (error) throw new Error(`席を外す処理に失敗: ${error.message}`);
}

/** 生徒（または指導者）がコードを入れたとき。同じ人が2回入れても1人分しか数えない */
export async function redeemTeamPass(rawCode: string, userId: string, name = ""): Promise<RedeemResult> {
  const pass = await getTeamPass(normalizeCode(rawCode));
  if (!pass) return { ok: false, reason: "not_found" };
  if (Date.parse(pass.endsAt) < Date.now()) return { ok: false, reason: pass.monthly?.status === "trialing" ? "not_started" : "expired" };
  if (!pass.users.includes(userId)) {
    if (pass.users.length >= pass.seats) return { ok: false, reason: "full" };
    const row = await getOrCreateSubscription(userId);
    // 月額の契約中の人には付けない（二重に数えない・月額の請求と混ざらないように）
    if (row.plan !== "free" && row.status === "active" && row.stripe_subscription_id) return { ok: false, reason: "already_paid" };
    if (pass.seatPlan) {
      // 空いている席に、安い順で入れる。席の種類は、あとから先生が先生用のページで直す
      const role = pickSeat(pass.seatPlan, countRoles(pass.users.map((u) => pass.seatOf?.[u] ?? "kyoka")));
      if (!role) return { ok: false, reason: "full" };
      pass.seatOf = { ...(pass.seatOf ?? {}), [userId]: role };
      pass.seatAuto = [...(pass.seatAuto ?? []).filter((u) => u !== userId), userId];
    }
    pass.users.push(userId);
    await saveTeamPass(pass);
  }
  // 先生に見せる名前（本人が決めたもの）。あとから入れ直したら上書きする
  const shown = cleanName(name);
  if (shown && pass.names?.[userId] !== shown) {
    pass.names = { ...(pass.names ?? {}), [userId]: shown };
    await saveTeamPass(pass);
  }
  // 教科の席の人：自分で買ったプラン（受験シーズンパスなど）があれば、そのまま残す（無料に下げない）。
  // そのほかの席・席の種類がないコード：いままでどおり、コードの利用権を付ける
  if (pass.seatPlan && !coversSogo(roleOf(pass, userId))) await applySeat(pass, userId);
  else await grantSeasonPass({ userId, stripePriceId: passKey(pass.code), endsAt: pass.endsAt });
  return { ok: true, endsAt: pass.endsAt, left: pass.seats - pass.users.length, seat: roleOf(pass, userId) };
}

async function sendCodeMail(p: TeamPass): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  if (!key || !p.email) return;
  const from = process.env.ONBOARDING_FROM_EMAIL ?? process.env.SALES_FROM_EMAIL ?? "アオハルOS（株式会社ブルースプリング） <pr@bluespring.co.jp>";
  const text = [
    "アオハルOS 塾向けシーズンプランをお申し込みいただき、ありがとうございます。",
    "",
    `招待コード: ${p.code}`,
    `使える人数: 生徒${p.seats - TEACHER_SEATS}人＋指導者${TEACHER_SEATS}人`,
    "使える期限: 2027年3月31日まで",
    "",
    "▼ 生徒さん・先生ご自身がコードを入れるページ（各自のアカウントで登録・ログインしてから入れてください）",
    `https://app.bluespring.co.jp/juku/code?c=${encodeURIComponent(p.code)}`,
    "",
    ...(p.mgr
      ? [
          "▼ 先生用のページ（コードを入れた生徒さんの学習状況が見られます。このURLは先生だけでお持ちください）",
          dashboardUrl(p.mgr),
          "",
        ]
      : []),
    "コードを入れた人は、期限まで志望理由書・小論文の添削、面接練習など、アオハルOSの全機能を回数の制限なく使えます。",
    "自動更新はなく、期限後の請求はありません。領収書は Stripe から別にお送りしています。",
    "",
    "ご不明な点は pr@bluespring.co.jp までご返信ください。",
    "株式会社ブルースプリング アオハルOS担当",
  ].join("\n");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [p.email], subject: "【アオハルOS】塾向けシーズンプランの招待コード", text, reply_to: "pr@bluespring.co.jp" }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
}

/** 塾向けプランの支払い画面（ログイン不要。払うのは塾・教室） */
export async function createTeamCheckoutSession(plan: TeamPlanKey, origin: string): Promise<string | null> {
  const conf = TEAM_PLANS[plan];
  const metadata = { kind: TEAM_METADATA_KIND, plan, ends_at: SEASON_PASS.endsAt };
  const session = await getStripe().checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "jpy",
          unit_amount: conf.priceJpy,
          product_data: {
            name: `アオハルOS 塾向けシーズンプラン（${conf.label}＋指導者1人・${SEASON_PASS.endsLabel}まで）`,
            description: "招待コードを入れた生徒・指導者が、期限までアオハルOSの全機能を使い放題。買い切り・自動更新なし。",
          },
        },
      },
    ],
    customer_creation: "always",
    invoice_creation: { enabled: true },
    metadata,
    payment_intent_data: { metadata },
    success_url: `${origin}/juku/thanks?checkout=success&plan=${plan}&value=${conf.priceJpy}&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/juku`,
  });
  return session.url;
}
