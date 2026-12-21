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

/**
 * 大阪大学が公表した令和8(2026)年度 一般選抜（前期日程）の入試成績（合格者）。
 * 出典：「令和８年度 一般選抜入試成績（合格者）結果一覧表」
 *   https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file
 * 学部・学科ごとの 配点（総合計・共通テスト・個別学力検査等）と、合格者の最高点・最低点・平均点（それぞれ総点・共通テスト・個別学力検査等）。
 * 経済学部は選抜方法の配点（A・B・C）ごとで、A・B配点はそれぞれの配点での上位65位以内の者の点。追加合格者は含まない。
 * 2026/12/21 に PDF の原文（数字の文字と、表の画像）を確認して書き写しました。
 */
export interface HandaiScoreRow {
  gakubu: string;
  haiten: { total: number; kyotsu: number; kobetsu: number };
  max: { total: number; kyotsu: number; kobetsu: number };
  min: { total: number; kyotsu: number; kobetsu: number };
  avg: { total: number; kyotsu: number; kobetsu: number };
}

export const HANDAI_R8_SOURCE = "https://www.osaka-u.ac.jp/ja/admissions/faculty/general/files/20260401_result.pdf/@@download/file";

export const HANDAI_R8_SCORES: HandaiScoreRow[] = [
  { gakubu: "文学部", haiten: { total: 660, kyotsu: 260, kobetsu: 400 }, max: { total: 544.75, kyotsu: 240.35, kobetsu: 314.5 }, min: { total: 442.17, kyotsu: 191.55, kobetsu: 218.5 }, avg: { total: 469.21, kyotsu: 217.79, kobetsu: 251.42 } },
  { gakubu: "人間科学部", haiten: { total: 1230, kyotsu: 630, kobetsu: 600 }, max: { total: 1038.65, kyotsu: 587.4, kobetsu: 480 }, min: { total: 891.56, kyotsu: 482.95, kobetsu: 343.33 }, avg: { total: 937.04, kyotsu: 529.74, kobetsu: 407.3 } },
  { gakubu: "外国語学部", haiten: { total: 735, kyotsu: 235, kobetsu: 500 }, max: { total: 547.96, kyotsu: 210.07, kobetsu: 357 }, min: { total: 364.62, kyotsu: 142.6, kobetsu: 197.66 }, avg: { total: 449.4, kyotsu: 176.72, kobetsu: 272.68 } },
  { gakubu: "法学部 法学科", haiten: { total: 1200, kyotsu: 600, kobetsu: 600 }, max: { total: 1039.63, kyotsu: 554.3, kobetsu: 498.66 }, min: { total: 855.93, kyotsu: 443.6, kobetsu: 332 }, avg: { total: 904.58, kyotsu: 501.62, kobetsu: 402.96 } },
  { gakubu: "法学部 国際公共政策学科", haiten: { total: 1200, kyotsu: 600, kobetsu: 600 }, max: { total: 991.1, kyotsu: 544.1, kobetsu: 486 }, min: { total: 835.13, kyotsu: 440.7, kobetsu: 327.33 }, avg: { total: 892.41, kyotsu: 499.23, kobetsu: 393.18 } },
  { gakubu: "経済学部 A配点", haiten: { total: 600, kyotsu: 540, kobetsu: 60 }, max: { total: 539.9, kyotsu: 493.4, kobetsu: 48.93 }, min: { total: 505.96, kyotsu: 457.4, kobetsu: 27.66 }, avg: { total: 517.14, kyotsu: 475.71, kobetsu: 41.43 } },
  { gakubu: "経済学部 B配点", haiten: { total: 600, kyotsu: 60, kobetsu: 540 }, max: { total: 491.2, kyotsu: 54.75, kobetsu: 440.4 }, min: { total: 434.13, kyotsu: 38.72, kobetsu: 381 }, avg: { total: 452.81, kyotsu: 50.72, kobetsu: 402.08 } },
  { gakubu: "経済学部 C配点", haiten: { total: 600, kyotsu: 300, kobetsu: 300 }, max: { total: 467.91, kyotsu: 262.11, kobetsu: 213 }, min: { total: 432.7, kyotsu: 227.45, kobetsu: 173.33 }, avg: { total: 446.63, kyotsu: 249.04, kobetsu: 197.59 } },
  { gakubu: "理学部 数学科", haiten: { total: 1010, kyotsu: 310, kobetsu: 700 }, max: { total: 774.87, kyotsu: 282.4, kobetsu: 516 }, min: { total: 628.87, kyotsu: 217.02, kobetsu: 381.25 }, avg: { total: 683.82, kyotsu: 250.11, kobetsu: 433.71 } },
  { gakubu: "理学部 物理学科", haiten: { total: 1010, kyotsu: 310, kobetsu: 700 }, max: { total: 763.37, kyotsu: 279.72, kobetsu: 518.25 }, min: { total: 641.42, kyotsu: 211.47, kobetsu: 384.25 }, avg: { total: 680.49, kyotsu: 249.41, kobetsu: 431.08 } },
  { gakubu: "理学部 化学科", haiten: { total: 1010, kyotsu: 310, kobetsu: 700 }, max: { total: 809.45, kyotsu: 293.1, kobetsu: 528.5 }, min: { total: 618.77, kyotsu: 212.55, kobetsu: 352.5 }, avg: { total: 662.64, kyotsu: 251.96, kobetsu: 410.68 } },
  { gakubu: "理学部 生物科学科 生物科学コース", haiten: { total: 1010, kyotsu: 310, kobetsu: 700 }, max: { total: 735.22, kyotsu: 284.85, kobetsu: 467 }, min: { total: 637.92, kyotsu: 235.55, kobetsu: 380 }, avg: { total: 674.61, kyotsu: 258.31, kobetsu: 416.3 } },
  { gakubu: "理学部 生物科学科 生命理学コース", haiten: { total: 1010, kyotsu: 310, kobetsu: 700 }, max: { total: 718.07, kyotsu: 273.12, kobetsu: 457.75 }, min: { total: 601.87, kyotsu: 211.92, kobetsu: 341.75 }, avg: { total: 625.67, kyotsu: 240.55, kobetsu: 385.12 } },
  { gakubu: "医学部 医学科", haiten: { total: 2000, kyotsu: 500, kobetsu: 1500 }, max: { total: 1796.25, kyotsu: 470.75, kobetsu: 1342.5 }, min: { total: 1532, kyotsu: 406, kobetsu: 1082.5 }, avg: { total: 1630.9, kyotsu: 440.54, kobetsu: 1190.36 } },
  { gakubu: "医学部 保健学科（看護学専攻）", haiten: { total: 1025, kyotsu: 625, kobetsu: 400 }, max: { total: 857.2, kyotsu: 546.5, kobetsu: 306 }, min: { total: 638.75, kyotsu: 430.25, kobetsu: 157 }, avg: { total: 694.73, kyotsu: 477.9, kobetsu: 212.5 } },
  { gakubu: "医学部 保健学科（放射線技術科学専攻）", haiten: { total: 1195, kyotsu: 520, kobetsu: 675 }, max: { total: 822.75, kyotsu: 433.95, kobetsu: 414 }, min: { total: 614.12, kyotsu: 352.2, kobetsu: 220.49 }, avg: { total: 687.77, kyotsu: 387.98, kobetsu: 295.49 } },
  { gakubu: "医学部 保健学科（検査技術科学専攻）", haiten: { total: 1195, kyotsu: 520, kobetsu: 675 }, max: { total: 854.14, kyotsu: 445.65, kobetsu: 435.37 }, min: { total: 676.57, kyotsu: 367.8, kobetsu: 273.36 }, avg: { total: 738.68, kyotsu: 397.97, kobetsu: 336.25 } },
  { gakubu: "歯学部", haiten: { total: 1670, kyotsu: 470, kobetsu: 1200 }, max: { total: 1247.35, kyotsu: 400.2, kobetsu: 862.5 }, min: { total: 1016, kyotsu: 321.4, kobetsu: 646.5 }, avg: { total: 1092.72, kyotsu: 360.85, kobetsu: 731.87 } },
  { gakubu: "薬学部", haiten: { total: 1125, kyotsu: 425, kobetsu: 700 }, max: { total: 866.62, kyotsu: 386.87, kobetsu: 520.25 }, min: { total: 693.5, kyotsu: 319.62, kobetsu: 336.5 }, avg: { total: 756.58, kyotsu: 348.07, kobetsu: 404.09 } },
  { gakubu: "工学部 応用自然科学科", haiten: { total: 1025, kyotsu: 325, kobetsu: 700 }, max: { total: 773.12, kyotsu: 293.87, kobetsu: 510.75 }, min: { total: 613.49, kyotsu: 225.24, kobetsu: 331.5 }, avg: { total: 664.12, kyotsu: 259.45, kobetsu: 404.66 } },
  { gakubu: "工学部 応用理工学科", haiten: { total: 1025, kyotsu: 325, kobetsu: 700 }, max: { total: 800.24, kyotsu: 290.74, kobetsu: 519.75 }, min: { total: 611.36, kyotsu: 191.36, kobetsu: 329.75 }, avg: { total: 658.57, kyotsu: 257.55, kobetsu: 401.02 } },
  { gakubu: "工学部 電子情報工学科", haiten: { total: 1025, kyotsu: 325, kobetsu: 700 }, max: { total: 816.87, kyotsu: 290.24, kobetsu: 537.75 }, min: { total: 628.61, kyotsu: 226.12, kobetsu: 354.75 }, avg: { total: 680.46, kyotsu: 260.26, kobetsu: 420.19 } },
  { gakubu: "工学部 環境・エネルギー工学科", haiten: { total: 1025, kyotsu: 325, kobetsu: 700 }, max: { total: 808.87, kyotsu: 289.74, kobetsu: 529.5 }, min: { total: 619.87, kyotsu: 222.5, kobetsu: 347.25 }, avg: { total: 663.95, kyotsu: 259.1, kobetsu: 404.84 } },
  { gakubu: "工学部 地球総合工学科", haiten: { total: 1025, kyotsu: 325, kobetsu: 700 }, max: { total: 801.5, kyotsu: 284.87, kobetsu: 531 }, min: { total: 605.49, kyotsu: 226.62, kobetsu: 341.75 }, avg: { total: 667.48, kyotsu: 258.8, kobetsu: 408.68 } },
  { gakubu: "基礎工学部 電子物理科学科", haiten: { total: 1025, kyotsu: 325, kobetsu: 700 }, max: { total: 817.74, kyotsu: 291.62, kobetsu: 542.75 }, min: { total: 611.94, kyotsu: 200.24, kobetsu: 341.25 }, avg: { total: 658.46, kyotsu: 256.92, kobetsu: 397.23 } },
  { gakubu: "基礎工学部 化学応用科学科", haiten: { total: 1025, kyotsu: 325, kobetsu: 700 }, max: { total: 809.9, kyotsu: 284.24, kobetsu: 540.5 }, min: { total: 599.55, kyotsu: 212.12, kobetsu: 333.25 }, avg: { total: 654.51, kyotsu: 256.83, kobetsu: 393.35 } },
  { gakubu: "基礎工学部 システム科学科", haiten: { total: 1025, kyotsu: 325, kobetsu: 700 }, max: { total: 837.37, kyotsu: 294.12, kobetsu: 570.5 }, min: { total: 620.97, kyotsu: 221.49, kobetsu: 347.75 }, avg: { total: 676.56, kyotsu: 261.72, kobetsu: 410.5 } },
  { gakubu: "基礎工学部 情報科学科", haiten: { total: 1025, kyotsu: 325, kobetsu: 700 }, max: { total: 819.16, kyotsu: 288.99, kobetsu: 538.25 }, min: { total: 655.97, kyotsu: 232.49, kobetsu: 376.75 }, avg: { total: 705.26, kyotsu: 267.89, kobetsu: 433.05 } },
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
    univ: "大阪大学",
    ratios: { a: 0.65, b: 0.55, c: 0.45, d: 0.35 },
    source: HANDAI_R8_SOURCE,
    note: "大阪大学が公表した合格者の2次（個別学力検査）の得点率をもとに、ほかより低めの得点率を目安にしています。",
    reference:
      "参考：大阪大学が公表した令和8(2026)年度の合格者の個別学力検査（2次）の点は、配点に対して最低点が33〜72%、平均点が44〜79%でした（学部・学科で大きくちがいます。経済学部のA配点は2次の配点が60点と小さいので除いています）。科目ごとの合格最低点は公表されていないので、この判定は目安です。",
  },
  {
    univ: "一橋大学",
    ratios: DEFAULT_RATIOS,
    source: "https://juken.hit-u.ac.jp/admission/info/data/files/tensuuR8.pdf",
    reference:
      "参考：一橋大学が公表した令和8(2026)年度 前期日程の、第2次試験の配点にもとづく総点（1,000点満点。共通テストをふくむ）の合格最低点は 569〜601点（57〜60%）、合格最高点は 718〜785点でした（平均点は公表されていません）。科目ごとの合格最低点は公表されていないので、この判定は目安です。",
  },
  {
    univ: "名古屋大学",
    ratios: DEFAULT_RATIOS,
    source: "https://www.nagoya-u.ac.jp/admissions/exam/upload/R8.tokuten.pdf",
    reference:
      "参考：名古屋大学が公表した令和8(2026)年度 前期日程の合格者の総合点（共通テスト＋個別学力検査）は、満点に対して合格最低点が49〜75%、合格者の平均点が54〜81%でした（学部・学科で大きくちがいます。工学部・農学部の最低点は高得点者選抜を除く）。科目ごとの合格最低点は公表されていないので、この判定は目安です。",
  },
  {
    univ: "九州大学",
    ratios: DEFAULT_RATIOS,
    source: "https://www.kyushu-u.ac.jp/f/65712/R8_tokei_.pdf",
    reference:
      "参考：九州大学が公表した令和8(2026)年度 前期日程の合格者の総合点（共通テスト＋個別学力検査）は、満点に対して最低点が45〜73%、平均点が53〜79%でした（学部・学科で大きくちがいます）。科目ごとの合格最低点は公表されていないので、この判定は目安です。",
  },
  {
    univ: "北海道大学",
    ratios: DEFAULT_RATIOS,
    source: "https://www.hokudai.ac.jp/admission/R08point_average.pdf",
    reference:
      "参考：北海道大学が公表した令和8(2026)年度 前期日程の合格者の総合点（傾斜配点後。共通テスト＋個別学力検査）は、配点合計に対して最低点が60〜83%、平均点が65〜86%でした（学部・群・専攻で大きくちがいます。合格者10人以下の区分は非開示）。科目ごとの合格最低点は公表されていないので、この判定は目安です。",
  },
  {
    univ: "京都大学",
    ratios: { a: 0.65, b: 0.55, c: 0.45, d: 0.35 },
    source: "https://www.kyoto-u.ac.jp/sites/default/files/inline-files/R08shotoukei-12fb54e316321d936eb9b0469f314f24.pdf",
    note: "京大の2次試験は満点が取りにくいので、ほかより低めの得点率を目安にしています。",
    reference:
      "参考：京都大学が公表した令和8(2026)年度 前期日程の合格者の総点（共通テスト＋個別学力検査）は、満点に対して最低点が51〜69%、平均点が55〜74%でした（学部・学科で大きくちがいます。「令和8年度 京都大学一般選抜統計」の「合格者 最高点・最低点（総点）調」）。科目ごとの合格最低点は公表されていないので、この判定は目安です。",
  },
];

export function judgeRow(univ: string, kamoku?: UnivKamoku): JudgeRow | undefined {
  return JUDGE_ROWS.find((r) => r.univ === univ && r.kamoku === kamoku) ?? JUDGE_ROWS.find((r) => r.univ === univ && !r.kamoku);
}
