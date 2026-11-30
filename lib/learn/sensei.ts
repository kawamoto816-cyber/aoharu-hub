// 先生・学校向けの無料のひな形 (/learn/sensei)。
// 2026-11-30 じゅんさんの方針「こちらから営業しなくても、問い合わせが続く状態をつくる」の打ち手2。
//   先生が同僚や保護者に渡す資料そのものが、紹介の材料になる。印刷・PDFで保存して使う。【 】の欄は画面で書きこめる。
// 書き方の決まり：効果や合格を約束しない。学校に出す記録は「対面での指導は行っていない」「出席の扱いは校長先生の判断」を必ず入れる。
//   生徒あてに有料を勧めない（有料の話は保護者向けのお知らせだけ、事実として書く）。

export const SENSEI_HOME = "/learn/sensei";

export const SENSEI_DOCS = [
  {
    slug: "guide",
    title: "授業で使う1枚ガイド",
    who: "先生向け",
    lead: "4つの入り口（読む・聞く・ツッコむ・教える）を、授業のどこで使うかの例と、始める前に知っておくことを1枚に。",
  },
  {
    slug: "oshirase",
    title: "保護者向けお知らせのひな形",
    who: "保護者に配る",
    lead: "学校名・学年・担任名を書きこんで、そのまま配れるお知らせ。家での使い方と、料金・個人情報の扱いを短く。",
  },
  {
    slug: "kiroku",
    title: "学校に出す記録のひな形",
    who: "家で学ぶ生徒と保護者に",
    lead: "家などで学んだ日を、生徒が書きこんで学校に出す記録用紙。保護者の確認欄つき。",
  },
] as const;

export type SenseiSlug = (typeof SENSEI_DOCS)[number]["slug"];

export const senseiHref = (slug: SenseiSlug) => `${SENSEI_HOME}/${slug}`;

export function getSenseiDoc(slug: string) {
  return SENSEI_DOCS.find((d) => d.slug === slug) ?? null;
}
