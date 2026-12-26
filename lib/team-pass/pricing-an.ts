import { EARLY_PER_STUDENT, MONTHLY_PER_STUDENT, MONTHLY_PER_STUDENT_OVER10 } from "./pricing";

// 塾向けの料金を「総合型選抜」と「教科学習」に分けたときの案（2026-12-26）。まだ決まっていない・使っていない。
// じゅんさんが決めるための試算だけに使う（/admin/juku-ryokin）。本番の料金（pricing.ts）・申し込み（monthly.ts）・
// 利用権（lib/aoharu-entitlements）は、このファイルを読まない。決まったら、ここから pricing.ts へ移す。
//
// 考え方：
//  - 教科の中身（5教科の単元・模試・過去問）は、いまも登録なしで全部開いている。塾が教科でお金を払う理由は
//    「先生用のページ（記録・保護者への報告文）」と「教科のAIの回数」。
//  - 総合型選抜で要るのは、添削・面接・志望理由書などのAIを回数の制限なく使えること。これは、いまの 1人 月980円の中身そのもの。
//  - だから「総合型選抜だけ」を切り出しても安くする理由がない。分けるのは「教科だけの席」を足す形にする。

export type SeatKey = "full" | "kyoka";

export const SEAT_AN: Record<SeatKey, { name: string; short: string; who: string }> = {
  full: { name: "総合型選抜プラン（教科学習つき）", short: "総合型選抜プラン", who: "総合型選抜・学校推薦型選抜で受ける高校生" },
  kyoka: { name: "教科プラン", short: "教科プラン", who: "教科の学習だけに使う小学生・中学生・高校生" },
};

/** 教科プランの 1人・1か月（税込）の候補 */
export const KYOKA_CHOICES = [380, 480, 580] as const;
/** 教科プランの 1人・1か月（税込）の案 */
export const KYOKA_PER_STUDENT_AN = 480;
/** 教科プランで、11人目から引く額（総合型選抜プランは 980 → 780 円） */
export const KYOKA_OVER10_OFF = 100;
/** 教科プランの早期スタート割で引く額（総合型選抜プランは 980 → 780 円） */
export const KYOKA_EARLY_OFF = 100;

/** 総合型選抜プラン（いまの料金と同じ）。0人なら 0円 */
export const fullMonthly = (n: number) =>
  n <= 0 ? 0 : Math.min(n, 10) * MONTHLY_PER_STUDENT + Math.max(0, n - 10) * MONTHLY_PER_STUDENT_OVER10;

/** 教科プラン。11人目からは KYOKA_OVER10_OFF 円引き。0人なら 0円 */
export const kyokaMonthly = (n: number, per: number = KYOKA_PER_STUDENT_AN) =>
  n <= 0 ? 0 : Math.min(n, 10) * per + Math.max(0, n - 10) * (per - KYOKA_OVER10_OFF);

/** 分けた料金の月額（席の種類ごとに「11人目から」を数える） */
export const splitMonthly = (full: number, kyoka: number, per: number = KYOKA_PER_STUDENT_AN) => fullMonthly(full) + kyokaMonthly(kyoka, per);

/** 分けた料金の、早期スタート割の月額（最初の3回） */
export const splitEarlyMonthly = (full: number, kyoka: number, per: number = KYOKA_PER_STUDENT_AN) =>
  Math.max(0, full) * EARLY_PER_STUDENT + Math.max(0, kyoka) * (per - KYOKA_EARLY_OFF);

export interface AnCase {
  name: string;
  note: string;
  full: number;
  kyoka: number;
}

/** 試算の例。人数は、打ち合わせで聞いた数と、よくある大きさから置いた目安 */
export const AN_CASES: AnCase[] = [
  { name: "先生1人の教室", note: "総合型選抜1人・教科4人", full: 1, kyoka: 4 },
  { name: "お試し中の塾（12/25 の打ち合わせの人数）", note: "総合型選抜2人・小中学生6人", full: 2, kyoka: 6 },
  { name: "生徒40人の塾", note: "総合型選抜8人・教科32人", full: 8, kyoka: 32 },
];

export interface AnRow {
  /** いまの料金で、総合型選抜の生徒だけを入れた場合 */
  onlyFull: number;
  /** いまの料金で、全員を入れた場合 */
  allNow: number;
  /** 分けた料金 */
  split: number;
}

export const anRow = (full: number, kyoka: number, per: number = KYOKA_PER_STUDENT_AN): AnRow => ({
  onlyFull: fullMonthly(full),
  allNow: fullMonthly(full + kyoka),
  split: splitMonthly(full, kyoka, per),
});
