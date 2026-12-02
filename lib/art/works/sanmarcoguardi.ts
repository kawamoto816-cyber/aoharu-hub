import type { ArtWork } from "../types";

// サン・マルコ広場（グアルディ）。基本データはメトロポリタン美術館の公式 API（objects/436597）、内容は作品ページで確認（2026-12-02）。
// 1760年代後半・油彩・カンヴァス・68.9×85.7cm・1950年メアリー・スティルマン・ハークネス遺贈（50.145.21）・
// 作品ページ：40年前に描かれたカナレットの同じ場所の絵（同館435839）と比べられる・グアルディの描き方はずっとゆるやかで、広場・石畳・建物の正面の幾何学的な秩序にあまりしたがわない・
// 右下の男が運ぶ小さな絵に自分の名前を書きこむ、遊び心のあるだまし絵の工夫・その小さな絵には、この広場の眺めにはない運河のゴンドラと波立つ水が描かれているようだ・
// グアルディは小貴族の家に生まれた3人兄弟の画家の1人で、若くして兄ジョヴァンニ・アントニオの工房に入った。
// 音声ガイドなし。日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：サザビーズ（ロンドン）2011年7月「リアルト橋の眺め」2,669万7,250ポンド（4,280万ドル。ArtFixDaily がグアルディの最高額と報道。手数料の有無は書かれていない）。CPI 2011 は US Inflation Calculator の表の年平均 224.939。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const SANMARCOGUARDI: ArtWork = {
  id: "sanmarcoguardi",
  group: "seiyo",
  title: "サン・マルコ広場（グアルディ）",
  artist: "フランチェスコ・グアルディ",
  hitokoto:
    "カナレットと同じ広場を、40年後にゆるやかな筆で。右下の男が運ぶ小さな絵に、画家の名前が隠れている。",
  data: [
    ["制作", "1760年代後半"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦68.9×横85.7cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/sanmarcoguardi.jpg",
    width: 1400,
    height: 1117,
    alt: "広い空の下のサン・マルコ広場。中央に高い鐘楼、奥に聖堂、右に長い回廊の建物。手前に人々がまばらに歩く",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "フランチェスコ・グアルディ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Piazza_San_Marco_MET_DT1384.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Piazza San Marco」（グアルディ）",
    url: "https://www.metmuseum.org/en/art/collection/search/436597",
  },
  points: [
    {
      title: "カナレットと比べる",
      body: "同じ美術館には、40年前にカナレットが描いた同じ広場の絵があります。グアルディの描き方はずっとゆるやかで、石畳や建物の正面の幾何学的な正確さにあまりこだわっていません。",
      kata: ["compare", "style"],
    },
    {
      title: "小さな絵の中の名前",
      body: "右下の男が運んでいる小さな絵に、グアルディは自分の名前を書きこみました。絵の中の絵に署名する、遊び心のある工夫です。",
      kata: ["order", "words"],
    },
    {
      title: "ここにない運河",
      body: "その小さな絵には、運河のゴンドラと波立つ水が描かれているようです。この広場の眺めには見えない、ヴェネツィアの運河が、小さな絵の中に入っています。",
      kata: ["icon", "place"],
    },
  ],
  stories: [
    {
      title: "3人兄弟の画家",
      body: "グアルディはヴェネツィアの小貴族の家に生まれた、3人兄弟の画家の1人です。若くして兄ジョヴァンニ・アントニオの工房に入りました。",
    },
    {
      title: "40年後の同じ広場",
      body: "カナレットがこの広場を描いてから約40年。同じ場所を、グアルディはまったく違う筆づかいで描きました。",
    },
    {
      title: "ニューヨークへ",
      body: "1950年、メアリー・スティルマン・ハークネスの遺贈でメトロポリタン美術館に入りました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "幾何学的な正確さにこだわらず、ゆるやかな筆で描いた",
    },
    { key: "技術", score: 4, why: "ゆるやかな筆づかいで人々と建物を描く" },
    { key: "希少性", score: 3, why: "ヴェネツィアの景観画の1点" },
    { key: "物語", score: 4, why: "絵の中の小さな絵に署名した工夫" },
    { key: "影響", score: 3, why: "カナレットと並べて比べられる景観画" },
  ],
  price: {
    anchor: {
      title: "リアルト橋の眺め",
      artist: "フランチェスコ・グアルディ",
      sale: "2011年7月、サザビーズ（ロンドン）。2,669万7,250ポンド",
      year: 2011,
      usd: 42_800_000,
      usdLabel: "約4,280万ドル（記事のドル換算。手数料の有無は書かれていない）",
      source: {
        label:
          "ArtFixDaily「Guardi fetches record $43m at London auction」（2011年。グアルディの最高額と報道）",
        url: "https://artfixdaily.com/news_feed/2011/07/11/5927-guardi-fetches-record-43m-at-london-auction",
      },
      rule: "① 同じ作者の作品。グアルディの落札最高額（2011年時点）",
      scoreTotal: 16,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響3",
      views: 1_345,
      viewsNote:
        "基準の作品の記事がないため、作者「フランチェスコ・グアルディ」の記事でくらべた",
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
      text: "40年前にカナレットが描いた同じ広場。正確な線と、ゆるやかな筆を並べて比べましょう。",
    },
    {
      id: "montmartre",
      text: "都会の広い通りや広場と行き交う人々。18世紀のヴェネツィアと19世紀のパリです。",
    },
  ],
  kata: ["compare", "style", "order", "words", "icon"],
  quiz: [
    {
      q: "グアルディは、自分の名前を絵のどこに書きこみましたか。",
      a: "右下の男が運ぶ小さな絵の中",
      why: "遊び心のあるだまし絵の工夫。",
    },
    {
      q: "同じ美術館で、この絵と比べられる40年前の同じ広場の絵を描いた画家はだれですか。",
      a: "カナレット",
      why: "グアルディの描き方はずっとゆるやか。",
    },
    {
      q: "グアルディが若くして入った工房は、だれのものですか。",
      a: "兄ジョヴァンニ・アントニオ",
      why: "3人兄弟の画家の1人だった。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Piazza San Marco」（グアルディ、作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/436597",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/436597）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436597",
    },
  ],
  checkedAt: "2026-12-02",
};
