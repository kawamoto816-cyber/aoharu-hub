// アート鑑賞の技法（大人向け・2026-11-29 じゅんさんの決定）の作品ページの型。
// 型は 11/29 にじゅんさんが OK した試作（https://claude.ai/artifact/B8BrnnRNdUVchXKCBHApvA）と同じ項目。
import type { PriceInput } from "./price";

// 守ること：事実は所蔵先・公的なデータベースで確かめ、出典を sources に残す。確かめられないことは書かない。
// 画像はパブリックドメインか利用条件が公開されているものだけ。出典・作者・ライセンスを必ず表示する。

/** 見方の型（第1部 14 の型のうち、作品ページで使うもの） */
export type ViewKata =
  | "order"
  | "comp"
  | "color"
  | "light"
  | "icon"
  | "sym"
  | "style"
  | "mat"
  | "place"
  | "compare"
  | "butsuzo"
  | "byobu"
  | "sho"
  | "kogei"
  | "kenchiku"
  | "words";

export const KATA_LABEL: Record<ViewKata, string> = {
  order: "見る順番",
  comp: "構図",
  color: "色",
  light: "光",
  icon: "図像学",
  sym: "象徴と寓意",
  style: "様式で時代を見る",
  mat: "素材と技法",
  place: "注文主・場所・使われ方",
  compare: "比べて見る",
  butsuzo: "仏像の見方",
  byobu: "屏風・掛軸・絵巻の見方",
  sho: "書の見方",
  kogei: "工芸の見方",
  kenchiku: "建築の見方",
  words: "自分の言葉で語る",
};

export type ArtGroup = "kokuho" | "seiyo" | "sekai";

export const GROUP_LABEL: Record<ArtGroup, string> = {
  kokuho: "日本の国宝",
  seiyo: "西洋の名作",
  sekai: "アジアと世界",
};

export interface ArtImage {
  /** public からのパス（例 /media/art/monalisa.jpg） */
  src: string;
  width: number;
  height: number;
  alt: string;
  /** 画像についての一言（例「右隻」「メトロポリタン美術館所蔵の1枚」） */
  note?: string;
  credit: {
    /** 画像の出どころ（例 Wikimedia Commons） */
    via: string;
    author: string;
    license: string;
    licenseUrl?: string;
    /** ファイルのページ */
    source: string;
  };
}

/** 5つの物差し（各5点。点数は公開してよい：11/29 じゅんさん） */
export type ValueKey = "革新性" | "技術" | "希少性" | "物語" | "影響";

export interface ArtWork {
  id: string;
  group: ArtGroup;
  title: string;
  /** よみ（日本の作品） */
  reading?: string;
  artist: string;
  kokuho?: boolean;
  /** ひとことで */
  hitokoto: string;
  /** 基本データ（ラベル、値）。所蔵先・公的データベースで確かめたものだけ */
  data: [string, string][];
  image?: ArtImage;
  /** 画像がないときの理由（例「利用条件を確かめ中」） */
  noImage?: string;
  /** 所蔵先などの公式ページ */
  official?: { label: string; url: string };
  /** 見どころ3 */
  points: { title: string; body: string; kata: ViewKata[] }[];
  /** 語りたくなる話（3〜5話） */
  stories: { title: string; body: string }[];
  /** なぜ価値が高いのか（5つの物差し） */
  values: { key: ValueKey; score: 1 | 2 | 3 | 4 | 5; why: string }[];
  /** アオハル推定価格の材料（出典つき）。ないときは priceNote に理由 */
  price?: PriceInput;
  priceNote?: string;
  /** 比べて見る */
  compare: { id: string; text: string }[];
  /** 使う見方の型 */
  kata: ViewKata[];
  /** この作品で練習する3問 */
  quiz: { q: string; a: string; why: string }[];
  /** 関連する学校の美術の単元 */
  related?: { label: string; href: string }[];
  /** 出典（事実を確かめたページ） */
  sources: { label: string; url: string }[];
  /** 事実を確かめた日 */
  checkedAt: string;
}
