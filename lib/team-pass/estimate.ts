import { cleanSeats, monthlyPrice, seatTotal, type SeatCount } from "./pricing";
import { MAX_AHEAD_DAYS, startAtOf } from "./schedule";

// 教室版のお見積もり（/juku/mitsumori）の計算だけ。Stripe も DB もさわらない。画面とサーバーの両方で使う。
// 金額は lib/team-pass/pricing.ts の関数をそのまま使う（ここに数字を書かない）。

const DAY = 86400000;
/** 見積もりで選べる開始日は、きょうから何日先までか（申し込みは MAX_AHEAD_DAYS 日先まで） */
export const ESTIMATE_AHEAD_DAYS = 400;

export interface EstimateRow {
  /** 何回目のお支払いか（1から） */
  no: number;
  /** お支払い日 YYYY-MM-DD */
  date: string;
  amount: number;
}

export interface Estimate {
  seats: SeatCount;
  /** 生徒の人数（席の合計） */
  students: number;
  startDate: string;
  /** 月額（税込） */
  monthly: number;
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

/**
 * URL の ?kyoka=&sogo=&both=&course= から席の数を読む。おかしければ null。
 * 前のリンク（?n=<人数>）は、全員を「両方の席」として読む（前の料金は、いまの両方の席と同じ中身・同じ値段）。
 */
export function seatsFromQuery(q: { kyoka?: string; sogo?: string; both?: string; course?: string; n?: string }): SeatCount | null {
  if (q.kyoka === undefined && q.sogo === undefined && q.both === undefined && q.course === undefined)
    return q.n === undefined ? null : cleanSeats({ both: q.n });
  return cleanSeats({ kyoka: q.kyoka, sogo: q.sogo, both: q.both, course: q.course });
}

/** コースの席が0のときは、前からの形（kyoka・sogo・both だけ）のまま出す */
export const seatsQuery = (c: SeatCount) => `kyoka=${c.kyoka}&sogo=${c.sogo}&both=${c.both}${c.course ? `&course=${c.course}` : ""}`;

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

export function estimateOf(seats: SeatCount, startDate: string): Estimate {
  const monthly = monthlyPrice(seats);
  const rows: EstimateRow[] = [];
  for (let i = 0; i < 12; i++) rows.push({ no: i + 1, date: payDateOf(startDate, i), amount: monthly });
  return { seats, students: seatTotal(seats), startDate, monthly, rows, year: monthly * 12 };
}
