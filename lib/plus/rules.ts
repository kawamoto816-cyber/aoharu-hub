import { PLUS } from "./config";

// プラスルームを「使えるか」の決まり（純粋な関数だけ。DB にも画面にも触らない）。
// 保存は lib/plus/store.ts、ほかの契約（教室の席・Pro・受験シーズンパス・直前コース）を集めるのは lib/plus/access.ts。
//
// 使える道は8つ（どれか1つでよい。重なっているときは、上から先に見る。期限のある year・code・course・trial は、いちばん長く使えるものを出す）：
//   monthly・family … 月払いの契約（Stripe）。family は、家族プランにつないだ、きょうだいのアカウントもふくむ
//   year・code      … 1回払い・コードの期限（1年パス／奨学コード・お試しコード・きょうだい用のコード）
//   team            … 教室のコードの席（どの席でも）
//   plan            … Pro・受験シーズンパス（subscriptions の行が生きている）
//   course          … 直前コースを買った人（買ったときの期限まで）
//   trial           … お試し（登録から30日。公開の前から登録していた人は 2027-03-31 まで）

export type PlusVia = "monthly" | "family" | "year" | "code" | "team" | "plan" | "course" | "trial" | null;
export type PassKind = "year" | "shogaku" | "otameshi" | "family";

export interface PlusSub {
  status: string;
  subId: string;
  customerId: string;
  plan: "monthly" | "family";
  /** いまの期間の終わり（ISO） */
  periodEnd: string | null;
  cancelAtPeriodEnd: boolean;
}

export interface PlusRecord {
  userId: string;
  createdAt: string;
  /** お試しの終わり（ISO）。null＝まだ始めていない */
  trialEnds: string | null;
  /** 1回払い・コードの期限（ISO） */
  passEnds: string | null;
  passKind: PassKind | null;
  /** 月払いの契約の写し（いつも Stripe から読み直して写す） */
  sub: PlusSub | null;
  /** 保護者の方の設定ページの鍵（申し込みのときに決まる。メールのリンクに入れる） */
  key?: string;
  /** お知らせ・報告の送り先（支払いの画面で入れたメールアドレス。保護者の方のもの） */
  mail?: string;
  /** 申し込みの控えのメールを送った */
  welcomed?: boolean;
  /** 週の報告を止めている */
  reportOff?: boolean;
  /** 送り先を、どこで受け取ったか：pay＝支払いの画面／form＝保護者の方のページでの登録（確認のメールのリンクを開いて「登録する」を押した。lib/plus/parent-mail.ts） */
  mailBy?: "pay" | "form";
  /** 送り先が決まった時刻（ISO）。form のときは、登録を確かめた時刻（同意の記録） */
  mailAt?: string;
  /** プラスルームからのお知らせ（お試しの終わりのご案内 など）を止めている */
  newsOff?: boolean;
  /** 家族プランを契約しているアカウント：きょうだい用のコード・つないだきょうだいのアカウント（申し込んだアカウントのほかに familyKids − 1 人まで） */
  familyCode?: string;
  kids?: string[];
  /** きょうだいのアカウント：家族プランを契約しているアカウント（その契約が続いているあいだ使える） */
  family?: string;
}

/** 申し込める3つ（保護者の方のページにだけ出す） */
export type PayPlan = "monthly" | "family" | "year";
export const PAY_PLANS: Record<PayPlan, { name: string; price: number; per: string; note: string }> = {
  monthly: { name: "月払い", price: PLUS.price.monthly, per: "月", note: "毎月、自動で更新します。いつでも解約できます。" },
  family: { name: "家族プラン", price: PLUS.price.family, per: "月", note: `お子さん${PLUS.familyKids}人まで。毎月、自動で更新します。いつでも解約できます。` },
  year: { name: "1年パス", price: PLUS.price.year, per: "1年", note: "1回払いです。自動では更新しません。" },
};
export const isPayPlan = (v: unknown): v is PayPlan => v === "monthly" || v === "family" || v === "year";
export const yen = (n: number) => n.toLocaleString("ja-JP");
/** 例「月500円（税込）」「5,000円（税込・1年ぶん）」 */
export const planPrice = (plan: PayPlan) => (plan === "year" ? `${yen(PAY_PLANS.year.price)}円（税込・1年ぶん）` : `月${yen(PAY_PLANS[plan].price)}円（税込）`);

/** 契約が終わっている（もう請求が無い） */
export const subEnded = (sub: PlusSub | null | undefined): boolean => !sub || ["canceled", "unpaid", "incomplete_expired"].includes(sub.status);

/** Stripe の契約（使う項目だけ）→ 契約の写し。期間の終わりが読めないときは、前の写しのものを残す */
export function subFrom(
  s: { id: string; status: string; customer?: string | { id: string } | null; current_period_end?: number | null; cancel_at_period_end?: boolean | null },
  plan: "monthly" | "family",
  before?: PlusSub | null,
): PlusSub {
  const customer = !s.customer ? "" : typeof s.customer === "string" ? s.customer : s.customer.id;
  return {
    status: s.status,
    subId: s.id,
    customerId: customer || before?.customerId || "",
    plan,
    periodEnd: s.current_period_end ? new Date(s.current_period_end * 1000).toISOString() : (before?.periodEnd ?? null),
    cancelAtPeriodEnd: s.cancel_at_period_end === true,
  };
}

