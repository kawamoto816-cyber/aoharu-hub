import type { ArtWork } from "../types";

// ウォリック城（カナレット）。基本データはメトロポリタン美術館の公式 API（objects/438106）、内容は作品ページで確認（2026-12-02）。
// 1748年・油彩・カンヴァス・42.9×71.8cm・2019年チャールズ・ライツマン夫人遺贈（2019.141.7）・API のタグ：城、橋、釣り、川・
// 作品ページ：戦争でヴェネツィアを訪れるイギリスの客が減ったため、カナレットはイギリスへ渡り9年間住んだ・この絵はその時期のもの・バーミンガムから約20マイルのノルマン時代の城・
// 城の持ち主で、カナレットの大切なイギリスの注文主の1人、ブルック卿フランシス・グレヴィル（のちの初代ウォリック伯）が注文した何点かの絵と素描の1つ・
// ページの説明文：イングランドのウェスト・ミッドランズ、南から見た眺め、左にエイヴォン川の小島キャッスル・メドウへ渡る2つの橋、右はしにずっと大きな3つめの橋。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。基準は sanmarco.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const WARWICK: ArtWork = {
  id: "warwick",
  group: "seiyo",
  title: "ウォリック城",
  artist: "カナレット",
  hitokoto:
    "ヴェネツィアの景色で知られた画家が、イギリスで描いた古い城。お客を追って海を渡った画家の、9年間の1枚。",
  data: [
    ["制作", "1748年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦42.9×横71.8cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/warwick.jpg",
    width: 1400,
    height: 847,
    alt: "青空の下、緑の芝生の向こうに横に長い石の城と高い塔。左に小さな橋と丘、右はしに町の家並み。手前に散歩する人々",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "カナレット",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Canaletto_(Giovanni_Antonio_Canal)_-_Warwick_Castle_-_2019.141.7_-_Metropolitan_Museum_of_Art.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Warwick Castle」",
    url: "https://www.metmuseum.org/en/art/collection/search/438106",
  },
  points: [
    {
      title: "南から見た城",
      body: "城を南から見た眺めです。横に長くのびる石の城と、右の高い塔。左には、川の小島へ渡る橋が見えます。",
      kata: ["place", "comp"],
    },
    {
      title: "3つの橋",
      body: "左に2つの橋、右はしにはもっと大きな3つめの橋。エイヴォン川をはさんだ地形を、橋を手がかりに読みとってみましょう。",
      kata: ["place", "order"],
    },
    {
      title: "芝生の人々",
      body: "手前の芝生には、散歩したり休んだりする小さな人々。城の大きさが、人と比べるとよくわかります。",
      kata: ["icon", "comp"],
    },
  ],
  stories: [
    {
      title: "イギリスへ渡った画家",
      body: "戦争のためにヴェネツィアを訪れるイギリスの客が減ると、カナレットはイギリスへ渡り、9年間住みました。この絵はそのころの作品です。",
    },
    {
      title: "城の持ち主の注文",
      body: "この絵は、城の持ち主で、カナレットの大切なイギリスの注文主の1人だったブルック卿（のちの初代ウォリック伯）が注文した、何点かの絵と素描の1つです。",
    },
    {
      title: "ノルマン時代の城",
      body: "ウォリック城は、イングランドのバーミンガムから約20マイル（30キロほど）の、ノルマン時代にさかのぼる城です。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "イギリスの城と川を、細かな景色の絵にした",
    },
    { key: "技術", score: 4, why: "城の石と、川と芝生の細かな描写" },
    { key: "希少性", score: 4, why: "イギリス時代の、城の持ち主の注文作" },
    { key: "物語", score: 4, why: "お客を追ってイギリスへ渡った画家" },
    { key: "影響", score: 3, why: "イギリスの景色を描いたカナレットの1点" },
  ],
  price: {
    anchor: {
      title: "昇天祭の日、ブチントーロの帰還",
      artist: "カナレット",
      sale: "2025年7月、クリスティーズ（ロンドン）。手数料込み3,190万ポンド",
      year: 2025,
      usd: 43_810_000,
      usdLabel: "約4,381万ドル（HENI のドル換算）",
      source: {
        label:
          "The Art Newspaper（2025年7月1日。カナレットの新しい世界記録と報道。ドル換算は HENI「Canaletto's Auction Record Jumps 51%」）",
        url: "https://www.theartnewspaper.com/2025/07/01/canaletto-painting-of-venice-sells-for-record-%C2%A3319m",
      },
      rule: "① 同じ作者の作品。カナレットの落札最高額（2025年時点）",
      scoreTotal: 16,
      scoreWhy: "革新性3・技術5・希少性3・物語3・影響2",
      views: 7_319,
      viewsNote:
        "基準の作品の記事がないため、作者「カナレット」の記事でくらべた",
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
      id: "sanmarco",
      text: "同じカナレットの、ヴェネツィアのサン・マルコ広場。ヴェネツィアの景色と、イギリスの城の景色を比べましょう。",
    },
    {
      id: "pirna",
      text: "カナレットの甥ベッロットが、ドイツの町を描いた絵。2人とも、外国で町や城を描きました。",
    },
  ],
  kata: ["place", "comp", "order", "icon"],
  quiz: [
    {
      q: "カナレットがイギリスへ渡ったのは、なぜですか。",
      a: "戦争でヴェネツィアを訪れるイギリスの客が減ったため",
      why: "イギリスに9年間住んだ。",
    },
    {
      q: "この絵を注文したのは、だれですか。",
      a: "城の持ち主ブルック卿（のちの初代ウォリック伯）",
      why: "カナレットの大切なイギリスの注文主の1人。",
    },
    {
      q: "城の近くを流れる川の名前は何ですか。",
      a: "エイヴォン川",
      why: "川の小島へ渡る橋が描かれている。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Warwick Castle」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/438106",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/438106）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/438106",
    },
  ],
  checkedAt: "2026-12-02",
};
