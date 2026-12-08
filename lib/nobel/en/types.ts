// ノーベル賞ページの英語版（/en/learn/nobel/…）の文章の形。
// 2026-12-08 じゅんさん：「多言語対応を実装してほしい。世界市場向けのSEOも」→ まず英語で、京都・ノーベル賞・美術から。
// 英語の文は、日本語のページ（lib/nobel/laureates/*.ts）で確かめた事実だけを訳す。新しい事実は足さない。
// 名前・年・分野・受賞理由（英文）・写真・出典の URL は日本語のデータをそのまま使う。

export interface NobelEn {
  /** hitokoto の英語 */
  tagline: string;
  /** 基本データ（ラベル、値） */
  data: [string, string][];
  /** 発見を3段で（日本語と同じ順） */
  steps: { title: string; body: string }[];
  /** 語りたくなる話（日本語と同じ順。写真は日本語のデータから同じ順で引く） */
  stories: {
    title: string;
    body: string;
    imageAlt?: string;
    imageCaption?: string;
  }[];
  photoAlt?: string;
  photoCaption?: string;
  impact?: {
    lead: string;
    /** 日本語と同じ順（出典は日本語のデータから同じ順で引く） */
    items: { label: string; value: string; note: string }[];
    moneyNote: string;
    imageAlt?: string;
    imageCaption?: string;
  };
}
