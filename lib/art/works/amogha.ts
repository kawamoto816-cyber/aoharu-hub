import type { ArtWork } from "../types";

// 不空成就如来。基本データはメトロポリタン美術館の公式 API（objects/38258）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイドなし。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const AMOGHA: ArtWork = {
  id: "amogha",
  group: "sekai",
  title: "不空成就如来",
  reading: "ふくうじょうじゅにょらい",
  artist: "西チベット",
  hitokoto:
    "いなずまのしるしを持ち、悟りの速さを表す。台座の下には、乗り物の鳥ガルダ。",
  data: [
    ["制作", "10世紀後半〜11世紀前半（西チベット）"],
    ["形", "座像"],
    ["材料", "銀と青銅。銅の象嵌、金箔のあと"],
    ["大きさ", "高さ20.3×幅8.9×奥行6cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/amogha.jpg",
    width: 960,
    height: 1200,
    alt: "高い冠をかぶり、蓮の台に足を組んで座る小さな金属の像。片手を胸の前に上げている。下は四角い台座",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "西チベットの工人",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:MET_DT5259.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「Amoghasiddhi, the Transcendent Buddha of the North」",
    url: "https://www.metmuseum.org/en/art/collection/search/38258",
  },
  points: [
    {
      title: "四つ又の金剛杵",
      body: "不空成就如来は、四つ又の金剛杵（いなずまのしるし）を示しています。悟りがいなずまのように速く来ることを表します。",
      kata: ["icon", "sym"],
    },
    {
      title: "台座の下のガルダ",
      body: "建物のような台座の下には、乗り物の鳥ガルダがひざまずいています。",
      kata: ["icon", "order"],
    },
    {
      title: "いくつもの金属",
      body: "銀と青銅で作り、銅をはめこみ、金箔のあともあります。色のちがいを探しましょう。",
      kata: ["mat", "color"],
    },
  ],
  stories: [
    {
      title: "五つの仏",
      body: "不空成就如来は、密教の五つの仏（五智如来）の一つです。",
    },
    {
      title: "カシミールから",
      body: "様式には、カシミールの影響がはっきり見られますが、西チベットで作られたと考えられています。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "カシミールの様式を受けた西チベットの像" },
    { key: "技術", score: 5, why: "銀と青銅と銅の組み合わせ" },
    { key: "希少性", score: 4, why: "10〜11世紀の西チベットの像" },
    { key: "物語", score: 3, why: "五つの仏の一つ" },
    { key: "影響", score: 4, why: "チベットの仏教美術を知る例" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "mandala",
      text: "チベットの仏教美術どうし。マンダラの絵と、金属の仏を比べましょう。",
    },
    {
      id: "javatriad",
      text: "10世紀の小さな金属の仏どうし。ジャワの三尊と、チベットの仏を比べましょう。",
    },
  ],
  kata: ["icon", "sym", "order", "mat", "color", "butsuzo"],
  quiz: [
    {
      q: "四つ又の金剛杵は、何を表していますか。",
      a: "悟りがいなずまのように速く来ること",
      why: "不空成就如来のしるし。",
    },
    {
      q: "台座の下にいる乗り物は何ですか。",
      a: "鳥のガルダ",
      why: "ひざまずいている。",
    },
    {
      q: "様式に影響が見られるのはどこですか。",
      a: "カシミール",
      why: "作られたのは西チベットと考えられる。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Amoghasiddhi, the Transcendent Buddha of the North」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/38258",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/38258）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/38258",
    },
  ],
  checkedAt: "2026-12-02",
};
