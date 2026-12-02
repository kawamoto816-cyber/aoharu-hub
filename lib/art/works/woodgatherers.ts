import type { ArtWork } from "../types";

// 田舎の子どもたち（たきぎ拾い）（トマス・ゲインズバラ）。基本データはメトロポリタン美術館の公式 API（objects/436440）、内容は作品ページと音声ガイド（5235）で確認（2026-12-02）。
// 1787年・油彩・カンヴァス・147.6×120.3cm・1950年メアリー・スティルマン・ハークネス遺贈（50.145.17）・
// 作品ページ：18世紀の裕福な収集家は、貧しい子どもを理想化し感傷的に描いた「ファンシー・ピクチャー」を好んだ・アトリエを訪れた人が3人の子を "charming little objects" とよんだ・
// たきぎの束を持って座る物思いの少年のモデルは、ゲインズバラの娘が養子にしようと考えた地元の少年ジャック・ヒルと考えられている・
// 音声ガイド5235（社会学者アネット・ラロー、学芸員アダム・イーカー）：当時の貧しい子にしては健康そうで、理想化された選びとった姿・はだしなど服装に貧しさのしるし（靴はとても高価だった）・
// かつて初代カーナーヴォン伯爵（ハイクレア城）が所有・モデルは実在の子で、おそらくお金をもらってポーズをとった。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：2019年7月3日、サザビーズ（ロンドン）「早朝、市場へ」1,000万ドル、ゲインズバラの最高額（Art & Object）。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const WOODGATHERERS: ArtWork = {
  id: "woodgatherers",
  group: "seiyo",
  title: "田舎の子どもたち（たきぎ拾い）",
  artist: "トマス・ゲインズバラ",
  hitokoto:
    "幼い子を抱いた少女と、たきぎの束のそばに座る少年。お金持ちが好んだ「やさしく描かれた貧しさ」の絵。",
  data: [
    ["制作", "1787年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦147.6×横120.3cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/woodgatherers.jpg",
    width: 981,
    height: 1200,
    alt: "暗い木立と雲の下、黒髪の少女が金髪の幼い子を抱いて立つ。幼い子は右を指さす。左下に、はだしの少年が座っている",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "トマス・ゲインズバラ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Cottage_Children_(The_Wood_Gatherers)_MET_DP169640.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Cottage Children (The Wood Gatherers)」",
    url: "https://www.metmuseum.org/en/art/collection/search/436440",
  },
  points: [
    {
      title: "はだしの足",
      body: "子どもたちの足もとを見てみましょう。靴をはいていません。当時、靴はとても高価でした。服装やはだしが、貧しい家の子であることを示しています。",
      kata: ["icon", "sym"],
    },
    {
      title: "健康そうな顔",
      body: "でも、子どもたちはふっくらとして健康そうです。美術館の音声ガイドでは、当時の貧しい子どもにしては元気すぎる、理想化された姿だと話しています。",
      kata: ["style", "compare"],
    },
    {
      title: "物思いの少年",
      body: "左下でたきぎの束のそばに座る少年。モデルは、ゲインズバラの娘が養子にしようと考えた地元の少年ジャック・ヒルだったと考えられています。",
      kata: ["icon", "comp"],
    },
  ],
  stories: [
    {
      title: "「ファンシー・ピクチャー」",
      body: "18世紀の裕福な収集家は、貧しい子どもをやさしく、感傷的に描いた「ファンシー・ピクチャー」を好みました。この絵もその1つです。本当の暮らしの苦しさは、えらんで描かれていません。",
    },
    {
      title: "「かわいらしい小さなものたち」",
      body: "ゲインズバラのアトリエを訪れた人は、この3人の子を「かわいらしい小さなものたち」とよびました。見る人がどんな目で子どもたちを見ていたのかが、この言葉からわかります。",
    },
    {
      title: "本当にいた子どもたち",
      body: "モデルの子どもたちは実在し、おそらくお金をもらってポーズをとったと考えられています。絵はのちに初代カーナーヴォン伯爵（ハイクレア城）が持っていました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "貧しい子どもを、大きな画面の主役にした",
    },
    { key: "技術", score: 4, why: "肌や雲、木立をやわらかく描く" },
    { key: "希少性", score: 3, why: "晩年のファンシー・ピクチャーの1点" },
    { key: "物語", score: 4, why: "モデルの少年と、見る人の目の話がある" },
    { key: "影響", score: 4, why: "18世紀イギリスを代表する画家の作品" },
  ],
  price: {
    anchor: {
      title: "早朝、市場へ",
      artist: "トマス・ゲインズバラ",
      sale: "2019年7月、サザビーズ（ロンドン）",
      year: 2019,
      usd: 10_000_000,
      usdLabel: "約1,000万ドル（記事の金額）",
      source: {
        label:
          "Art & Object「Thomas Gainsborough Painting Sets New World Record for the Artist」",
        url: "https://artandobject.com/news/thomas-gainsborough-painting-sets-new-world-record-artist",
      },
      rule: "① 同じ作者の作品。ゲインズバラの落札最高額（記事の時点）",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響4",
      views: 5_477,
      viewsNote:
        "基準の作品の記事がないため、作者「トマス・ゲインズバラ」の記事でくらべた",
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
      id: "soapbubbles",
      text: "同じ18世紀の、子どもを描いた絵。シャルダンのしゃぼん玉の若者と比べましょう。",
    },
    {
      id: "salisbury",
      text: "同じメトロポリタン美術館のイギリス絵画。木と雲の描き方を、コンスタブルの風景と比べましょう。",
    },
  ],
  kata: ["icon", "sym", "style", "compare", "comp"],
  quiz: [
    {
      q: "この絵の子どもたちが貧しいことを示すしるしを1つあげましょう。",
      a: "はだし（靴をはいていない）など",
      why: "当時、靴はとても高価だった。",
    },
    {
      q: "18世紀の裕福な収集家が好んだ、貧しい子どもを感傷的に描いた絵を何とよびますか。",
      a: "ファンシー・ピクチャー",
      why: "暮らしの苦しさは、えらんで描かれていない。",
    },
    {
      q: "座っている少年のモデルと考えられているのはだれですか。",
      a: "地元の少年ジャック・ヒル",
      why: "ゲインズバラの娘が養子にしようと考えた。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Cottage Children (The Wood Gatherers)」（作品ページ・音声ガイド 5235）",
      url: "https://www.metmuseum.org/en/art/collection/search/436440",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/436440）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436440",
    },
  ],
  checkedAt: "2026-12-02",
};
