// 京都観光の技法（2026-12-02 じゅんさんの決定。キーコンセプト「教養としての京都」）の型。
// 提案書：https://claude.ai/artifact/6euzcMLQiwySYrGviUZHUU
// 守ること：事実は寺社の公式サイト・文化庁・京都市・京都府の資料で確かめ、出典を sources に残す。
// 拝観料・拝観時間・営業時間・価格は載せず、公式へリンクする。寺社に金額はつけない。

/** 6つの見方の型（⑤の名前は仮。12/2 時点で「作品の型」） */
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
    label: "作品の型",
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
  credit: {
    via: string;
    author: string;
    license: string;
    licenseUrl?: string;
    source: string;
  };
}

/** 5つの物差し（各5点） */
export type KyotoValueKey = "古さ" | "文化財" | "歴史の舞台" | "技" | "影響";

/** 歴史の重み指数の材料。どれも出典つきの数だけ */
export interface WeightInput {
  /** 公式資料にある、もっとも古い年（西暦。紀元前は負の数）。伝承の年もふくむ */
  oldestYear: number;
  oldestNote: string;
  /** 国宝の建物の数 */
  kokuho: number;
  /** 重要文化財の建物の数 */
  jubun: number;
  bunkazaiNote: string;
  /** 世界遺産「古都京都の文化財」の構成資産か */
  worldHeritage: boolean;
}

export interface KyotoSpot {
  id: string;
  kind: "tera" | "jinja";
  name: string;
  reading: string;
  /** 正式な名前など */
  formal?: string;
  hitokoto: string;
  data: [string, string][];
  image?: KyotoImage;
  official: { label: string; url: string };
  points: { title: string; body: string; kata: KyotoKata[] }[];
  stories: { title: string; body: string }[];
  values: { key: KyotoValueKey; score: 1 | 2 | 3 | 4 | 5; why: string }[];
  weight: WeightInput;
  compare: { id: string; text: string }[];
  /** その場クイズ：現地で答えを探す3問 */
  quiz: { q: string; a: string; why: string }[];
  related?: { label: string; href: string }[];
  sources: { label: string; url: string }[];
  checkedAt: string;
}
