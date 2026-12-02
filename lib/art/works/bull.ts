import type { ArtWork } from "../types";

// 注ぎ口のある器を持つ、ひざまずく牛。基本データはメトロポリタン美術館の公式 API（objects/329074）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイド7005は文字起こしなし。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const BULL: ArtWork = {
  id: "bull",
  group: "sekai",
  title: "注ぎ口のある器を持つ、ひざまずく牛",
  artist: "原エラム（イラン南西部）",
  hitokoto: "牛の頭に、人の肩。ひざをついて器をささげる、5000年前の銀の像。",
  data: [
    ["制作", "紀元前3100〜2900年ごろ（原エラム、イラン南西部）"],
    ["形", "小さな像"],
    ["材料", "銀"],
    ["大きさ", "高さ16.3×幅6.3×奥行10.8cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/bull.jpg",
    width: 855,
    height: 1200,
    alt: "銀でできた小さな像。牛の頭をした人のような姿がひざをつき、両手で注ぎ口のある背の高い器を持ち上げている。体には階段のようなもようの衣",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "原エラムの工人",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Kneeling_bull_holding_a_spouted_vessel_MET_DT848.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Kneeling bull holding a spouted vessel」",
    url: "https://www.metmuseum.org/en/art/collection/search/329074",
  },
  points: [
    {
      title: "人と動物のまじった体",
      body: "牛の首は、はっきり人の形の肩につながっています。そして、うでの先はひづめです。どこが人で、どこが牛か、たしかめましょう。",
      kata: ["order", "icon"],
    },
    {
      title: "階段もようの衣",
      body: "牛は衣を着ています。衣には、階段のような形のもようが入っています。",
      kata: ["icon", "style"],
    },
    {
      title: "注ぎ口のある器",
      body: "両手で、注ぎ口のついた器を持っています。何かをささげているようにも見えます。",
      kata: ["comp", "sym"],
    },
  ],
  stories: [
    {
      title: "スーサのまわりで",
      body: "文字や円筒印章のような新しい発明は、南メソポタミアで生まれました。同じような発明は、イラン南西部の都市スーサのまわりでも発達しました。ここではエラム語がおもに話されていました。",
    },
    {
      title: "人のようにふるまう動物",
      body: "人のような姿勢をとる動物は、原エラムの美術によく見られます。自然の力のしるしか、神話や物語の登場者だったのかもしれないとされています。",
    },
    {
      title: "埋められた像",
      body: "何に使われたかは、まだわかっていません。像には布のあとが残っていて、儀式などでわざと埋められたのかもしれないと考えられています。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "人と動物の特徴を合わせた姿" },
    { key: "技術", score: 4, why: "銀でつくった細かなもよう" },
    { key: "希少性", score: 5, why: "約5000年前の銀の像" },
    { key: "物語", score: 4, why: "用途がなぞの小さな傑作" },
    { key: "影響", score: 3, why: "原エラムの美術を知る手がかり" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "lamassu",
      text: "人と動物の体を合わせた像どうし。アッシリアの門の守り神と、原エラムの銀の牛を比べましょう。",
    },
    {
      id: "ishtarlion",
      text: "古代西アジアの動物の美術どうし。大きなれんがの獅子と、手のひらほどの銀の牛を比べましょう。",
    },
  ],
  kata: ["order", "icon", "style", "comp", "sym", "mat"],
  quiz: [
    {
      q: "この像の材料は何ですか。",
      a: "銀",
      why: "紀元前3100〜2900年ごろの作。",
    },
    {
      q: "牛のうでの先は、どうなっていますか。",
      a: "ひづめ",
      why: "首は人の肩につながる。",
    },
    {
      q: "布のあとから、どんなことが考えられていますか。",
      a: "わざと埋められたのかもしれない",
      why: "儀式などで。用途はまだわからない。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Kneeling bull holding a spouted vessel」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/329074",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/329074）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/329074",
    },
  ],
  checkedAt: "2026-12-02",
};
