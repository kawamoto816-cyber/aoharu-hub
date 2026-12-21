import type { UnivKamoku } from "./univ/types";

// 大学別模試の判定（A〜E）のしきい値。
//
// 【大事な前提】
// このしきい値は「得点率の目安」であって、大学が公表した合格最低点にもとづくものではありません。
// 大学が科類・学部ごとの合格者最低点・平均点を公表していて、その原文を確認できたものだけ、
// minPoints（合格者最低点）と avgPoints（合格者平均点）を入れます。確認できていないものは入れません。
// 数字は、確認した公表資料の URL を source に書いてから入れること。推定値・他サイトの数値は入れない。
//
// 2026/12/21 追記：東京大学の科類別の合格者最高点・最低点・平均点は見つかりました。
// 「令和9(2027)年度 東京大学入学者募集要項（前期日程）」の別紙４（PDFの46ページ目／冊子の42ページ）
//   https://www.u-tokyo.ac.jp/content/400303085.pdf
// に「過去３年間の合格者最高点・最低点・平均点（一般選抜）」として載っています（下の TODAI_R8_SCORES）。
// ただしこの数字は【550点満点の総合点】（大学入学共通テスト110点＋第2次学力試験440点）です。
// アオハルの大学別模試は科目ごと（国語だけ・数学だけ…）の点数なので、この最低点をそのまま
// しきい値にはできません。そこで minPoints には入れず、画面に出す参考値としてだけ持ちます。
// 得点率に直すと、令和8年度の合格者最低点は 55.2〜62.9%、合格者平均点は 59.4〜68.7% でした。
// 東大の目安（A 65%・B 55%）は、この幅とおおむね重なっています。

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
  /** 大学が公表した数字を参考として画面に出すときの一文（しきい値には使わない） */
  reference?: string;
}

/**
 * 東京大学が公表した令和8(2026)年度の科類別の成績（一般選抜・前期日程）。
 * 出典：令和9(2027)年度 東京大学入学者募集要項（前期日程）別紙４
 *   https://www.u-tokyo.ac.jp/content/400303085.pdf
 * 「第2次学力試験合格者」の満点は 550点（共通テスト110点＋第2次440点）の総合点。
 * 「第1段階選抜合格者」の満点は 1,000点（共通テストの素点）。
 * 2026/12/21 に PDF の原文を確認して書き写しました。
 */
export interface TodaiScoreRow {
  karui: string;
  /** 第1段階選抜合格者（共通テスト1,000点満点） */
  dai1: { max: number; min: number; avg: number };
  /** 第2次学力試験合格者（総合550点満点） */
  sogo: { max: number; min: number; avg: number };
}

export const TODAI_R8_SOURCE = "https://www.u-tokyo.ac.jp/content/400303085.pdf";

export const TODAI_R8_SCORES: TodaiScoreRow[] = [
  { karui: "文科一類", dai1: { max: 983, min: 720, avg: 831.15 }, sogo: { max: 430.13, min: 325.01, avg: 352.7684 } },
  { karui: "文科二類", dai1: { max: 969, min: 744, avg: 845.56 }, sogo: { max: 420.85, min: 330.47, avg: 353.9396 } },
  { karui: "文科三類", dai1: { max: 962, min: 781, avg: 843.06 }, sogo: { max: 434.96, min: 316.32, avg: 339.1589 } },
  { karui: "理科一類", dai1: { max: 968, min: 775, avg: 867.63 }, sogo: { max: 443.28, min: 303.39, avg: 332.1105 } },
  { karui: "理科二類", dai1: { max: 959, min: 767, avg: 851.34 }, sogo: { max: 396.85, min: 305.0, avg: 326.4965 } },
  { karui: "理科三類", dai1: { max: 972, min: 716, avg: 864.83 }, sogo: { max: 453.6, min: 346.09, avg: 377.7881 } },
];

/** どの大学にも使う既定の目安（2次試験は満点が取りにくいので、得点率は低めに置いてある） */
export const DEFAULT_RATIOS: JudgeRatios = { a: 0.7, b: 0.6, c: 0.5, d: 0.4 };

/**
 * 大学ごとの上書き。いまはどの大学も、科目ごとの合格最低点は公表されていないので得点率の目安のまま。
 * 確認できた大学から、source と minPoints を足して ratios を置きかえていく。
 */
export const JUDGE_ROWS: JudgeRow[] = [
  {
    univ: "東京大学",
    ratios: { a: 0.65, b: 0.55, c: 0.45, d: 0.35 },
    source: TODAI_R8_SOURCE,
    note: "東大の2次試験は満点が取りにくいので、ほかより低めの得点率を目安にしています。",
    reference:
      "参考：東京大学が公表した令和8(2026)年度の合格者最低点は、550点満点（共通テスト110点＋2次440点）の総合点で303〜346点（得点率55〜63%）、合格者平均点は326〜378点（59〜69%）でした。科目ごとの点数とは満点がちがうので、そのままの比べ方はできません。",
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
