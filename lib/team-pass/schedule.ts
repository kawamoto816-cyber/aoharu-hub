import {
  EARLY_PAYMENTS,
  EARLY_UNTIL_DATE,
  earlyMonthlyPrice,
  monthlyPrice,
} from "./pricing";

// 塾向けの月払いの「日付」と「何回目の支払いか」の計算だけ（Stripe も DB もさわらない。画面とサーバーの両方で使う）。

const JST = 9 * 3600000;
const DAY = 86400000;
/** 引き落としの時刻（日本時間）。世界標準時でも同じ日付になる 9時より後にして、毎月の日付がずれないようにする */
export const CHARGE_HOUR = 10;
/** 開始日に選べるのは、きょうから何日先までか */
export const MAX_AHEAD_DAYS = 90;
export const MAX_STUDENTS = 100;

/** 日本時間の日付 YYYY-MM-DD */
export const jstDate = (ms: number) =>
  new Date(ms + JST).toISOString().slice(0, 10);

/** その日の引き落とし時刻（UTC のミリ秒）。日付としておかしければ null */
export function startAtOf(date: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const ms = Date.parse(
    `${date}T${String(CHARGE_HOUR).padStart(2, "0")}:00:00+09:00`,
  );
  return Number.isNaN(ms) || jstDate(ms) !== date ? null : ms;
}

/** すぐに支払って始めるか（きょうを選び、もう引き落としの時刻を過ぎている） */
export const isImmediate = (date: string, now: number) =>
  date === jstDate(now) && now >= (startAtOf(date) ?? 0);

export function checkStart(date: string, now: number): boolean {
  if (startAtOf(date) === null) return false;
  return date >= jstDate(now) && date <= jstDate(now + MAX_AHEAD_DAYS * DAY);
}

export const isEarlyStart = (date: string) => date <= EARLY_UNTIL_DATE;

/** 毎月の支払日の言い方（29〜31日は、その日がない月がある） */
export function payDayLabel(date: string): string {
  const d = Number(date.slice(8, 10));
  return d >= 29 ? `毎月${d}日（ない月は月末日）` : `毎月${d}日`;
}

/** いまの請求期間が、何回目の支払いにあたるか（anchor＝開始の時刻、periodStart＝いまの期間のはじまり。どちらもミリ秒） */
export function paymentNo(anchor: number, periodStart: number): number {
  const a = new Date(anchor);
  const p = new Date(periodStart);
  const months =
    (p.getUTCFullYear() - a.getUTCFullYear()) * 12 +
    (p.getUTCMonth() - a.getUTCMonth());
  return Math.max(1, months + 1);
}

/** n回目の支払いの額（税込） */
export const amountOf = (students: number, early: boolean, n: number) =>
  early && n <= EARLY_PAYMENTS
    ? earlyMonthlyPrice(students)
    : monthlyPrice(students);

export const dateLabel = (iso: string | number) =>
  new Date(iso).toLocaleDateString("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
