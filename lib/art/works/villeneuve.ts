import type { ArtWork } from "../types";

// ヴィルヌーヴ＝ラ＝ガレンヌの橋（アルフレッド・シスレー）。基本データはメトロポリタン美術館の公式 API（objects/437680）、内容は作品ページで確認（2026-12-02）。
// 1872年・油彩・カンヴァス・49.5×65.4cm・1964年ヘンリー・イッテルソン・ジュニア夫妻寄贈（64.287）・
// 作品ページ：1844年に造られた鋳鉄と石の吊り橋で、ヴィルヌーヴ＝ラ＝ガレンヌ村とパリ郊外のサン＝ドニを結ぶ・近くから劇的な角度で描く・
// 新しく造られた最新の橋は近代のしるしで、1870年代〜80年代初めのシスレーの絵にいくつも登場・セーヌ川と岸辺の行楽客で場面ににぎわい・
// 明るい色の平らな筆づかいで、水面の日の光のうつろう効果を表す・シスレーは1839年、パリに住みはじめたイギリス人の両親のもとに生まれ、ほぼ一生をフランスで過ごしたが、フランス国籍はとれなかった。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：2025年10月15日、クリスティーズ（ロンドン）「夏のモレ＝シュル＝ロワンの橋」（1888年）259万ドル（194万ポンド）。HENI の記事。記録とは書かれていない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const VILLENEUVE: ArtWork = {
  id: "villeneuve",
  group: "seiyo",
  title: "ヴィルヌーヴ＝ラ＝ガレンヌの橋",
  artist: "アルフレッド・シスレー",
  hitokoto:
    "青空の下、川にかかる新しい吊り橋。水面にゆれる日の光を、明るい色の筆づかいでとらえた印象派の風景。",
  data: [
    ["制作", "1872年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦49.5×横65.4cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/villeneuve.jpg",
    width: 1400,
    height: 1070,
    alt: "青空と白い雲の下、左から斜めに川へのびる吊り橋。対岸に白い家々と木、川には小舟と人々。水面に光がゆれる",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "アルフレッド・シスレー",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:The_Bridge_at_Villeneuve-la-Garenne_MET_DT1040.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「The Bridge at Villeneuve-la-Garenne」",
    url: "https://www.metmuseum.org/en/art/collection/search/437680",
  },
  points: [
    {
      title: "斜めにのびる橋",
      body: "橋を近くから、斜めの角度で大胆に描いています。画面の左から奥へのびる橋が、見る人の目を対岸へ運びます。",
      kata: ["comp", "order"],
    },
    {
      title: "水面の光",
      body: "明るい色を平らな筆づかいで置き、水面にゆれる日の光のうつろう様子を表しています。近くで見ると、短い筆のあとが見えます。",
      kata: ["style"],
    },
    {
      title: "川辺の行楽客",
      body: "セーヌ川には小舟、岸辺には人々。休日を楽しむ人たちを描きこんで、場面ににぎわいを加えています。",
      kata: ["icon", "place"],
    },
  ],
  stories: [
    {
      title: "近代のしるしの橋",
      body: "この橋は1844年に鋳鉄と石で造られた吊り橋で、ヴィルヌーヴ＝ラ＝ガレンヌ村とパリ郊外のサン＝ドニを結んでいました。新しく造られた最新の橋は近代のしるしとして、1870年代のシスレーの絵にいくつも登場します。",
    },
    {
      title: "フランスに住んだイギリス人",
      body: "シスレーは1839年、パリに住みはじめたばかりのイギリス人の両親のもとに生まれました。ほぼ一生をフランスで過ごしましたが、フランス国籍をとることはできませんでした。",
    },
    {
      title: "もう1つの橋",
      body: "シスレーは1888年にも橋を描いています。その「夏のモレ＝シュル＝ロワンの橋」は、2025年にロンドンのオークションで売れています。1872年と1888年の橋を比べてみるのもおもしろいでしょう。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "新しい橋という近代の風景を、明るい色で描いた",
    },
    { key: "技術", score: 4, why: "平らな筆づかいで、水面の光を表す" },
    { key: "希少性", score: 3, why: "橋を描いた作品はいくつもある" },
    { key: "物語", score: 3, why: "近代の橋と、国籍の話がある" },
    { key: "影響", score: 3, why: "印象派の風景画家の1870年代の作品" },
  ],
  price: {
    anchor: {
      title: "夏のモレ＝シュル＝ロワンの橋",
      artist: "アルフレッド・シスレー",
      sale: "2025年10月、クリスティーズ（ロンドン）。194万ポンド",
      year: 2025,
      usd: 2_590_000,
      usdLabel: "約259万ドル（記事の金額）",
      source: {
        label:
          "HENI「Alfred Sisley Work Sells for $2.59m to Deliver a 2% Annualized Return」",
        url: "https://heni.com/news/article/alfred-sisley-le-pont-de-moret-sur-loing-en-ete-2025-10-15-18-30-00-00-00",
      },
      rule: "① 同じ作者の作品。シスレーの絵画の、近年の落札例（同じ橋の主題）",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術4・希少性3・物語2・影響3",
      views: 28_487,
      viewsNote:
        "基準の作品の記事がないため、作者「アルフレッド・シスレー」の記事でくらべた",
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
      id: "montmartre",
      text: "同じ印象派の仲間ピサロ。郊外の川辺の光と、パリの大通りの光を比べましょう。",
    },
    {
      id: "pirna",
      text: "どちらも実在の町を描いた風景。18世紀のベッロットのくっきりした光と、19世紀のシスレーのゆれる光です。",
    },
  ],
  kata: ["comp", "order", "style", "icon", "place"],
  quiz: [
    {
      q: "この橋は、何でできた、どんな形の橋ですか。",
      a: "鋳鉄と石でできた吊り橋",
      why: "1844年に造られた。",
    },
    {
      q: "シスレーは、水面の日の光をどのように表しましたか。",
      a: "明るい色の平らな筆づかい",
      why: "うつろう光の効果を表した。",
    },
    {
      q: "シスレーの両親は、どこの国の人でしたか。",
      a: "イギリス",
      why: "シスレーはフランスで暮らしたが、フランス国籍はとれなかった。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「The Bridge at Villeneuve-la-Garenne」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/437680",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437680）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437680",
    },
  ],
  checkedAt: "2026-12-02",
};
