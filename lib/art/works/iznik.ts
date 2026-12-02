import type { ArtWork } from "../types";

// 青地花文皿（イズニク）。基本データはメトロポリタン美術館の公式 API（objects/446895）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイドなし。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const IZNIK: ArtWork = {
  id: "iznik",
  group: "sekai",
  title: "青地花文皿（イズニク）",
  reading: "あおじかもんざら",
  artist: "オスマン朝（トルコ、イズニク）",
  hitokoto:
    "青い地に、チューリップと梅の花。中国の文様を、トルコの陶工が自分たちの形に描きかえた皿。",
  data: [
    ["制作", "1560年ごろ（トルコ、イズニク）"],
    ["形", "皿"],
    ["材料", "ストーンペースト。多色で絵をつけ、透明の釉をかけた"],
    ["大きさ", "高さ7cm、直径32.4cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/iznik.jpg",
    width: 899,
    height: 1200,
    alt: "あざやかな青い地の丸い皿。まん中から、白いチューリップや赤い大きな花が、根もとの1か所から広がるように描かれている。ふちには白い花と葉が並ぶ",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "イズニクの陶工",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Blue-ground_Dish_with_Floral_Design_MET_DP240297.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Blue-Ground Dish with Floral Design」",
    url: "https://www.metmuseum.org/en/art/collection/search/446895",
  },
  points: [
    {
      title: "1か所から広がる花",
      body: "花は、皿の下のほうの1か所から広がるように並んでいます。根もとから花の先まで、目でたどりましょう。",
      kata: ["order", "comp"],
    },
    {
      title: "わかる花、かざった花",
      body: "チューリップと梅の花はすぐにわかります。そこに、かざりとして大きく描いた花が組み合わされています。",
      kata: ["icon", "style"],
    },
    {
      title: "左右がちがう",
      body: "左右がそろっていない構図です。美術館は、そのためにかたくるしい花の文様にはない魅力とやさしさが生まれていると説明しています。",
      kata: ["comp", "style"],
    },
  ],
  stories: [
    {
      title: "青地に白",
      body: "オスマン朝の陶工は、15世紀から、青い地に白で文様を描く器を作ることがありました。",
    },
    {
      title: "中国の文様を描きかえる",
      body: "1か所から花が広がる文様は、もとは中国の文様です。この皿では、トルコの陶工がほとんどすっかり新しく描きかえています。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "中国の文様をトルコの花で描きかえた" },
    { key: "技術", score: 4, why: "青い地に色をのせる絵付け" },
    { key: "希少性", score: 3, why: "16世紀のイズニクの皿" },
    { key: "物語", score: 3, why: "中国とトルコの出会い" },
    { key: "影響", score: 4, why: "イズニクの花の文様を知る例" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "dragonjar",
      text: "中国の焼き物と、それを受けとめたトルコの焼き物。白地に青と、青地に花を比べましょう。",
    },
    {
      id: "tughra",
      text: "同じオスマン朝の作品。スルタンの花押の装飾と、皿の花を比べましょう。",
    },
  ],
  kata: ["order", "comp", "icon", "style", "color", "kogei"],
  quiz: [
    {
      q: "この皿に描かれた、すぐにわかる花は何ですか。",
      a: "チューリップと梅の花",
      why: "かざりとして描いた大きな花と組み合わせている。",
    },
    {
      q: "1か所から花が広がる文様は、もとはどこの文様ですか。",
      a: "中国",
      why: "トルコの陶工がほとんど新しく描きかえた。",
    },
    {
      q: "この皿の構図の特徴は何ですか。",
      a: "左右がそろっていない",
      why: "かたくるしくない魅力が生まれる。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Blue-Ground Dish with Floral Design」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/446895",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/446895）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/446895",
    },
  ],
  checkedAt: "2026-12-02",
};
