import type { ArtWork } from "../types";

// 七宝 蓮唐草文 輪花皿。基本データはメトロポリタン美術館の公式 API（objects/40766）、内容は作品ページと音声ガイド7345で確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイド7345は文字起こしなし。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const CLOISONNE: ArtWork = {
  id: "cloisonne",
  group: "sekai",
  title: "七宝 蓮唐草文 輪花皿",
  reading: "しっぽう れんからくさもん りんかざら",
  artist: "中国・明",
  hitokoto:
    "トルコ石のような青の地に、くるくるめぐる蓮の花。明のはじめの七宝の皿。",
  data: [
    ["制作", "15世紀前半（中国・明）"],
    ["形", "輪花皿（ふちが花の形）"],
    ["材料", "七宝（クロワゾネ）"],
    ["大きさ", "高さ2.5cm、直径15.2cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/cloisonne.jpg",
    width: 960,
    height: 1200,
    alt: "ふちが花びらのように波打つ小さな皿。青緑の地に、赤や黄、白などの蓮の花と、うずまく唐草がびっしり並ぶ",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "明の工人",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E6%98%8E%E6%97%A9%E6%9C%9F_%E6%8E%90%E7%B5%B2%E7%90%BA%E7%91%AF%E8%8F%B1%E8%8A%B1%E5%8F%A3%E7%A2%9F-Dish_with_scalloped_rim_MET_DT7072.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Foliated dish with floral scrolls」",
    url: "https://www.metmuseum.org/en/art/collection/search/40766",
  },
  points: [
    {
      title: "めぐる蓮",
      body: "蓮の唐草が、円をえがいてうずまくように並んでいます。まん中から外へ、リズムを目で追いましょう。",
      kata: ["order", "comp"],
    },
    {
      title: "あざやかな色",
      body: "明のはじめの七宝は、トルコ石のような青の地に、あざやかな色をのせたものが多くあります。",
      kata: ["color", "mat"],
    },
    {
      title: "波打つふち",
      body: "皿のふちは、花びらのように波打っています。",
      kata: ["comp", "kogei"],
    },
  ],
  stories: [
    {
      title: "宮廷の文様",
      body: "この文様は、明のはじめの宮廷の作品の典型で、焼き物や漆器、織物にも見られます。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "円をえがいてめぐる文様" },
    { key: "技術", score: 5, why: "色をつめた七宝の細工" },
    { key: "希少性", score: 4, why: "15世紀前半の七宝" },
    { key: "物語", score: 3, why: "宮廷の文様" },
    { key: "影響", score: 4, why: "焼き物や漆器と共通する文様" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "dragonjar",
      text: "同じ明の宮廷の作品どうし。青花の壺と、七宝の皿を比べましょう。",
    },
    {
      id: "lacquerbox",
      text: "明のはじめの宮廷の工芸どうし。七宝と彫漆を比べましょう。",
    },
  ],
  kata: ["order", "comp", "color", "mat", "kogei"],
  quiz: [
    {
      q: "皿の地の色は、何色に近いですか。",
      a: "トルコ石のような青",
      why: "明のはじめの七宝によくある。",
    },
    {
      q: "めぐっている花は何ですか。",
      a: "蓮",
      why: "唐草とともに円をえがく。",
    },
    {
      q: "この文様は、ほかにどんな作品に見られますか。",
      a: "焼き物、漆器、織物",
      why: "明のはじめの宮廷の典型。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Foliated dish with floral scrolls」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/40766",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/40766）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/40766",
    },
  ],
  checkedAt: "2026-12-02",
};
