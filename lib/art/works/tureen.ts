import type { ArtWork } from "../types";

// 銀のスープ鉢（ジャン・シメオン・シャルダン）。基本データはメトロポリタン美術館の公式 API（objects/435887）、内容は作品ページで確認（2026-12-02）。
// 1728〜30年ごろ・油彩・カンヴァス・76.2×108cm・1959年フレッチャー基金で購入（59.9）・API のタグ：鳥、果物、りんご、猫、うさぎ、静物・
// 作品ページ：1728年にフランス王立アカデミーに入り、すぐに18世紀でいちばん有名な静物画家になった・この絵はその初期のもの・シャルダンと注文主は17世紀のオランダ・フランドルの美術を好み、宮廷の豪華さから離れた素朴な静物を評価した・
// 生きているものと死んだもの、生と調理済みを対比させる、念入りな形のバランス・毛皮、羽根、オレンジの皮、映りこむ銀は本物らしく見えるが、絵の具のざらついた質感を決して隠さない・
// ディドロは、シャルダンが物の「まさにその実質」を絵の具にすりこんでいるようだとほめた「あなたは筆を空気と光にひたし、カンヴァスに広げる」。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。基準は soapbubbles.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const TUREEN: ArtWork = {
  id: "tureen",
  group: "seiyo",
  title: "銀のスープ鉢",
  artist: "ジャン・シメオン・シャルダン",
  hitokoto:
    "銀のスープ鉢、うさぎと鳥、果物、そして左はしからのぞく猫。台所の一角を、空気と光ごと描いた若いシャルダンの静物画。",
  data: [
    ["制作", "1728〜30年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦76.2×横108cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/tureen.jpg",
    width: 1400,
    height: 990,
    alt: "暗い台所の石の台。右奥にふたつきの銀のスープ鉢とオレンジ、中央に横たわるうさぎと鳥、手前に赤いりんごと洋なし。左下から猫がのぞく",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ジャン・シメオン・シャルダン",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:The_Silver_Tureen_MET_DP356136.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「The Silver Tureen」",
    url: "https://www.metmuseum.org/en/art/collection/search/435887",
  },
  points: [
    {
      title: "生きているものと死んだもの",
      body: "左はしからのぞく生きた猫と、台の上の動かないうさぎや鳥。シャルダンは、生きているものと死んだもの、生のものと料理されたものを対比させて、形のバランスをととのえました。",
      kata: ["comp", "sym"],
    },
    {
      title: "質感と絵の具",
      body: "毛皮、羽根、オレンジの皮、光を映す銀。どれも本物らしく見えますが、近くで見ると絵の具のざらついた質感がそのまま残っています。",
      kata: ["style"],
    },
    {
      title: "素朴な台所",
      body: "宮廷のような豪華さではなく、台所の一角。シャルダンと注文主たちは、17世紀のオランダやフランドルの素朴な静物画を好みました。",
      kata: ["place", "compare"],
    },
  ],
  stories: [
    {
      title: "いちばん有名な静物画家",
      body: "シャルダンは1728年にフランス王立アカデミーに入り、すぐに18世紀でいちばん有名な静物画家になりました。この絵は、その初めのころの作品です。",
    },
    {
      title: "空気と光で描く",
      body: "思想家ディドロは、シャルダンをこうほめました。「あなたは筆を空気と光にひたし、カンヴァスに広げる」。物の「まさにその実質」を絵の具にすりこんでいるようだ、とも書いています。",
    },
    {
      title: "猫に注目",
      body: "左下の猫を見てみましょう。動かない物が並ぶ静物画の中で、この猫だけが生きています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "素朴な台所の静物を、念入りな構成で描いた",
    },
    { key: "技術", score: 5, why: "毛皮・羽根・銀の質感と、絵の具の質感" },
    { key: "希少性", score: 3, why: "アカデミー入会のころの初期作" },
    { key: "物語", score: 3, why: "ディドロのほめ言葉と、のぞく猫" },
    { key: "影響", score: 4, why: "18世紀でいちばん有名な静物画家の作品" },
  ],
  price: {
    anchor: {
      title: "野いちごの籠",
      artist: "ジャン・シメオン・シャルダン",
      sale: "2022年3月、アールキュリアル（パリ）。手数料込み2,440万ユーロ",
      year: 2022,
      usd: 26_800_000,
      usdLabel: "約2,680万ドル（手数料込み、artnet のドル換算）",
      source: {
        label:
          "artnet News「An Unassuming Chardin Strawberry Painting Fetches a Record-Shattering $26.8 Million at Auction」（2022年）",
        url: "https://news.artnet.com/market/chardin-strawberry-still-life-auction-2090116",
      },
      rule: "① 同じ作者の作品。シャルダンの落札記録（2022年。2024年により高い額の発表があったが、支払いがないと報じられたため使わない）",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術5・希少性3・物語2・影響2",
      views: 7_463,
      viewsNote:
        "基準の作品の記事がないため、作者「ジャン・シメオン・シャルダン」の記事でくらべた",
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
      text: "同じシャルダン。物を並べた静物画と、しゃぼん玉の若者を描いた風俗画を比べましょう。",
    },
    {
      id: "conch",
      text: "同じ18世紀フランスの静物画。台所の獲物と、花瓶の花を比べましょう。",
    },
  ],
  kata: ["comp", "sym", "style", "place", "compare"],
  quiz: [
    {
      q: "この絵の中で、ただ1つ生きている動物は何ですか。",
      a: "猫",
      why: "生きているものと死んだものを対比させている。",
    },
    {
      q: "「あなたは筆を空気と光にひたし、カンヴァスに広げる」とシャルダンをほめたのはだれですか。",
      a: "ディドロ",
      why: "物の実質を絵の具にすりこんでいるようだと書いた。",
    },
    {
      q: "シャルダンがフランス王立アカデミーに入ったのは何年ですか。",
      a: "1728年",
      why: "すぐに18世紀でいちばん有名な静物画家になった。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「The Silver Tureen」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/435887",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/435887）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/435887",
    },
  ],
  checkedAt: "2026-12-02",
};
