// 京都観光の技法の英語版。日本語のページ（lib/kyoto/spots/<id>.ts）の訳だけを書く。新しい事実は足さない。
// 写真・出典・点数は日本語のデータからそのまま使う。ならび順と数は、日本語のデータと同じにする。
// 値段・時間は書かない（日本語のページと同じ）。現場ミッション（スタンプラリー）と「くらべてみよう」は、英語版にはまだ出さない。

export interface KyotoEn {
  /** 英語の名前（寺社の公式サイトか、出典にある英語の表記） */
  name: string;
  /** 正式な名前（日本語のページの formal があるとき） */
  formal?: string;
  tagline: string;
  /** 基本データ（日本語の data と同じならび） */
  data: [string, string][];
  /** 大きな写真の説明 */
  imageAlt?: string;
  /** 写真でめぐる（日本語の tour と同じならび） */
  tour?: { alt: string; caption: string }[];
  /** 見るポイント（日本語の points と同じならび） */
  points: {
    title: string;
    body: string;
    imageAlt?: string;
    imageCaption?: string;
  }[];
  /** 語りたくなる話（日本語の stories と同じならび） */
  stories: {
    title: string;
    body: string;
    imageAlt?: string;
    imageCaption?: string;
  }[];
  /** 5つの物差しの理由（日本語の values と同じならび） */
  values: string[];
  /** その場クイズ（日本語の quiz と同じならび） */
  quiz: { q: string; a: string; why: string }[];
}
