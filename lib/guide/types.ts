// アオハルOS: /guide (SEO記事) のデータ型。
// 記事は lib/guide/articles/*.ts に1本1ファイルで置き、lib/guide/index.ts で束ねる。
// 編集長エージェントのブリーフ (想定検索語・見出し・出典・CTA) をそのまま写せる形にしてある。

import type { Segment } from "@/lib/segments";

// start＝/start（はじめての方へ）・learn＝/learn/tsumazuki（つまずきの原因）。2026-11-22 教科の記事のために追加
// matome＝/learn/matome（学年・科目ごとのまとめ）・fuyu＝/learn/fuyu（冬休みの学習計画）。2026-12-19 追加
// testmaker＝/learn/test-maker（範囲テストメーカー）。2026-12-20 追加
// plus＝/plus/hogosha（保護者の方へ：アオハル プラスルーム）・gakko＝/donyu/gakko（学校・自治体の方へ）・donyu＝/donyu（導入のご案内）。2027-01-01 追加
//   plus は保護者むけの記事だけに使う（生徒むけの記事から、有料の案内へ送らない）。
export type GuideCtaApp = "tensakun" | "shiboriyu" | "mensatsu" | "try" | "parents" | "start" | "learn" | "matome" | "fuyu" | "testmaker" | "sengen" | "plus" | "gakko" | "donyu";

export interface GuideBlockParagraph {
  type: "p";
  text: string;
}
export interface GuideBlockList {
  type: "list";
  ordered?: boolean;
  items: string[];
}
/** 例文・テンプレート。等幅ではなく引用風に表示する */
export interface GuideBlockExample {
  type: "example";
  label?: string;
  text: string;
}
/** 注意書き (日程は募集要項で確認、など) */
export interface GuideBlockNote {
  type: "note";
  text: string;
}
export interface GuideBlockTable {
  type: "table";
  header: string[];
  rows: string[][];
}

export type GuideBlock =
  | GuideBlockParagraph
  | GuideBlockList
  | GuideBlockExample
  | GuideBlockNote
  | GuideBlockTable;

export interface GuideSection {
  /** H2 見出し */
  heading: string;
  blocks: GuideBlock[];
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface GuideSource {
  label: string;
  url: string;
}

export interface GuideArticle {
  /** URL: /guide/[slug] */
  slug: string;
  title: string;
  /** meta description (120字前後) */
  description: string;
  segment: Segment;
  /** 記事一覧・関連記事のグルーピングに使う */
  // manabinaoshi＝教科の学び直し（つまずき・勉強のしかた）、katei＝家庭学習・塾や教材の選び方（保護者向け）。2026-11-22 追加
  topic: "shibo-riyusho" | "shoronbun" | "mensetsu" | "nyushi-seido" | "es" | "tenshoku" | "manabinaoshi" | "katei"
    // 2026-12-13 じゅんさんOK（SEOの見直し）：3つの柱（塾なしで学ぶ・どこからでも学び直す・AIと学ぶ）と、考えを語るコラム
    | "juku-nashi" | "manabi-doko" | "ai-manabi" | "column";
  /** 想定検索語 (SEOの内部メモ。画面には出さない) */
  keywords: string[];
  publishedAt: string; // YYYY-MM-DD
  updatedAt: string; // YYYY-MM-DD
  /** 印刷用の PDF（public/docs）。導入文の下にボタンを出す */
  pdf?: { label: string; href: string };
  /** 導入文 (H1直下) */
  lead: string;
  sections: GuideSection[];
  faq: GuideFaq[];
  sources: GuideSource[];
  cta: {
    app: GuideCtaApp;
    heading: string;
    text: string;
    button: string;
  };
  /** 関連記事 slug */
  related?: string[];
  /** 下の「受験シーズンパス」の案内を出さない（中学生の保護者向けの記事など。2026-12-16） */
  noSeasonPass?: boolean;
}
