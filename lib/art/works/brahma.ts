import type { ArtWork } from "../types";

// ブラフマー立像。基本データはメトロポリタン美術館の公式 API（objects/38265）、内容は作品ページと音声ガイド2213・2229で確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイド2213・2229は文字起こしなし。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const BRAHMA: ArtWork = {
  id: "brahma",
  group: "sekai",
  title: "ブラフマー立像",
  artist: "カンボジア（アンコール時代）",
  hitokoto:
    "四つの顔で、四方を見わたす。世界をつくる神を表した、アンコールの砂岩の像。",
  data: [
    ["制作", "10世紀の最初の25年ごろ（カンボジア、アンコール時代）"],
    ["形", "立像"],
    ["材料", "砂岩"],
    ["大きさ", "高さ120.7×幅53.3×奥行22.9cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/brahma.jpg",
    width: 960,
    height: 1200,
    alt: "灰色の砂岩の立像。頭の前と左右に顔があり、高くゆい上げた髪の下にそれぞれ冠。腕は肩の先で欠けている。腰にひざ丈の布を巻く",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "アンコール時代の工人",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:MET_DT5227.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Brahma」",
    url: "https://www.metmuseum.org/en/art/collection/search/38265",
  },
  points: [
    {
      title: "四つの顔",
      body: "顔は四つあります。前と左右の顔を見つけましょう。うしろにも一つあります。四つの顔と四本のうでは、ブラフマーがすべてにゆきわたる神であることを示しています。",
      kata: ["icon", "order"],
    },
    {
      title: "ゆい上げた髪",
      body: "髪は高くゆい上げ、真珠のひもでとめています。それぞれの顔には、大きな冠があります。",
      kata: ["icon", "style"],
    },
    {
      title: "ひざ丈の腰布",
      body: "腰に巻いた布（サンポット）は、ひざまでの長さです。この形は、バコン様式とよばれる時代の特徴です。",
      kata: ["style", "order"],
    },
  ],
  stories: [
    {
      title: "世界をつくる神",
      body: "ブラフマーは、ヒンドゥー教で世界をつくる神です。",
    },
    {
      title: "寺のわきの祠",
      body: "この像は、寺の中のわきの祠（ほこら）に置かれていたとされます。その寺は、おそらくシヴァにささげられていました。",
    },
    {
      title: "下の顔のひげ",
      body: "いちばん下の顔には、ひげが表されています。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "四つの顔で全方向を表す" },
    { key: "技術", score: 4, why: "砂岩に彫ったやわらかな表情" },
    { key: "希少性", score: 4, why: "10世紀前半のアンコールの神像" },
    { key: "物語", score: 4, why: "世界をつくる神" },
    { key: "影響", score: 4, why: "アンコール時代の彫刻を知る手がかり" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "ganesha",
      text: "ヒンドゥーの神の像どうし。インドの銅のガネーシャと、カンボジアの石のブラフマーを比べましょう。",
    },
    {
      id: "mathurabuddha",
      text: "立つ神仏の石像どうし。インドの仏と、カンボジアのブラフマーを比べましょう。",
    },
  ],
  kata: ["icon", "order", "style", "mat", "butsuzo"],
  quiz: [
    {
      q: "ブラフマーの顔はいくつありますか。",
      a: "四つ",
      why: "四本のうでとともに、すべてにゆきわたる神であることを示す。",
    },
    {
      q: "腰に巻いた布は何とよばれますか。",
      a: "サンポット",
      why: "ひざ丈はバコン様式の特徴。",
    },
    {
      q: "ブラフマーはどんな神ですか。",
      a: "世界をつくる神",
      why: "ヒンドゥー教の神。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Brahma」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/38265",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/38265）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/38265",
    },
  ],
  checkedAt: "2026-12-02",
};
