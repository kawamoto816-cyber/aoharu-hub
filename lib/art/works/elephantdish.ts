import type { ArtWork } from "../types";

// 雲の中に伏す象の皿。基本データはメトロポリタン美術館の公式 API（objects/40001）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイドなし。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const ELEPHANTDISH: ArtWork = {
  id: "elephantdish",
  group: "sekai",
  title: "雲の中に伏す象の皿",
  artist: "ベトナム",
  hitokoto:
    "雲にかこまれて、象がひと休み。ベトナムの陶工が描いた、青い絵の大皿。",
  data: [
    ["制作", "15〜16世紀（ベトナム）"],
    ["形", "皿"],
    ["材料", "炻器（せっき）。釉の下にコバルトの青で絵付け"],
    ["大きさ", "直径36.2cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/elephantdish.jpg",
    width: 1400,
    height: 1120,
    alt: "白っぽい大皿のまん中に、青い線で描いた象が足をおって伏せている。まわりはうずまく雲の文様でうめられ、ふちにも帯の文様がある",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ベトナムの陶工",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:MET_DT2189.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「Dish with Recumbent Elephant Surrounded by Clouds」",
    url: "https://www.metmuseum.org/en/art/collection/search/40001",
  },
  points: [
    {
      title: "伏せる象",
      body: "まん中の象は、足をおって横たわっています。鼻や耳、体の点もようを見ましょう。",
      kata: ["order", "icon"],
    },
    {
      title: "うずまく雲",
      body: "象のまわりは、うずまく雲の文様でうめつくされています。",
      kata: ["comp", "style"],
    },
    {
      title: "青の濃さ",
      body: "釉の下にコバルトの青で描いています。線の太さや青の濃さのちがいを見くらべましょう。",
      kata: ["color", "mat"],
    },
  ],
  stories: [
    {
      title: "ベトナムの初期の青花",
      body: "美術館は、この皿をベトナムの初期の青花のなかで最もすぐれたものの一つとしています。",
    },
    {
      title: "明の青花から、ベトナムの絵へ",
      body: "作り方と形は明のはじめの青花をもとにしていますが、象とまわりの図はベトナム独自の感覚で描かれています。",
    },
    {
      title: "海から来た？",
      body: "表面に塩のあとがあり、しずんだ船から引き上げられたのかもしれないと考えられています。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "明の青花をもとにした独自の図" },
    { key: "技術", score: 4, why: "象の描き方と青の使い分け" },
    { key: "希少性", score: 4, why: "15〜16世紀のベトナムの青花" },
    { key: "物語", score: 4, why: "しずんだ船から来たかもしれない" },
    { key: "影響", score: 3, why: "ベトナムの陶磁を知る手がかり" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "dragonjar",
      text: "青花の焼き物どうし。明の龍の壺と、ベトナムの象の皿を比べましょう。",
    },
    {
      id: "iznik",
      text: "中国の焼き物を受けとめた皿どうし。トルコとベトナムの皿を比べましょう。",
    },
  ],
  kata: ["order", "icon", "comp", "style", "color", "kogei"],
  quiz: [
    {
      q: "皿のまん中に描かれている動物は何ですか。",
      a: "象",
      why: "足をおって伏せている。",
    },
    {
      q: "象のまわりは何でうめられていますか。",
      a: "うずまく雲",
      why: "ベトナム独自の感覚で描かれた。",
    },
    {
      q: "表面の塩のあとから、どんなことが考えられていますか。",
      a: "しずんだ船から引き上げられたかもしれない",
      why: "15〜16世紀の作。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Dish with Recumbent Elephant Surrounded by Clouds」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/40001",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/40001）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/40001",
    },
  ],
  checkedAt: "2026-12-02",
};
