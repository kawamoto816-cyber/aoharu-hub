// アート鑑賞の技法の英語版。日本語のページ（lib/art/works/<id>.ts）の訳だけを書く。新しい事実は足さない。
// 写真・出典・点数は日本語のデータからそのまま使う。ならび順と数は、日本語のデータと同じにする。
// アオハル推定価格と「比べて見る」は、英語版にはまだ出さない。

export interface ArtEn {
  /** 英語の題（所蔵先や博物館の英語の表記。確かめられないときはローマ字） */
  title: string;
  artist: string;
  tagline: string;
  /** 基本データ（日本語の data と同じならび） */
  data: [string, string][];
  imageAlt?: string;
  imageNote?: string;
  /** 見どころ（日本語の points と同じならび） */
  points: { title: string; body: string }[];
  /** 語りたくなる話（日本語の stories と同じならび） */
  stories: { title: string; body: string }[];
  /** 5つの物差しの理由（日本語の values と同じならび） */
  values: string[];
  /** 練習の3問（日本語の quiz と同じならび） */
  quiz: { q: string; a: string; why: string }[];
}
