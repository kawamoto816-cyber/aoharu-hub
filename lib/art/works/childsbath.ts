import type { ArtWork } from "../types";

// 湯あみ（メアリー・カサット）。基本データ・解説・来歴はシカゴ美術館の公式 API（artworks/111442）で確認（2026-12-02）。作品ページは読めなかった。
// 1893年・油彩・カンヴァス・101.3×67.3cm・左下の床に青で署名・ロバート・A・ウォラー基金（1910.2）・
// 解説：世話をする女性のほおが子の肩にふれ、子の手が女性のひざにのる、親密な場面・カサットは1890年のパリの大きな日本版画展に心を奪われ、日本風の色版画をつくり、それをほかの画材にも広げた・
// この絵はその成果で、平らな画面、装飾的な模様、明るい色・フランスの最初の印象派の仲間とともに出品した唯一のアメリカ人・日本の木版画から学んだ切り取った形、大胆な模様、輪郭線。
// 来歴：1893年11月デュラン＝リュエル（パリ）へ・1894年ハリス・ウィットモア・1899年デュラン＝リュエル（ニューヨーク）・1910年シカゴ美術館が購入。1893年11〜12月のデュラン＝リュエルのカサット展に「子どもの身づくろい」の題で出品。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：クリスティーズ（ニューヨーク）2022年10月「桟敷席で右を見る若い女性」750万ドル（Apollo は、それまでのカサットの記録を620万ドル（1998年）とし、この結果を「記録」と伝えた。手数料の有無は書かれていない）。
// 画像は Wikimedia Commons（シカゴ美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const CHILDSBATH: ArtWork = {
  id: "childsbath",
  group: "seiyo",
  title: "湯あみ",
  artist: "メアリー・カサット",
  hitokoto:
    "子の足を洗う女性と、ひざに手をのせる子。日本の版画に学んだ模様と線で描いた、親密なひととき。",
  data: [
    ["制作", "1893年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦101.3×横67.3cm"],
    ["所蔵", "シカゴ美術館"],
  ],
  image: {
    src: "/media/art/childsbath.jpg",
    width: 790,
    height: 1200,
    alt: "しま模様の服の女性が、ひざに座らせた幼い子の足を洗面器で洗う。手前に花柄の水差し、床に模様の絨毯",
    credit: {
      via: "Wikimedia Commons（シカゴ美術館 オープンアクセス）",
      author: "メアリー・カサット",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Mary_Cassatt_-_The_Child's_Bath_-_1910.2_-_Art_Institute_of_Chicago.jpg",
    },
  },
  official: {
    label: "シカゴ美術館「The Child's Bath」",
    url: "https://www.artic.edu/artworks/111442",
  },
  points: [
    {
      title: "ふれあう体",
      body: "女性のほおは子の肩にふれ、子の手は女性のひざにのっています。2人の視線は、いっしょに足元の洗面器へ。親密なひとときが描かれています。",
      kata: ["order", "words"],
    },
    {
      title: "日本の版画から",
      body: "平らな画面、しま模様の服や絨毯の装飾的な模様、くっきりした輪郭線。カサットは日本の木版画から、こうした描き方を学びました。",
      kata: ["style", "compare"],
    },
    {
      title: "見下ろす視点",
      body: "2人を少し上から見下ろし、床と絨毯が画面の下半分に広がっています。切り取った形も、日本の版画から学んだものです。",
      kata: ["comp", "style"],
    },
  ],
  stories: [
    {
      title: "1890年の日本版画展",
      body: "カサットは1890年、パリで開かれた大きな日本版画の展覧会に心を奪われました。日本風の色版画をつくり、その方法を油彩にも広げました。この絵はその成果です。",
    },
    {
      title: "印象派のただ1人のアメリカ人",
      body: "カサットは、フランスの最初の印象派の仲間とともに出品した、ただ1人のアメリカ人でした。",
    },
    {
      title: "パリからシカゴへ",
      body: "1893年にパリの画商デュラン＝リュエルの店でカサットの個展に出品され、その後アメリカの収集家の手をへて、1910年にシカゴ美術館が購入しました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "日本の版画の平面と模様を、油彩に取り入れた",
    },
    { key: "技術", score: 4, why: "模様と線で、親密な場面を組み立てる" },
    { key: "希少性", score: 4, why: "カサットの、母と子を描いた大きな油彩" },
    { key: "物語", score: 4, why: "日本版画展に学んだ成果" },
    { key: "影響", score: 4, why: "日本の版画に学んだ西洋の画家の例" },
  ],
  price: {
    anchor: {
      title: "桟敷席で右を見る若い女性",
      artist: "メアリー・カサット",
      sale: "2022年10月、クリスティーズ（ニューヨーク）",
      year: 2022,
      usd: 7_500_000,
      usdLabel: "約750万ドル（記事の金額。手数料の有無は書かれていない）",
      source: {
        label:
          "Apollo「Auction highlights – Mary Cassatt gives a star turn in New York」（2022年。それまでの記録を620万ドルとし、この結果を記録と報道）",
        url: "https://apollo-magazine.com/auction-highlights-mary-cassatt-gives-a-star-turn-in-new-york/",
      },
      rule: "① 同じ作者の作品。カサットの落札最高額（2022年時点）",
      scoreTotal: 14,
      scoreWhy: "革新性3・技術3・希少性3・物語3・影響2",
      views: 13_585,
      viewsNote:
        "基準の作品の記事がないため、作者「メアリー・カサット」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの日本語版 Wikipedia の記事が見つからないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "boating",
      text: "カサットが購入をすすめたマネの絵。2人とも日本の版画の構図を取り入れています。",
    },
    {
      id: "wave",
      text: "西洋の画家たちが学んだ日本の木版画。平らな色と線を見くらべましょう。",
    },
  ],
  kata: ["order", "words", "style", "compare", "comp"],
  quiz: [
    {
      q: "カサットがこの描き方を学ぶきっかけになったのは、何の展覧会ですか。",
      a: "1890年のパリの日本版画展",
      why: "日本風の色版画をつくり、油彩にも広げた。",
    },
    {
      q: "カサットは、印象派の仲間とともに出品した、ただ1人の何人でしたか。",
      a: "アメリカ人",
      why: "フランスの最初の印象派の仲間と出品した。",
    },
    {
      q: "この絵がいま所蔵されている美術館はどこですか。",
      a: "シカゴ美術館",
      why: "1910年に購入した。",
    },
  ],
  sources: [
    {
      label: "シカゴ美術館 公式 API（artworks/111442、解説・来歴・展覧会歴）",
      url: "https://api.artic.edu/api/v1/artworks/111442",
    },
    {
      label: "シカゴ美術館「The Child's Bath」（作品ページ）",
      url: "https://www.artic.edu/artworks/111442",
    },
  ],
  checkedAt: "2026-12-02",
};
