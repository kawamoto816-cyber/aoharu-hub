import type { ArtWork } from "../types";

// 青磁 竹節文 瓜形の水注。基本データはメトロポリタン美術館の公式 API（objects/42268）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイド8504は文字起こしなし。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const MELON: ArtWork = {
  id: "melon",
  group: "sekai",
  title: "青磁 竹節文 瓜形の水注",
  reading: "せいじ ちくせつもん うりがたのすいちゅう",
  artist: "朝鮮・高麗",
  hitokoto:
    "体は瓜、注ぎ口と取っ手は竹。身近な植物を、使える器に変えた高麗の青磁。",
  data: [
    ["制作", "12世紀前半（朝鮮・高麗時代）"],
    ["形", "水注（ふたつき）"],
    ["材料", "炻器（せっき）。彫りと線刻の文様の上に青磁の釉"],
    ["大きさ", "高さ21.6cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/melon.jpg",
    width: 1352,
    height: 1296,
    alt: "うすい青緑色の、ふたつきの水差し。胴は瓜のようにふくらみ、たてに竹の節のすじが並ぶ。注ぎ口と取っ手も竹の形",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "高麗の陶工",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%EC%B2%AD%EC%9E%90_%EC%96%91%EA%B0%81_%EB%8C%80%EB%82%98%EB%AC%B4_%EB%A7%88%EB%94%94_%EB%AC%B4%EB%8A%AC_%EC%B0%B8%EC%99%B8_%EB%AA%A8%EC%96%91_%EC%A3%BC%EC%A0%84%EC%9E%90_%EA%B3%A0%EB%A0%A4-%E9%9D%91%E7%A3%81%E9%99%BD%E5%88%BB%E7%AB%B9%E7%AF%80%E6%96%87%E7%93%9C%E5%BD%A2%E6%B3%A8%E5%AD%90_%E9%AB%98%E9%BA%97-Melon-shaped_ewer_with_bamboo_decoration_MET_h1_1996.471.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Melon-shaped ewer with bamboo decoration」",
    url: "https://www.metmuseum.org/en/art/collection/search/42268",
  },
  points: [
    {
      title: "瓜の形",
      body: "胴は、瓜のようにふくらんでいます。たてのすじが、瓜の実の形を作っています。",
      kata: ["comp", "kogei"],
    },
    {
      title: "竹の節",
      body: "たてのすじには、竹の節がきざまれています。注ぎ口と取っ手も、竹の形です。",
      kata: ["icon", "kogei"],
    },
    {
      title: "青磁の色",
      body: "文様は彫りと線刻でつけ、その上に青磁の釉をかけています。彫りの深いところで、色がどう変わるか見ましょう。",
      kata: ["color", "mat"],
    },
  ],
  stories: [
    {
      title: "身近な自然から",
      body: "美術館は、陶工が瓜と竹という身近な自然のモチーフを、使えて美しい器に変えたと説明しています。",
    },
    {
      title: "高麗の技と発想",
      body: "この水注は、高麗の陶工の技の高さと、考えのゆたかさを示す作品とされています。",
    },
    {
      title: "高麗という時代",
      body: "高麗は918年から1392年まで朝鮮半島を治めた王朝です。この水注は、その前半の12世紀に作られました。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "瓜と竹を一つの器にまとめた発想" },
    { key: "技術", score: 5, why: "彫りと線刻と青磁の釉の仕上げ" },
    { key: "希少性", score: 4, why: "12世紀前半の高麗青磁" },
    { key: "物語", score: 3, why: "身近な植物を器に変えた工夫" },
    { key: "影響", score: 4, why: "瓜と竹の形をそのまま器にした例" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "moonjar",
      text: "朝鮮の焼き物どうし。高麗の青磁と、朝鮮時代の白磁の満月の壺を比べましょう。",
    },
    {
      id: "suigetsu",
      text: "高麗の作品どうし。青磁の水注と、絹に描いた仏画を比べましょう。",
    },
  ],
  kata: ["comp", "icon", "color", "mat", "kogei"],
  quiz: [
    {
      q: "この水注の胴は、何の形ですか。",
      a: "瓜",
      why: "たてのすじが実の形を作る。",
    },
    {
      q: "注ぎ口と取っ手は、何の形ですか。",
      a: "竹",
      why: "胴にも竹の節がきざまれている。",
    },
    {
      q: "この水注が作られた王朝はどこですか。",
      a: "高麗",
      why: "12世紀前半の作。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Melon-shaped ewer with bamboo decoration」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/42268",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/42268）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/42268",
    },
  ],
  checkedAt: "2026-12-02",
};
