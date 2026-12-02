import type { ArtWork } from "../types";

// 子牛の乳離れ（ローザ・ボヌール）。基本データはメトロポリタン美術館の公式 API（objects/435703）、内容は作品ページで確認（2026-12-02）。
// 1879年・油彩・カンヴァス・65.1×81.3cm・1887年キャサリン・ロリラード・ウルフ遺贈（87.15.109）・展示されていない・API のタグ：牛・
// 作品ページ：場面はおそらくピレネー山脈の高地の牧草地・ボヌールは1850年にそこへ旅し、たくさんの習作を持ち帰って、生涯を通じて使った。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。基準は horsefair.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const CALVES: ArtWork = {
  id: "calves",
  group: "seiyo",
  title: "子牛の乳離れ",
  artist: "ローザ・ボヌール",
  hitokoto:
    "遠くにけわしい山なみ、柵のそばに集まる子牛たち。動物を描いた画家が、山の牧草地で集めた習作から生まれた一枚。",
  data: [
    ["制作", "1879年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦65.1×横81.3cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/calves.jpg",
    width: 1400,
    height: 1134,
    alt: "遠くに岩山がつらなる高原。木の柵のそばに、茶色の子牛たちと角のある牛。右手前に寝そべる子牛",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ローザ・ボヌール",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Weaning_the_Calves_MET_DT2579.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Weaning the Calves」",
    url: "https://www.metmuseum.org/en/art/collection/search/435703",
  },
  points: [
    {
      title: "柵のそばの子牛",
      body: "木の柵のまわりに、子牛たちが集まっています。題の「乳離れ」は、子牛が母牛の乳を飲むのをやめていくことです。1頭ずつ、向きや姿勢がちがうのを見てみましょう。",
      kata: ["icon", "comp"],
    },
    {
      title: "山の牧草地",
      body: "遠くにはけわしい岩山。美術館は、この場所はおそらくピレネー山脈の高い牧草地だろうと説明しています。",
      kata: ["place"],
    },
    {
      title: "毛並みと光",
      body: "子牛の茶色い毛並みに注目しましょう。1頭ずつ、毛の色や体つきがちがいます。",
      kata: ["style"],
    },
  ],
  stories: [
    {
      title: "ピレネーへの旅",
      body: "ボヌールは1850年にピレネー山脈へ旅し、たくさんの習作（下絵）を持ち帰りました。そして生涯を通じて、その習作を絵に使いました。この絵は、旅から30年近くあとの作品です。",
    },
    {
      title: "動物の画家",
      body: "ボヌールは、馬や牛など動物を描いた画家です。メトロポリタン美術館には、大作「馬市」もあります。",
    },
    {
      title: "1887年の遺贈",
      body: "この絵は1887年、キャサリン・ロリラード・ウルフの遺贈でメトロポリタン美術館に入りました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 2,
      why: "旅の習作をもとに、山の動物を描いた",
    },
    { key: "技術", score: 4, why: "子牛の毛並みと体のつくり" },
    { key: "希少性", score: 3, why: "動物画家の中くらいの大きさの1点" },
    { key: "物語", score: 3, why: "30年近く前の旅の習作から" },
    { key: "影響", score: 3, why: "19世紀の動物画の1点" },
  ],
  price: {
    anchor: {
      title: "バイソンの移動",
      artist: "ローザ・ボヌール",
      sale: "2019年、アメリカでの売り立て",
      year: 2019,
      usd: 773_500,
      usdLabel: "約77万ドル（記事の金額。手数料の有無は書かれていない）",
      source: {
        label: "Gazette Drouot（ボヌールの市場についての記事。記録として紹介）",
        url: "https://gazette-drouot.com/en/article/art-market-overview-rosa-bonheur-a-winning-bicentenary/33305",
      },
      rule: "① 同じ作者の作品。ボヌールの落札最高額（記事の時点）",
      scoreTotal: 13,
      scoreWhy: "革新性2・技術4・希少性3・物語2・影響2",
      views: 2_398,
      viewsNote:
        "基準の作品の記事がないため、作者「ローザ・ボヌール」の記事でくらべた",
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
      id: "horsefair",
      text: "同じボヌールの大作。横5メートルの馬の群れと、山の牧草地の子牛たちを比べましょう。",
    },
    {
      id: "haystacks",
      text: "同じ19世紀フランスの、動物のいる田園。ミレーの羊と、ボヌールの子牛です。",
    },
  ],
  kata: ["icon", "comp", "place", "style"],
  quiz: [
    {
      q: "この絵の場所は、おそらくどこの山の牧草地ですか。",
      a: "ピレネー山脈",
      why: "ボヌールは1850年にそこへ旅した。",
    },
    {
      q: "ボヌールは、旅から持ち帰った習作をどう使いましたか。",
      a: "生涯を通じて絵に使った",
      why: "この絵は旅から30年近くあとの作品。",
    },
    {
      q: "題の「乳離れ」とは、どういう意味ですか。",
      a: "子牛が母牛の乳を飲むのをやめていくこと",
      why: "子牛たちが柵のそばに集まっている。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Weaning the Calves」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/435703",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/435703）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/435703",
    },
  ],
  checkedAt: "2026-12-02",
};