/** ほかの契約から来る「使える理由」（lib/plus/access.ts が集める） */
export interface PlusContext {
  /** Pro・受験シーズンパスなど、subscriptions の行が生きている */
  planActive: boolean;
  /** 教室のコードの席がある */
  seat: boolean;
  /** 直前コースの期限（いくつか買っていたら、いちばんおそいもの。ISO） */
  courseEnds: string | null;
  /** きょうだいのアカウント：つないである家族プランの契約（alive＝続いている。endsAt＝いまの期間の終わり）。つないでいなければ無し */
  family?: { alive: boolean; endsAt: string | null } | null;
}

export interface PlusAccess {
  ok: boolean;
  via: PlusVia;
  /** いつまで使えるか（ISO）。月払い・教室の席・ほかのプランは、決まった終わりがないので null のことがある */
  endsAt: string | null;
  /** お試しを、まだ始めていない（始められる） */
  canStartTrial: boolean;
  /** 使えなくなったあと、記録をとっておく期限（ISO）。使えているあいだ・一度も使っていない人は null */
  keepUntil: string | null;
}

const DAY = 24 * 60 * 60 * 1000;
const ms = (iso: string | null | undefined): number => (iso ? Date.parse(iso) : NaN);
const future = (iso: string | null | undefined, now: number): boolean => {
  const t = ms(iso);
  return Number.isFinite(t) && t > now;
};

/** その契約の家族プランに、このきょうだいが入っているか（家族プランが続いていて、つないだ一覧に入っている） */
export function familyCovers(owner: PlusRecord | null, kidId: string): boolean {
  return !!owner && subAlive(owner.sub) && owner.sub!.plan === "family" && (owner.kids ?? []).includes(kidId);
}

/** 月払いの契約が生きているか。支払いに失敗した直後（past_due）は、Stripe が取り直すあいだ使える */
export function subAlive(sub: PlusSub | null): boolean {
  return !!sub && (sub.status === "active" || sub.status === "trialing" || sub.status === "past_due");
}

/** お試しの終わり。公開の前から登録していた人は existingTrialEnds まで（それをすぎていたら、ふつうの30日） */
export function trialEndsFor(accountCreatedAtMs: number, now: number): string {
  const standard = now + PLUS.trialDays * DAY;
  const launch = Date.parse(`${PLUS.launchDay}T00:00:00+09:00`);
  const existing = Date.parse(PLUS.existingTrialEnds);
  const end = Number.isFinite(accountCreatedAtMs) && accountCreatedAtMs < launch ? Math.max(existing, standard) : standard;
  return new Date(end).toISOString();
}

export function accessOf(rec: PlusRecord | null, ctx: PlusContext, now: number): PlusAccess {
  const canStartTrial = !rec || !rec.trialEnds;
  const yes = (via: PlusVia, endsAt: string | null): PlusAccess => ({ ok: true, via, endsAt, canStartTrial, keepUntil: null });
  if (rec && subAlive(rec.sub)) return yes(rec.sub!.plan, rec.sub!.periodEnd);
  if (ctx.family?.alive) return yes("family", ctx.family.endsAt);
  if (ctx.seat) return yes("team", null);
  if (ctx.planActive) return yes("plan", null);
  // 期限のある道（1年パス・コード／直前コース／お試し）が重なっているときは、いちばん長く使えるものを出す
  // （お試しが3月まである人が、1日ぶんのコードを入れても、画面の「いつまで」が短くならないように）
  const timed: [PlusVia, string][] = [];
  if (rec && future(rec.passEnds, now)) timed.push([rec.passKind === "year" ? "year" : "code", rec.passEnds!]);
  if (future(ctx.courseEnds, now)) timed.push(["course", ctx.courseEnds!]);
  if (rec && future(rec.trialEnds, now)) timed.push(["trial", rec.trialEnds!]);
  if (timed.length) {
    const best = timed.reduce((a, b) => (ms(b[1]) > ms(a[1]) ? b : a));
    return yes(best[0], best[1]);
  }
  // 使えない。前に使っていた人は、さいごの期限から keepDays 日、記録をとっておく
  const ends = [rec?.trialEnds, rec?.passEnds, rec?.sub?.periodEnd, ctx.courseEnds, ctx.family?.endsAt].map(ms).filter((t) => Number.isFinite(t) && t <= now);
  const last = ends.length ? Math.max(...ends) : NaN;
  return { ok: false, via: null, endsAt: null, canStartTrial, keepUntil: Number.isFinite(last) ? new Date(last + PLUS.keepDays * DAY).toISOString() : null };
}

/** 期限をのばす（コード・1年パス）。いまの期限がまだ先なら、その終わりから足す */
export function extendPass(rec: PlusRecord, kind: PassKind, days: number, now: number): PlusRecord {
  const base = future(rec.passEnds, now) ? ms(rec.passEnds) : now;
  return { ...rec, passEnds: new Date(base + days * DAY).toISOString(), passKind: kind };
}

/** 画面に出す「いつまで」（例「1月30日まで」）。日本時間 */
export function untilLabel(iso: string | null): string {
  const t = ms(iso);
  if (!Number.isFinite(t)) return "";
  const d = new Date(t + 9 * 60 * 60 * 1000);
  return `${d.getUTCFullYear()}年${d.getUTCMonth() + 1}月${d.getUTCDate()}日まで`;
}

/** 画面に出す「どの道で使えているか」 */
export function viaLabel(via: PlusVia): string {
  switch (via) {
    case "monthly":
      return "月払い";
    case "family":
      return "家族プラン";
    case "year":
      return "1年パス";
    case "code":
      return "コード";
    case "team":
      return "教室のコード";
    case "plan":
      return "ご利用中のプランにふくまれています";
    case "course":
      return "直前コースにふくまれています";
    case "trial":
      return "お試し";
    default:
      return "";
  }
}
