import type { ArtWork } from "../types";

// サーカスの客寄せ（スーラ）。基本データはメトロポリタン美術館の公式 API（objects/437654）、内容は同館の作品ページで確認（2026-12-02）。
// 1887〜88年・油彩・カンヴァス・99.7×149.9cm・1960年スティーヴン・C・クラーク遺贈（61.101.17）・1888年のアンデパンダン展に、夜の屋外で人工の光の本作と、昼の屋内の「ポーズする女たち」（バーンズ財団）を出して描き方の幅を示した・
// スーラ初の夜景で、初めて大衆の娯楽を描いた絵・1887年春、パリ東部ナシオン広場のあたりで開かれた「パン・デピス（ジンジャーブレッド）市」での、コルヴィ・サーカスの客寄せ（パラード）・
// テントの外で無料で見せ、通りがかりの人に切符を買わせる・右端の客は切符売り場への階段に並ぶ・スーラの短い生涯の主要な人物画6点の一つ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則（基準は jatte.ts と同じ）。

export const PARADE: ArtWork = {
  id: "parade",
  group: "seiyo",
  title: "サーカスの客寄せ（パラード）",
  artist: "ジョルジュ・スーラ",
  hitokoto:
    "夜の市の、サーカスの呼び込み。スーラが初めて描いた夜の絵は、点でできた人工の光の世界。",
  data: [
    ["制作", "1887〜88年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦99.7×横149.9cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/parade.jpg",
    width: 1400,
    height: 936,
    alt: "夜の舞台の前に演奏者たちが並び、中央にとがった帽子の人物が立つ。上に明かりが並び、手前に観客の頭",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ジョルジュ・スーラ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Circus_Sideshow_(Parade_de_cirque)_MET_DP375450_cropped.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Circus Sideshow (Parade de cirque)」",
    url: "https://www.metmuseum.org/en/art/collection/search/437654",
  },
  points: [
    {
      title: "夜の人工の光",
      body: "スーラが初めて描いた夜の景色です。上に並ぶ明かりなど、太陽ではない人工の光が、色の点でどう表されているか見てみましょう。",
      kata: ["light", "color"],
    },
    {
      title: "無料の呼び込み",
      body: "「パラード」は、サーカスのテントの外で無料で見せる出し物。通りがかりの人を誘って、切符を買わせるためのものです。手前の観客と舞台の上の人たちを見くらべましょう。",
      kata: ["place", "order"],
    },
    {
      title: "階段に並ぶ人",
      body: "右はしの人たちは、切符売り場へ続く階段に並んでいます。画面のどこに描かれているか探してみましょう。",
      kata: ["comp", "order"],
    },
  ],
  stories: [
    {
      title: "パリの「パン・デピス市」",
      body: "描かれたのは、1887年の春、パリ東部のナシオン広場のあたりで開かれた「パン・デピス（ジンジャーブレッド）市」に来ていた、コルヴィ・サーカスの客寄せです。",
    },
    {
      title: "昼と夜の2枚",
      body: "1888年の展覧会に、スーラはこの夜の屋外の絵と、昼の光の室内を描いた「ポーズする女たち」を並べて出し、自分の描き方の幅を見せました。",
    },
    {
      title: "6点の大作の一つ",
      body: "31歳で亡くなったスーラの短い画業のなかで、この絵は主要な人物画6点のうちの一つです。初めて大衆の娯楽を描いた絵でもあります。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "点描で、夜の人工の光を描いた",
    },
    { key: "技術", score: 5, why: "暗い画面を、色の点で組み立てる" },
    { key: "希少性", score: 5, why: "スーラの主要な人物画6点の一つ" },
    { key: "物語", score: 4, why: "パリの市とサーカスの呼び込み" },
    {
      key: "影響",
      score: 4,
      why: "スーラの夜の絵の代表として知られる",
    },
  ],
  price: {
    anchor: {
      title: "ポーズする女たち（小さい版）",
      artist: "ジョルジュ・スーラ",
      sale: "2022年11月、クリスティーズ（ニューヨーク）",
      year: 2022,
      usd: 149_200_000,
      usdLabel: "約1億4,920万ドル（手数料こみ）",
      source: {
        label:
          "The Art Newspaper（2022年11月10日、Paul Allen コレクションの売却）・HENI「The Small Painting That Set Seurat's Auction Record」",
        url: "https://theartnewspaper.com/2022/11/10/paul-allen-evening-sale-christies-record-1-5-billion",
      },
      rule: "① 同じ作者の作品。スーラの落札最高額（2022年時点。グランド・ジャットと同じ基準）",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響2",
      views: 32_485,
      viewsNote:
        "基準の作品の記事がないため、作者「ジョルジュ・スーラ」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "jatte",
      text: "同じスーラの代表作。日曜の昼の川辺と、夜の市のサーカスです。光のちがいを比べましょう。",
    },
    {
      id: "cards",
      text: "同じスティーヴン・C・クラークの遺贈で、同じ美術館にある絵。じっと動かない人々の描き方を比べましょう。",
    },
  ],
  kata: ["light", "color", "place", "order", "comp"],
  quiz: [
    {
      q: "サーカスのテントの外で、無料で見せる客寄せの出し物を何といいますか。",
      a: "パラード",
      why: "通りがかりの人に切符を買わせるためのもの。",
    },
    {
      q: "この絵は、スーラにとってどんな「初めて」の絵ですか。",
      a: "初めての夜景（初めて大衆の娯楽を描いた絵）",
      why: "人工の光の夜の屋外を描いた。",
    },
    {
      q: "1888年の展覧会で、この絵と並べて出された昼の室内の絵は何ですか。",
      a: "ポーズする女たち",
      why: "昼と夜の2枚で、描き方の幅を見せた。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Circus Sideshow (Parade de cirque)」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/437654",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437654）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437654",
    },
  ],
  checkedAt: "2026-12-02",
};
