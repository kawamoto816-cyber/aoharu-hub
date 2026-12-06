// 京都観光の技法（2026-12-02 じゅんさんの決定。キーコンセプト「教養としての京都」）の型。
// 提案書：https://claude.ai/artifact/6euzcMLQiwySYrGviUZHUU
// 守ること：事実は寺社の公式サイト・文化庁・京都市・京都府の資料で確かめ、出典を sources に残す。
// 拝観料・拝観時間・営業時間・価格は載せず、公式へリンクする。寺社に金額はつけない。
// 指標は「人気ランキング」「穴場ランキング」（12/2 じゅんさん）。lib/kyoto/popularity.ts。

/** 6つの見方の型（⑤は「アートの型」。12/3 じゅんさんの決定） */
export type KyotoKata =
  "ricchi" | "tatemono" | "butsuzo" | "niwa" | "sakuhin" | "kurashi";

export const KYOTO_KATA: {
  key: KyotoKata;
  no: string;
  label: string;
  see: string;
  get: string;
}[] = [
  {
    key: "ricchi",
    no: "①",
    label: "立地の型",
    see: "山・川・通りとの位置",
    get: "なぜそこに建てたかを地図から読む",
  },
  {
    key: "tatemono",
    no: "②",
    label: "建物の型",
    see: "門・屋根・柱・建物の並び",
    get: "何が、いつ、どう建てられたかを建物から読む",
  },
  {
    key: "butsuzo",
    no: "③",
    label: "仏像・神様の型",
    see: "像の種類・手の形・まつられている神様",
    get: "だれがまつられているかを見分ける",
  },
  {
    key: "niwa",
    no: "④",
    label: "庭の型",
    see: "石・水・苔・森",
    get: "庭や森が何を表しているかを読む",
  },
  {
    key: "sakuhin",
    no: "⑤",
    label: "アートの型",
    see: "寺社に飾られ、所蔵されている文化財",
    get: "作品の種類と見どころ、なぜそこにあるのか",
  },
  {
    key: "kurashi",
    no: "⑥",
    label: "くらしの型",
    see: "老舗・名物・年中行事",
    get: "寺社と町の仕事のつながり",
  },
];

export function kataLabel(k: KyotoKata): string {
  const x = KYOTO_KATA.find((y) => y.key === k);
  return x ? `${x.no} ${x.label}` : k;
}

export interface KyotoImage {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** 写真の下に出す短い説明（写真でめぐる、見るポイントの写真） */
  caption?: string;
  credit: {
    via: string;
    author: string;
    license: string;
    licenseUrl?: string;
    source: string;
  };
}

/**
 * 現場ミッション（アオハルスタンプラリー。12/4 じゅんさんの決定、無料）。
 * 現地で見つけて・数えて・読んで答える。答えは公式・公的な資料で確かめた事実だけ。
 * 立入禁止・撮影禁止の場所はミッションにしない。
 */
export interface KyotoMission {
  /** その寺社の中での id（m1, m2…。あとから変えない） */
  id: string;
  kind: "find" | "count" | "read";
  /** 現地ですること */
  task: string;
  choices: string[];
  /** 正解の choices の番号（0はじまり） */
  answer: number;
  /** 正解のあとに出すひとこと */
  reveal: string;
}

/** 5つの物差し（各5点） */
export type KyotoValueKey = "古さ" | "文化財" | "歴史の舞台" | "技" | "影響";

export interface KyotoSpot {
  id: string;
  kind: "tera" | "jinja" | "shiro" | "rikyu" | "iseki";
  name: string;
  reading: string;
  /** 正式な名前など */
  formal?: string;
  hitokoto: string;
  data: [string, string][];
  image?: KyotoImage;
  official: { label: string; url: string };
  /** 写真でめぐる：歩く順にならべた写真（12/4 じゅんさん「バーチャル観光になるように」） */
  tour?: KyotoImage[];
  /** image は、その項目で言っているものの写真（合う写真があるときだけ） */
  points: {
    title: string;
    body: string;
    kata: KyotoKata[];
    image?: KyotoImage;
  }[];
  stories: { title: string; body: string; image?: KyotoImage }[];
  values: { key: KyotoValueKey; score: 1 | 2 | 3 | 4 | 5; why: string }[];
  compare: { id: string; text: string }[];
  /** 現場ミッション（スタンプラリー）。あるページだけ */
  missions?: KyotoMission[];
  /** その場クイズ：現地で答えを探す3問 */
  quiz: { q: string; a: string; why: string }[];
  related?: { label: string; href: string }[];
  sources: { label: string; url: string }[];
  checkedAt: string;
}
