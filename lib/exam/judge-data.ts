import type { UnivKamoku } from "./univ/types";

// 大学別模試の判定（A〜E）のしきい値。
//
// 【大事な前提】
// このしきい値は「得点率の目安」であって、大学が公表した合格最低点にもとづくものではありません。
// 大学が科類・学部ごとの合格者最低点・平均点を公表していて、その原文を確認できたものだけ、
// minPoints（合格者最低点）と avgPoints（合格者平均点）を入れます。確認できていないものは入れません。
// 数字は、確認した公表資料の URL を source に書いてから入れること。推定値・他サイトの数値は入れない。
//
// 2026/12 現在、東京大学の科類別の合格者最低点・平均点は、次の公式ページでは見つかっていません。
//   https://www.u-tokyo.ac.jp/ja/admissions/undergraduate/e01_04.html （これまでの試験問題及び解答等の公表）
//   https://www.u-tokyo.ac.jp/ja/admissions/adm-data/e01_02.html （入学者選抜方法等の概要（学部））
// そのため東大も既定の得点率の目安を使っています。

/** 判定の区切り（その得点率以上なら、その判定）。E は下限なし */
export interface JudgeRatios {
  a: number;
  b: number;
  c: number;
  d: number;
}

export interface JudgeRow {
  univ: string;
  /** 省略＝その大学の全科目に使う */
  kamoku?: UnivKamoku;
  ratios: JudgeRatios;
  /** 合格者最低点・平均点を入れたときの出典 URL。入れていないあいだは空 */
  source?: string;
  /** 大学が公表した合格者最低点（素点）。確認できたときだけ入れる */
  minPoints?: number;
  /** 大学が公表した合格者平均点（素点）。確認できたときだけ入れる */
  avgPoints?: number;
  /** 画面に足したい一言 */
  note?: string;
}

/** どの大学にも使う既定の目安（2次試験は満点が取りにくいので、得点率は低めに置いてある） */
export const DEFAULT_RATIOS: JudgeRatios = { a: 0.7, b: 0.6, c: 0.5, d: 0.4 };

/**
 * 大学ごとの上書き。いまはどの大学も、公表された合格最低点を確認できていないので既定のまま。
 * 確認できた大学から、source と minPoints を足して ratios を置きかえていく。
 */
export const JUDGE_ROWS: JudgeRow[] = [
  {
    univ: "東京大学",
    ratios: { a: 0.65, b: 0.55, c: 0.45, d: 0.35 },
    note: "東大の2次試験は満点が取りにくいので、ほかより低めの得点率を目安にしています。",
  },
  {
    univ: "京都大学",
    ratios: { a: 0.65, b: 0.55, c: 0.45, d: 0.35 },
    note: "京大の2次試験は満点が取りにくいので、ほかより低めの得点率を目安にしています。",
  },
];

export function judgeRow(univ: string, kamoku?: UnivKamoku): JudgeRow | undefined {
  return JUDGE_ROWS.find((r) => r.univ === univ && r.kamoku === kamoku) ?? JUDGE_ROWS.find((r) => r.univ === univ && !r.kamoku);
}
