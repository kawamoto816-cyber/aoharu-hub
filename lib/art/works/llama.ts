import type { ArtWork } from "../types";

// 小さなラクダ科の動物の像。基本データはメトロポリタン美術館の公式 API（objects/309960）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイド未確認。ラベルの儀式の記述の一部（カパック・フチャ）にはふれない。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const LLAMA: ArtWork = {
  id: "llama",
  group: "sekai",
  title: "小さなラクダ科の動物の像",
  artist: "インカ",
  hitokoto: "高さ5センチ。銀と銅と金をまぜた金属で鋳た、インカの小さなリャマ。",
  data: [
    ["制作", "1400〜1535年（インカ）"],
    ["形", "小さな像"],
    ["材料", "銀、金、銅の合金"],
    ["大きさ", "高さ5.1×幅3.8×奥行1.3cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/llama.jpg",
    width: 916,
    height: 1200,
    alt: "銀色の小さな動物の像。長い首をのばし、大きな耳を立てて、4本の足でまっすぐ立っている",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "インカの工人",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Camelid_figurine_MET_DP-13440-031.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Miniature camelid effigy」",
    url: "https://www.metmuseum.org/en/art/collection/search/309960",
  },
  points: [
    {
      title: "立てた耳と長い首",
      body: "大きな耳と長い首が、ラクダ科の動物の目じるしです。リャマかもしれないとされています。",
      kata: ["icon", "order"],
    },
    {
      title: "2回に分けた鋳造",
      body: "頭はつまっていて、体は中が空っぽです。ロウの型を使って、2回に分けて鋳られたことがX線でわかりました。",
      kata: ["mat", "kogei"],
    },
    {
      title: "色のちがう部分",
      body: "銀の多いところと、金の多いところがあります。分析では、金の多いところは金が約42%でした。",
      kata: ["color", "mat"],
    },
  ],
  stories: [
    {
      title: "聖なるもの",
      body: "この像は、アンデスの信仰で聖なるものとされる「ワカ」だったのかもしれません。ラクダ科の動物は、インカの儀式でとても大切でした。",
    },
    {
      title: "同じくらいの大きさ",
      body: "インカの金属のラクダ科の像は、ふつうこの像と同じくらいの高さです。",
    },
    {
      title: "聖なる場所",
      body: "こうした像が見つかった場所の多くは、いまも地元の先住の人びとにとって聖なる場所です。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "小さな体に耳と首の特徴をまとめた" },
    { key: "技術", score: 5, why: "2回に分けた鋳造" },
    { key: "希少性", score: 4, why: "15〜16世紀のインカの金属の像" },
    { key: "物語", score: 4, why: "儀式にかかわる聖なるもの" },
    { key: "影響", score: 3, why: "インカの金属工芸を知る例" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "bull",
      text: "小さな金属の動物どうし。原エラムの銀の牛と、インカのリャマを比べましょう。",
    },
    {
      id: "sankofa",
      text: "小さな金属の動物どうし。アカンの鳥と、インカのリャマを比べましょう。",
    },
  ],
  kata: ["icon", "order", "mat", "kogei", "color"],
  quiz: [
    {
      q: "この像は何の動物と考えられていますか。",
      a: "ラクダ科の動物（リャマかもしれない）",
      why: "大きな耳と長い首。",
    },
    {
      q: "どのように作られましたか。",
      a: "ロウの型で、2回に分けて鋳た",
      why: "頭はつまり、体は空っぽ。",
    },
    {
      q: "アンデスの信仰で聖なるものを何とよびますか。",
      a: "ワカ",
      why: "この像もワカだったかもしれない。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Miniature camelid effigy」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/309960",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/309960）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/309960",
    },
  ],
  checkedAt: "2026-12-02",
};
