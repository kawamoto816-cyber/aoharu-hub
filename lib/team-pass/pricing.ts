// 塾・教室向けの本契約の料金（2026-12-24 じゅんさんの判断。月払いに統一）。
//  - 開始日は塾が自由に選ぶ。お支払いは開始日と、その後の毎月同じ日（その日がない月は月末日）。
//  - 無料なのは「30日間のお試し」だけ。初月無料は付けない。
//  - 早期スタート割：2027年3月31日までに本契約を始めた塾は、最初の12回のお支払いが 1人 780円。
// 1回払いのシーズンプラン（team5・team10）の新しい申し込みは終わり。買った塾のコードは期限まで使える。

/** 生徒1人・1か月（税込）。先生は無料 */
export const MONTHLY_PER_STUDENT = 980;
/** 定価で、11人目からの1人・1か月（税込） */
export const MONTHLY_PER_STUDENT_OVER10 = 780;
export const MIN_STUDENTS = 5;
/** 早期スタート割の1人・1か月（税込）。人数に関係なく同じ */
export const EARLY_PER_STUDENT = 780;
/** 早期スタート割になるお支払いの回数 */
export const EARLY_PAYMENTS = 12;

export const EARLY_NAME = "早期スタート割";
export const EARLY_UNTIL = "2027年3月31日";
export const EARLY_UNTIL_DATE = "2027-03-31";

export function monthlyPrice(students: number): number {
  const n = Math.max(MIN_STUDENTS, students);
  return (
    Math.min(n, 10) * MONTHLY_PER_STUDENT +
    Math.max(0, n - 10) * MONTHLY_PER_STUDENT_OVER10
  );
}
export const earlyMonthlyPrice = (students: number) =>
  Math.max(MIN_STUDENTS, students) * EARLY_PER_STUDENT;

export const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

/** 申し込みの画面を閉じているあいだの、メールでの申し込み */
export const APPLY_MAILTO =
  "mailto:pr@bluespring.co.jp?subject=%E3%82%A2%E3%82%AA%E3%83%8F%E3%83%ABOS%20%E6%9C%AC%E5%A5%91%E7%B4%84%E3%81%AE%E7%94%B3%E3%81%97%E8%BE%BC%E3%81%BF&body=%E5%A1%BE%E3%83%BB%E6%95%99%E5%AE%A4%E3%81%AE%E5%90%8D%E5%89%8D%EF%BC%9A%0A%E3%81%8A%E5%90%8D%E5%89%8D%EF%BC%9A%0A%E7%94%9F%E5%BE%92%E3%81%AE%E4%BA%BA%E6%95%B0%EF%BC%885%E4%BA%BA%E3%81%8B%E3%82%89%EF%BC%89%EF%BC%9A%0A%E5%A7%8B%E3%82%81%E3%81%9F%E3%81%84%E6%97%A5%EF%BC%9A%0A";
