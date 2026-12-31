import { PLUS } from "./config";

// プラスルームを「使えるか」の決まり（純粋な関数だけ。DB にも画面にも触らない）。
// 保存は lib/plus/store.ts、ほかの契約（教室の席・Pro・受験シーズンパス・直前コース）を集めるのは lib/plus/access.ts。
//
// 使える道は8つ（どれか1つでよい）：
//   monthly・family … 月払いの契約（Stripe）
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
}

/** ほかの契約から来る「使える理由」（lib/plus/access.ts が集める） */
export interface PlusContext {
  /** Pro・受験シーズンパスなど、subscriptions の行が生きている */
  planActive: boolean;
  /** 教室のコードの席がある */
  seat: boolean;
  /** 直前コースの期限（いくつか買っていたら、いちばんおそいもの。ISO） */
  courseEnds: string | null;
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
  if (rec && future(rec.passEnds, now)) return yes(rec.passKind === "year" ? "year" : "code", rec.passEnds);
  if (ctx.seat) return yes("team", null);
  if (ctx.planActive) return yes("plan", null);
  if (future(ctx.courseEnds, now)) return yes("course", ctx.courseEnds);
  if (rec && future(rec.trialEnds, now)) return yes("trial", rec.trialEnds);
  // 使えない。前に使っていた人は、さいごの期限から keepDays 日、記録をとっておく
  const ends = [rec?.trialEnds, rec?.passEnds, rec?.sub?.periodEnd, ctx.courseEnds].map(ms).filter((t) => Number.isFinite(t) && t <= now);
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
