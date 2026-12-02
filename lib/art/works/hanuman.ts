import type { ArtWork } from "../types";

// 語りかけるハヌマーン。基本データはメトロポリタン美術館の公式 API（objects/38945）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイドなし。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const HANUMAN: ArtWork = {
  id: "hanuman",
  group: "sekai",
  title: "語りかけるハヌマーン",
  artist: "南インド（タミル・ナードゥ）チョーラ朝",
  hitokoto: "顔と尾だけが猿。主人ラーマに語りかける、忠実な神の銅の像。",
  data: [
    ["制作", "11世紀（南インド、チョーラ朝）"],
    ["形", "像（祭りの行列用の群像の一体）"],
    ["材料", "銅合金"],
    ["大きさ", "高さ64.5×幅18.4cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/hanuman.jpg",
    width: 960,
    height: 1200,
    alt: "台座の上に立つ銅の像。体は人のようで、顔は猿。高い冠をかぶり、片手を口もとに当て、もう一方の手を上げている",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "チョーラ朝の工人",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:MET_DT5250.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Hanuman Conversing」",
    url: "https://www.metmuseum.org/en/art/collection/search/38945",
  },
  points: [
    {
      title: "人に近い体",
      body: "体は人に近い姿です。猿だとわかるのは、顔と尾だけです。尾がどこにあるか探しましょう。",
      kata: ["order", "icon"],
    },
    {
      title: "上げた左手",
      body: "上げた左手は、ラーマにうやまいを示すしぐさです。",
      kata: ["icon", "sym"],
    },
    {
      title: "語りかける姿",
      body: "ハヌマーンは、主人のラーマと生き生きと語り合っています。手と顔の向きから、会話を想像しましょう。",
      kata: ["comp", "words"],
    },
  ],
  stories: [
    {
      title: "勇気と忠誠",
      body: "ハヌマーンは、ヒンドゥーの神々のなかでも人気のある神の一人です。物語『ラーマーヤナ』で、その勇気と忠誠が知られています。",
    },
    {
      title: "群像の一体",
      body: "この像は、まん中にラーマ、シーター、ラクシュマナを置いた群像の一部でした。",
    },
    {
      title: "寺の祭り",
      body: "南インドのヴィシュヌ派の寺で、祭りの行列に使う像として守られていました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "猿の神を人に近い姿で表すチョーラの表し方",
    },
    { key: "技術", score: 5, why: "しなやかな体の銅の鋳造" },
    {
      key: "希少性",
      score: 5,
      why: "チョーラ朝から残るハヌマーン像のなかでも特にすぐれたもの",
    },
    { key: "物語", score: 4, why: "『ラーマーヤナ』の忠実な神" },
    { key: "影響", score: 4, why: "寺の祭りの行列に使われた像" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "nataraja",
      text: "チョーラ朝の銅の像どうし。踊るシヴァと、語りかけるハヌマーンを比べましょう。",
    },
    {
      id: "krishna",
      text: "インドの神の物語どうし。銅の像と、ムガル朝の写本の絵を比べましょう。",
    },
  ],
  kata: ["order", "icon", "sym", "comp", "words", "butsuzo"],
  quiz: [
    {
      q: "ハヌマーンが猿だとわかるのは、どこですか。",
      a: "顔と尾",
      why: "体は人に近い姿。",
    },
    {
      q: "上げた左手は、何を示していますか。",
      a: "ラーマへのうやまい",
      why: "主人と語り合う姿。",
    },
    {
      q: "この像はもともと何の一部でしたか。",
      a: "ラーマ、シーター、ラクシュマナを中心にした群像",
      why: "寺の祭りの行列に使われた。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Hanuman Conversing」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/38945",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/38945）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/38945",
    },
  ],
  checkedAt: "2026-12-02",
};
