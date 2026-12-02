import type { ArtWork } from "../types";

// 青花 龍文 壺。基本データはメトロポリタン美術館の公式 API（objects/39666）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイドなし。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const DRAGONJAR: ArtWork = {
  id: "dragonjar",
  group: "sekai",
  title: "青花 龍文 壺",
  reading: "せいか りゅうもん つぼ",
  artist: "中国・明（宣徳年間）",
  hitokoto:
    "白い磁器の上を、青い龍がうねって進む。明の宮廷のために作られた大きな壺。",
  data: [
    ["制作", "15世紀前半（中国・明、宣徳年間 1426〜35年）"],
    ["形", "壺（貯蔵用）"],
    ["材料", "磁器。コバルトの青で絵付けし、透明の釉をかけた（景徳鎮窯）"],
    ["大きさ", "高さ48.3cm、直径48.3cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/dragonjar.jpg",
    width: 960,
    height: 1200,
    alt: "白い地に青で描いた大きな丸い壺。胴いっぱいに、うろこのある龍が体をくねらせて進み、まわりに雲が少し浮かぶ。肩と足もとに帯の文様",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "景徳鎮の陶工",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:MET_DT5083.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Jar with dragon」",
    url: "https://www.metmuseum.org/en/art/collection/search/39666",
  },
  points: [
    {
      title: "うねる龍",
      body: "龍は胴をぐるりと回るように描かれています。頭から尾まで、目でたどってみましょう。",
      kata: ["order", "comp"],
    },
    {
      title: "白と青",
      body: "白い磁器に、コバルトの青で絵をつけ、その上に透明な釉をかけています。色は2つだけです。",
      kata: ["color", "mat"],
    },
    {
      title: "肩の文字",
      body: "肩には文字が書かれています。この文字によって、宣徳帝の時代の作とわかります。",
      kata: ["words", "icon"],
    },
  ],
  stories: [
    {
      title: "宮廷の注文",
      body: "この壺は宮廷の注文で、景徳鎮の窯で作られました。",
    },
    {
      title: "白に青で描く",
      body: "白い磁器にコバルトの青で絵をつける方法は、14世紀の中国でまず大きく広がりました。美術館は、焼き物の歴史のなかで、おそらく最も大切な展開だと説明しています。",
    },
    {
      title: "雲の空をゆく龍",
      body: "絵には、雲のまばらな空を、体をうねらせて進む龍が描かれています。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "宮廷の注文による青花の大きな壺" },
    { key: "技術", score: 5, why: "大きな壺に描いた勢いのある龍" },
    { key: "希少性", score: 4, why: "年代のわかる宮廷の注文品" },
    { key: "物語", score: 3, why: "宮廷のために作られた壺" },
    { key: "影響", score: 5, why: "焼き物の歴史で特に大切とされる技法" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "moonjar",
      text: "大きな壺どうし。明の青花の龍の壺と、朝鮮の白磁の満月の壺を比べましょう。",
    },
    {
      id: "melon",
      text: "東アジアの焼き物どうし。高麗の青磁と、明の青花の色を比べましょう。",
    },
  ],
  kata: ["order", "comp", "color", "mat", "words", "kogei"],
  quiz: [
    {
      q: "この壺の絵の色は何色ですか。",
      a: "青（コバルト）",
      why: "白い磁器に描き、透明な釉をかけた。",
    },
    {
      q: "どこの窯で作られましたか。",
      a: "景徳鎮",
      why: "宮廷の注文。",
    },
    {
      q: "作られた時代は、何によってわかりますか。",
      a: "肩に書かれた文字",
      why: "宣徳帝の時代とわかる。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Jar with dragon」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/39666",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/39666）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/39666",
    },
  ],
  checkedAt: "2026-12-02",
};
