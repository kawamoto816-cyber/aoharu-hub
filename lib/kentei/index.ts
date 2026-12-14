// 検定の級の範囲に合わせて、いまある教材を並べるコース。2026-12-13 じゅんさんの指示。
// ・級の目安と範囲は、各協会の公式ページで確かめたものだけを書く（src に出典）。
// ・「漢検」「英検」「数検」は各協会の登録商標。このコースは協会の公式のものではなく、過去問も載せない。
// ・合格をうけあう言い方はしない。

export type KenteiKind = "kanji" | "eigo" | "sugaku";

export interface KenteiLink {
  href: string;
  label: string;
  note?: string;
}

export interface KenteiLevel {
  kind: KenteiKind;
  /** URL に使う id（例：10, 5, j2, 2） */
  kyu: string;
  /** 表示名（例：10級、準2級） */
  name: string;
  /** 協会の公式ページにある目安・程度 */
  meyasu: string;
  /** 範囲のみじかい説明（公式の内容をもとにした言いかえ） */
  scope: string;
  /** 漢字：小学何年までの配当漢字か */
  kanjiUpTo?: number;
  /** 算数：小学何年までの計算の段か／中学数学：どの学年までか */
  sansuUpTo?: number;
  mathGrades?: ("中1" | "中2" | "中3")[];
  links: KenteiLink[];
  /** まだこのサイトに教材がない範囲 */
  gap?: string;
}

export const KENTEI_KINDS: Record<KenteiKind, { name: string; title: string; org: string; mark: string; src: { label: string; url: string }[]; lead: string }> = {
  kanji: {
    name: "漢字検定",
    title: "漢字検定の級の範囲の練習",
    org: "公益財団法人 日本漢字能力検定協会",
    mark: "「漢検」「日本漢字能力検定」",
    src: [{ label: "日本漢字能力検定協会「日本漢字能力検定審査基準（2020年度〜）」", url: "https://www.kanken.or.jp/kanken/topics/data/newstandardforscreening2020.pdf" }],
    lead: "10級から5級までは、小学校の学年別漢字配当表の漢字が範囲です。級ごとに、その学年までの漢字をまとめて練習できます。",
  },
  eigo: {
    name: "英語検定",
    title: "英語検定の級の目安に合わせた練習",
    org: "公益財団法人 日本英語検定協会",
    mark: "「英検」",
    src: [{ label: "日本英語検定協会「各級の目安」", url: "https://www.eiken.or.jp/eiken/exam/about/" }],
    lead: "協会が示している級の目安（中学初級程度〜高校卒業程度）に合わせて、単語・文法・読解の教材を並べました。教材の並べ方は、このサイトが目安に合わせて決めたものです。",
  },
  sugaku: {
    name: "数学検定・算数検定",
    title: "数学検定・算数検定の級の目安に合わせた練習",
    org: "公益財団法人 日本数学検定協会",
    mark: "「数検」「実用数学技能検定」",
    src: [{ label: "日本数学検定協会「各階級の概要」", url: "https://www.su-gaku.net/suken/examination/summary/3q/" }],
    lead: "協会が示している階級の目安となる学年に合わせて、計算ドリルと単元の教材を並べました。図形や統計など、まだこのサイトに教材がない範囲は、級ごとに書いています。",
  },
};

const kanji = (kyu: string, g: number, n: number, extra: string): KenteiLevel => ({
  kind: "kanji",
  kyu,
  name: `${kyu}級`,
  meyasu: `小学校第${g}学年${g > 1 ? "まで" : ""}の学習漢字（${n}字）`,
  scope: `小学校学年別漢字配当表の第${g}学年${g > 1 ? "まで" : ""}の漢字の読み・書き。${extra}`,
  kanjiUpTo: g,
  links: [
    ...(g >= 3 ? [{ href: "/learn/jukugo", label: "熟語", note: "熟語の組み立て・対義語・類義語" }] : []),
    ...(g >= 6 ? [{ href: "/learn/kotowaza", label: "ことわざ・四字熟語" }] : []),
  ],
});

