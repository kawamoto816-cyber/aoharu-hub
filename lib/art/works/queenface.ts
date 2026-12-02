import type { ArtWork } from "../types";

// 王妃の顔の断片。基本データはメトロポリタン美術館の公式 API（objects/544514）、内容は作品ページと音声ガイド809で確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const QUEENFACE: ArtWork = {
  id: "queenface",
  group: "sekai",
  title: "王妃の顔の断片",
  artist: "古代エジプト（新王国時代・第18王朝）",
  hitokoto:
    "残っているのは、くちびると、あごだけ。それでも目をうばわれる、黄色い石の顔。",
  data: [
    ["制作", "紀元前14世紀（エジプト新王国時代・第18王朝の中ごろ）"],
    ["形", "像の一部（顔の下半分）"],
    ["材料", "黄色い碧玉（ジャスパー）"],
    ["大きさ", "高さ13×幅12.5×奥行12.5cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/queenface.jpg",
    width: 1158,
    height: 1200,
    alt: "つやのある黄色い石でできた顔の下半分。ふっくらしたくちびると、あご、ほおが残り、鼻から上は割れてなくなっている",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "古代エジプトの工人",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Fragment_of_a_Queen%27s_Face_MET_DP340883.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Fragment of a Queen's Face」",
    url: "https://www.metmuseum.org/en/art/collection/search/544514",
  },
  points: [
    {
      title: "みがかれた石の肌",
      body: "黄色い碧玉は、とてもかたい石です。当時は手の道具だけで、これほどなめらかにみがき上げました。",
      kata: ["mat"],
    },
    {
      title: "くちびるの形",
      body: "くちびるのふちは、くっきりした線でかたどられています。ほおからあごへの丸みも、ゆっくり目でたどりましょう。",
      kata: ["order", "style"],
    },
    {
      title: "いくつもの材料の像",
      body: "この顔は、ちがう材料を組み合わせた像の一部でした。頭は、別の材料の体にはめこまれていました。体は、白いエジプト・アラバスターだったかもしれないと考えられています。",
      kata: ["mat", "comp"],
    },
  ],
  stories: [
    {
      title: "だれの顔か",
      body: "だれの顔かは、はっきりしていません。美術館は、王妃ティイではなさそうで、ネフェルティティかキヤの可能性があると説明しています。",
    },
    {
      title: "どこから来たか",
      body: "おそらくアマルナから出たものと考えられています。1926年に美術館に入りました。",
    },
    {
      title: "頭にかぶっていたもの",
      body: "頭には、カートという頭巾か、ヌビア風のかつらをつけていたと考えられています。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "とてもかたい碧玉で顔を作った" },
    { key: "技術", score: 5, why: "手の道具だけでのなめらかな仕上げ" },
    { key: "希少性", score: 5, why: "黄色い碧玉の大きな像の断片" },
    { key: "物語", score: 4, why: "だれの顔かが今もなぞ" },
    { key: "影響", score: 3, why: "アマルナの時代の彫刻を知る手がかり" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "sphinx",
      text: "同じ第18王朝のエジプトの石の像。花崗岩の大きなスフィンクスと、碧玉の小さな顔を比べましょう。",
    },
    {
      id: "william",
      text: "エジプトの小さな作品どうし。青いファイアンスと、黄色い碧玉。材料の色を比べましょう。",
    },
  ],
  kata: ["mat", "order", "style", "comp"],
  quiz: [
    {
      q: "この顔の材料は何ですか。",
      a: "黄色い碧玉（ジャスパー）",
      why: "とてもかたい石。",
    },
    {
      q: "この顔は、もとはどんな像の一部でしたか。",
      a: "ちがう材料を組み合わせた像",
      why: "頭は別の材料の体にはめこまれていた。",
    },
    {
      q: "だれの顔かは、わかっていますか。",
      a: "はっきりしていない",
      why: "ネフェルティティかキヤの可能性があるとされる。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Fragment of a Queen's Face」（作品ページ・音声ガイド809）",
      url: "https://www.metmuseum.org/en/art/collection/search/544514",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/544514）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/544514",
    },
  ],
  checkedAt: "2026-12-02",
};
