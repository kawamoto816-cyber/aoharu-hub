// 塾・教室向け「教室版」の料金（2026-12-27 じゅんさんの判断。月払い）。
//  - はじめは席3種類で、生徒1人・1か月（税込）：教科の席 480円／総合型選抜の席 880円／両方の席 980円。先生は無料。（2027-01-02 に、4つめの「コースの席」を足した。下）
//    両方の席は、別々に入れるより 380円安い（前の「1人 月980円・全部入り」と同じ値段のまま）。
//  - 人数による割引（11人目から 780円）と、早期スタート割（3月31日までの開始で最初の3回 780円）は、やめた。
//    理由：教科の席で入口の値段が下がったこと、値段の数を少なくして説明を1つにすること。
//  - 売るのは教科の教材ではなく、先生のしくみ（名簿・一覧・報告）と、コースとして使えること、導入の相談。
//    教科の教材は、だれでも同じものを無料で使える。席のちがいは lib/team-pass/seats.ts と docs/juku-dashboard.md。
//  - 開始日は塾が自由に選ぶ。お支払いは開始日と、その後の毎月同じ日（その日がない月は月末日）。
//  - 無料なのは「30日間のお試し」だけ（お試し中は、全員が「コースの席」と同じ中身＝両方の席＋コースのしくみ）。
//  - 1人から申し込める（2026-12-26）。
//  - 2027-01-02 じゅんさんの OK（案B）：4つめの席「コースの席」を足した。生徒1人・1か月 1,980円（税込）。
//    両方の席の中身に、コースのしくみ（総合型選抜・推薦対策コースの全35回・先生カード・コースの名簿・出願日からの逆算・先生のチェック）を足した全部入り。
//    いまの3つの席の値段と中身は、変えていない（出してある値段を守る）。コースのしくみを使えるのは、コースの席と、席の種類がないコード（無料お試しなど）。
// 出している所は docs/juku-dashboard.md の「教室版の料金（席は4種類）」に書いた。変えるときは全部いっしょに直す。
// 1回払いのシーズンプラン（team5・team10）の新しい申し込みは終わり。買った塾のコードは期限まで使える。

export type SeatKey = "kyoka" | "sogo" | "both" | "course";
/** 画面にならべる順（安い順） */
export const SEAT_KEYS = ["kyoka", "sogo", "both", "course"] as const;
export type SeatCount = Record<SeatKey, number>;

export const PLAN_NAME = "教室版";

export const SEATS: Record<
  SeatKey,
  {
    name: string;
    /** 生徒1人・1か月（税込） */
    price: number;
    who: string;
    /** 先生用のページに出る記録 */
    sees: string;
    /** 生徒が使えるもの */
    uses: string;
  }
> = {
  kyoka: {
    name: "教科の席",
    price: 480,
    who: "教科の学習に使う小学生・中学生・高校生",
    sees: "教科の記録（単元ごとの解いた数・正解の割合・単元模試・模試の得点）",
    uses: "教科のAI（オシエル・なぜなぜ先生・ツッコミAI・声で説明）の回数がふえます",
  },
  sogo: {
    name: "総合型選抜の席",
    price: 880,
    who: "総合型選抜・学校推薦型選抜で受ける高校生",
    sees: "総合型選抜の記録（添削・面接練習・AIを使った日と回数）",
    uses: "志望理由書・小論文の添削、面接練習などのAIを、回数の制限なく使えます",
  },
  both: {
    name: "両方の席",
    price: 980,
    who: "教科の学習も、総合型選抜の準備もする生徒",
    sees: "教科の記録と、総合型選抜の記録の両方",
    uses: "教科の席と、総合型選抜の席の、両方の中身を使えます",
  },
  course: {
    name: "コースの席",
    price: 1980,
    who: "コース（総合型選抜・推薦対策／公立高校対策／共通テスト対策）を、先生のしくみごと使う、受験の学年の生徒さん",
    sees: "両方の席の記録と、コースの名簿（回ごとの進み具合・目安の日・先生のチェック）",
    uses: "両方の席の中身に加えて、総合型選抜・推薦対策コース（全35回）・公立高校対策コース（全24回）・共通テスト対策コース（全23回）を、先生カード・入試の日からの逆算つきで使えます",
  },
};

/** 両方の席が、別々に入れるより安くなる額 */
export const BOTH_SAVING = SEATS.kyoka.price + SEATS.sogo.price - SEATS.both.price;

/** 申し込める生徒の人数（席の合計）の下限と上限 */
export const MIN_STUDENTS = 1;
export const MAX_STUDENTS = 100;

export const emptySeats = (): SeatCount => ({ kyoka: 0, sogo: 0, both: 0, course: 0 });
/**
 * 保存してあった席の数を、いまの形にそろえる（無い席は0人）。
 * コースの席を足す前（2027-01-02 より前）に保存した契約・申し込みの控えには、course が入っていない。
 */
export function fullSeats(c: Partial<SeatCount>): SeatCount {
  const out = emptySeats();
  for (const k of SEAT_KEYS) {
    const n = Number(c[k]);
    if (Number.isInteger(n) && n > 0) out[k] = n;
  }
  return out;
}
export const seatTotal = (c: SeatCount) => SEAT_KEYS.reduce((a, k) => a + c[k], 0);

/** 月額（税込）。先生は無料 */
export const monthlyPrice = (c: SeatCount) =>
  SEAT_KEYS.reduce((a, k) => a + Math.max(0, c[k]) * SEATS[k].price, 0);

export const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

/** 例：「教科の席 6人・両方の席 2人」。0人の席は書かない */
export const seatsLabel = (c: SeatCount) =>
  SEAT_KEYS.filter((k) => c[k] > 0)
    .map((k) => `${SEATS[k].name} ${c[k]}人`)
    .join("・");

/** 画面や URL から来た席の数を、決めた形にする。おかしければ null（合計は MIN_STUDENTS〜MAX_STUDENTS） */
export function cleanSeats(v: unknown): SeatCount | null {
  if (!v || typeof v !== "object") return null;
  const out = emptySeats();
  for (const k of SEAT_KEYS) {
    const raw = (v as Record<string, unknown>)[k];
    if (raw === undefined || raw === null || raw === "") continue;
    const n = Number(raw);
    if (!Number.isInteger(n) || n < 0 || n > MAX_STUDENTS) return null;
    out[k] = n;
  }
  const total = seatTotal(out);
  return total >= MIN_STUDENTS && total <= MAX_STUDENTS ? out : null;
}

/** 申し込みの画面を閉じているあいだの、メールでの申し込み */
export const APPLY_MAILTO = `mailto:pr@bluespring.co.jp?subject=${encodeURIComponent("アオハルOS 教室版の申し込み")}&body=${encodeURIComponent("塾・教室の名前：\nお名前：\n教科の席の人数：\n総合型選抜の席の人数：\n両方の席の人数：\nコースの席の人数：\n始めたい日：\n")}`;
