import type { ArtWork } from "../types";

// 仏立像（マトゥラー）。基本データはメトロポリタン美術館の公式 API（objects/38198）、内容は作品ページと音声ガイド（959）で確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const MATHURABUDDHA: ArtWork = {
  id: "mathurabuddha",
  group: "sekai",
  title: "仏立像（マトゥラー）",
  artist: "インド・マトゥラー（グプタ朝）",
  hitokoto:
    "赤い砂岩に彫った、しずかに立つ仏。波のような衣のひだが、体の線をそのまま見せる。アジア各地の仏像の手本になった形。",
  data: [
    ["制作", "5世紀後半（インド・グプタ朝）"],
    ["形", "仏像 1体"],
    ["材料", "赤い砂岩"],
    ["大きさ", "高さ85.5×幅42.5×奥行16.5cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/mathurabuddha.jpg",
    width: 960,
    height: 1200,
    alt: "赤い砂岩の仏の立像。目をふせた顔、長い耳たぶ、体にぴったりそった衣に、波のようなひだの線。後ろに大きな光背の一部。右手は失われている",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "インド・マトゥラーの工人",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:MET_DT237.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Standing Buddha Offering Protection」",
    url: "https://www.metmuseum.org/en/art/collection/search/38198",
  },
  points: [
    {
      title: "波のような衣のひだ",
      body: "衣は、僧が身につける、切っていない1枚の簡素な布です。ひだの線は、池の波紋のように体の上を広がっています。",
      kata: ["butsuzo", "style"],
    },
    {
      title: "失われた右手",
      body: "右手は今は失われていますが、もとは上げていました。「おそれなくてよい」と安心をあたえる、施無畏印（せむいいん）という手の形です。",
      kata: ["butsuzo", "icon"],
    },
    {
      title: "長い耳たぶと光背",
      body: "耳たぶは肩の近くまでのびています。重い金の耳飾りでのびた形だと、美術館は説明しています。後ろには大きな光背があります。",
      kata: ["butsuzo", "icon"],
    },
  ],
  stories: [
    {
      title: "内がわの静けさ",
      body: "この像は、かがやくような内面の落ち着きと静けさを表しています。美術館は、それをすぐれた智慧の結果だと説明しています。",
    },
    {
      title: "仏像の手本",
      body: "仏教が広がっていった時期の様式をまとめた形で、この表し方は、アジアじゅうの仏像の基準になりました。",
    },
    {
      title: "赤い石の町",
      body: "像は、北インドのマトゥラーで作られました。材料は、赤い砂岩です。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "仏の姿の基準になった形" },
    { key: "技術", score: 5, why: "うすい衣のひだと、しずかな顔" },
    { key: "希少性", score: 4, why: "グプタ朝のマトゥラーの仏立像" },
    { key: "物語", score: 3, why: "おそれを取りのぞく手の形" },
    { key: "影響", score: 5, why: "アジア各地の仏像の基準になった" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "shoyahaku",
      text: "どちらも、見えないものを形にした作品。仏の内面の静けさと、馬の気迫を比べましょう。",
    },
    {
      id: "sphinx",
      text: "石に彫った、理想の姿。エジプトの王の顔と、インドの仏の顔を比べましょう。",
    },
  ],
  kata: ["butsuzo", "icon", "style", "mat"],
  quiz: [
    {
      q: "失われた右手は、もとはどんな意味の形をしていましたか。",
      a: "おそれを取りのぞき、安心をあたえる（施無畏印）",
      why: "右手を上げる形。",
    },
    {
      q: "この像の材料は何ですか。",
      a: "赤い砂岩",
      why: "北インドのマトゥラーで作られた。",
    },
    {
      q: "この像の表し方は、のちに何になりましたか。",
      a: "アジア各地の仏像の基準",
      why: "仏教が広がった時期の様式のまとめ。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Standing Buddha Offering Protection」（作品ページ・音声ガイド 959）",
      url: "https://www.metmuseum.org/en/art/collection/search/38198",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/38198）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/38198",
    },
  ],
  checkedAt: "2026-12-02",
};
