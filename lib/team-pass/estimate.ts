import { EARLY_PAYMENTS, MIN_STUDENTS } from "./pricing";
import { amountOf, isEarlyStart, MAX_AHEAD_DAYS, MAX_STUDENTS, startAtOf } from "./schedule";

// 塾向けのお見積もり（/juku/mitsumori）の計算だけ。Stripe も DB もさわらない。画面とサーバーの両方で使う。
// 金額は lib/team-pass/pricing.ts・schedule.ts の関数をそのまま使う（ここに数字を書かない）。

const DAY = 86400000;
/** 見積もりで選べる開始日は、きょうから何日先までか（申し込みは MAX_AHEAD_DAYS 日先まで） */
export const ESTIMATE_AHEAD_DAYS = 400;

export interface EstimateRow {
  /** 何回目のお支払いか（1から） */
  no: number;
  /** お支払い日 YYYY-MM-DD */
  date: string;
  amount: number;
  early: boolean;
}

export interface Estimate {
  students: number;
  startDate: string;
  /** 早期スタート割の対象か */
  early: boolean;
  /** 定価の月額（税込） */
  regular: number;
  /** 早期スタート割の月額（対象でなければ定価と同じ） */
  first: number;
  /** はじめの12回のお支払い */
  rows: EstimateRow[];
  /** はじめの12回の合計 */
  year: number;
}

/** 開始日から k か月後のお支払い日。その日がない月は月末日 */
export function payDateOf(startDate: string, k: number): string {
  const [y, m, d] = startDate.split("-").map(Number);
  const first = new Date(Date.UTC(y, m - 1 + k, 1));
  const last = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  const day = Math.min(d, last);
  return `${first.getUTCFullYear()}-${String(first.getUTCMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export const cleanStudents = (v: unknown): number | null => {
  const n = Math.floor(Number(v));
  return Number.isFinite(n) && n >= MIN_STUDENTS && n <= MAX_STUDENTS ? n : null;
};

/** 見積もりに使える開始日か（きょう以降・ESTIMATE_AHEAD_DAYS 日先まで） */
export function okEstimateDate(date: string, today: string): boolean {
  const at = startAtOf(date);
  const t = startAtOf(today);
  return at !== null && t !== null && at >= t && at <= t + ESTIMATE_AHEAD_DAYS * DAY;
}

/** この開始日で、きょう申し込めるか（申し込みは MAX_AHEAD_DAYS 日先まで） */
export function canApplyNow(date: string, today: string): boolean {
  const at = startAtOf(date);
  const t = startAtOf(today);
  return at !== null && t !== null && at >= t && at <= t + MAX_AHEAD_DAYS * DAY;
}

/** この開始日の申し込みを受け付けはじめる日 */
export function applyFromOf(date: string): string {
  const at = startAtOf(date) ?? 0;
  return new Date(at - MAX_AHEAD_DAYS * DAY + 9 * 3600000).toISOString().slice(0, 10);
}

export function estimateOf(students: number, startDate: string): Estimate {
  const early = isEarlyStart(startDate);
  const rows: EstimateRow[] = [];
  for (let i = 0; i < 12; i++) {
    const no = i + 1;
    rows.push({ no, date: payDateOf(startDate, i), amount: amountOf(students, early, no), early: early && no <= EARLY_PAYMENTS });
  }
  return {
    students,
    startDate,
    early,
    regular: amountOf(students, false, 1),
    first: amountOf(students, early, 1),
    rows,
    year: rows.reduce((a, r) => a + r.amount, 0),
  };
}