export const KENTEI_LEVELS: KenteiLevel[] = [
  kanji("10", 1, 80, "筆順・総画数も範囲です。"),
  kanji("9", 2, 240, "筆順・総画数も範囲です。"),
  kanji("8", 3, 440, "音読みと訓読み、送りがな、対義語、同じ読みの漢字、主な部首も範囲です。"),
  kanji("7", 4, 642, "熟語の組み立て、対義語、同じ読みの漢字、部首も範囲です。"),
  kanji("6", 5, 835, "熟語の組み立て、対義語・類義語、同音・同訓の漢字も範囲です。"),
  kanji("5", 6, 1026, "四字熟語、部首の見分けも範囲です。"),

  { kind: "eigo", kyu: "5", name: "5級", meyasu: "中学初級程度", scope: "中学1年の単語と文法を中心に練習します。", links: [
    { href: "/learn/chu-tango", label: "中学英単語1200", note: "中1の400語から" },
    { href: "/learn/eibunpo-chu", label: "中学英文法", note: "中1の単元" },
    { href: "/learn/eigo-chu", label: "中学英語（読む・書く）" },
  ] },
  { kind: "eigo", kyu: "4", name: "4級", meyasu: "中学中級程度", scope: "中学2年までの単語と文法を練習します。", links: [
    { href: "/learn/chu-tango", label: "中学英単語1200", note: "中1・中2の800語" },
    { href: "/learn/eibunpo-chu", label: "中学英文法", note: "中1・中2の単元" },
    { href: "/learn/eigo-chu", label: "中学英語（読む・書く）" },
  ] },
  { kind: "eigo", kyu: "3", name: "3級", meyasu: "中学卒業程度", scope: "中学3年までの単語と文法をひととおり練習します。", links: [
    { href: "/learn/chu-tango", label: "中学英単語1200", note: "1200語すべて" },
    { href: "/learn/eibunpo-chu", label: "中学英文法", note: "すべての単元" },
    { href: "/learn/eigo-chu", label: "中学英語（読む・書く）" },
  ] },
  { kind: "eigo", kyu: "j2", name: "準2級", meyasu: "高校中級程度", scope: "中学の復習のあと、高校の単語と文法に進みます。", links: [
    { href: "/learn/chu-tango", label: "中学英単語1200", note: "まず復習" },
    { href: "/learn/eitango", label: "英単語2000", note: "基礎のステージから" },
    { href: "/learn/eibunpo-ko", label: "高校英文法" },
    { href: "/learn/eigo-ko", label: "高校英語（読む・書く）" },
  ] },
  { kind: "eigo", kyu: "2", name: "2級", meyasu: "高校卒業程度", scope: "高校の単語と文法をひととおり練習します。", links: [
    { href: "/learn/eitango", label: "英単語2000", note: "基礎・標準のステージ" },
    { href: "/learn/eibunpo-ko", label: "高校英文法", note: "すべての単元" },
    { href: "/learn/eigo-ko", label: "高校英語（読む・書く）" },
  ] },

  { kind: "sugaku", kyu: "7", name: "算数検定7級", meyasu: "小学校5年程度", scope: "整数・小数の計算、約数・倍数、分数のたし算・ひき算、面積・体積、平均、割合など。", sansuUpTo: 5, links: [
    { href: "/learn/sansu-zukei", label: "小学算数（図形・文章題）" },
  ] },
  { kind: "sugaku", kyu: "6", name: "算数検定6級", meyasu: "小学校6年程度", scope: "分数をふくむ計算、円の面積、体積、拡大図・縮図、比、比例・反比例、資料の整理など。", sansuUpTo: 6, links: [
    { href: "/learn/sansu-zukei", label: "小学算数（図形・文章題）" },
  ] },
  { kind: "sugaku", kyu: "5", name: "数学検定5級", meyasu: "中学校1年程度", scope: "正の数・負の数、文字を使った式、一次方程式、作図、空間図形、比例・反比例、度数分布など。", sansuUpTo: 6, mathGrades: ["中1"], links: [
    { href: "/learn/sugaku-chu", label: "中学数学（単元の練習）" },
  ], gap: "作図・図形の移動・空間図形・ヒストグラムは、計算の段には入っていません。" },
  { kind: "sugaku", kyu: "4", name: "数学検定4級", meyasu: "中学校2年程度", scope: "式の計算、等式の変形、連立方程式、平行線と合同、四角形、一次関数、確率の基礎など。", mathGrades: ["中1", "中2"], links: [
    { href: "/learn/sugaku-chu", label: "中学数学（単元の練習）" },
  ], gap: "図形の証明・確率は、計算の段には入っていません。" },
  { kind: "sugaku", kyu: "3", name: "数学検定3級", meyasu: "中学校3年程度", scope: "平方根、展開と因数分解、二次方程式、三平方の定理、円、相似、二次関数など。", mathGrades: ["中1", "中2", "中3"], links: [
    { href: "/learn/sugaku-chu", label: "中学数学（単元の練習）" },
    { href: "/learn/koko-moshi", label: "高校入試の模試", note: "力だめしに" },
  ], gap: "三平方の定理・円・相似は、計算の段には入っていません。" },
  { kind: "sugaku", kyu: "j2", name: "数学検定準2級", meyasu: "高校1年程度", scope: "数と式、二次関数、二次不等式、三角比、データの分析、場合の数、確率、整数、図形の性質など。", mathGrades: ["中3"], links: [
    { href: "/learn/sugaku-ko", label: "高校数学（単元の練習）" },
  ], gap: "高校数学の教材は、いま増やしているところです。" },
  { kind: "sugaku", kyu: "2", name: "数学検定2級", meyasu: "高校2年程度", scope: "式と証明、高次方程式、指数・対数・三角関数、図形と方程式、微分・積分、複素数、統計的な推測など。", links: [
    { href: "/learn/sugaku-ko", label: "高校数学（単元の練習）" },
  ], gap: "高校2年の範囲の教材は、いま増やしているところです。" },
];

export const kenteiLevels = (kind: KenteiKind) => KENTEI_LEVELS.filter((l) => l.kind === kind);
export const findKentei = (kind: string, kyu: string) => KENTEI_LEVELS.find((l) => l.kind === kind && l.kyu === kyu);
export const KENTEI_NOTE = (kind: KenteiKind) =>
  `${KENTEI_KINDS[kind].mark}は、${KENTEI_KINDS[kind].org}の登録商標です。このページは協会の公式の教材ではなく、協会の承認や推薦を受けたものでもありません。過去の問題は載せていません。級の目安と範囲は、協会の公式ページをもとにしています。検定の日程・内容は、かならず協会の公式ページで確かめてください。`;

/** 数学検定・算数検定の「計算の練習テスト」に使う段の学年（今ある計算の段だけ）。高校の範囲の級は、まだ作らない */
export function calcRange(l: KenteiLevel): { sansu?: number[]; math?: ("中1" | "中2" | "中3")[]; top: string } | null {
  if (l.kind !== "sugaku") return null;
  if (l.kyu === "7") return { sansu: [4, 5], top: "小5" };
  if (l.kyu === "6") return { sansu: [5, 6], top: "小6" };
  if (l.kyu === "5") return { sansu: [6], math: ["中1"], top: "中1" };
  if (l.kyu === "4") return { math: ["中1", "中2"], top: "中2" };
  if (l.kyu === "3") return { math: ["中1", "中2", "中3"], top: "中3" };
  return null;
}
