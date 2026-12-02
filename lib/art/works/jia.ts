import type { ArtWork } from "../types";

// 青銅の酒器（斝）。基本データはメトロポリタン美術館の公式 API（objects/42170）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイドなし。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const JIA: ArtWork = {
  id: "jia",
  group: "sekai",
  title: "青銅の酒器（斝）",
  reading: "せいどうのしゅき（か）",
  artist: "中国・西周",
  hitokoto: "3本の足に、2本の柱。3000年前の祭りで酒を入れた、青銅の器。",
  data: [
    ["制作", "紀元前11世紀後半（中国・西周）"],
    ["形", "酒器（斝）"],
    ["材料", "青銅"],
    ["大きさ", "高さ（柱まで）33cm、幅26.7cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/jia.jpg",
    width: 901,
    height: 1200,
    alt: "緑色の青銅の器。ふくらんだ胴の下に3本の足、口のふちに帽子のような頭の柱が2本立ち、横に動物の頭のついた取っ手がある",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "西周の工人",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E9%9D%92%E9%8A%85%E6%96%9A-Ritual_Wine_Container_(Jia)_MET_DP219820.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Ritual Wine Container (Jia)」",
    url: "https://www.metmuseum.org/en/art/collection/search/42170",
  },
  points: [
    {
      title: "3本の足と2本の柱",
      body: "下には3本の足、口のふちには2本の柱があります。器全体の形を、下から上へ目でたどりましょう。",
      kata: ["order", "comp"],
    },
    {
      title: "動物の頭の取っ手",
      body: "横の取っ手には、動物の頭がついています。",
      kata: ["icon", "kogei"],
    },
    {
      title: "ふくらんだ胴",
      body: "胴は下のほうでふくらみ、そのまま3本の足につながっています。横から見た形を確かめましょう。",
      kata: ["comp", "mat"],
    },
  ],
  stories: [
    {
      title: "祭りの酒器のひと組",
      body: "この器は、殷と初期の周の祭りのはなやかさを伝える、酒器のひと組の一つです。",
    },
    {
      title: "1901年の発見",
      body: "このひと組は1901年に墓から出たとされ、清の終わりの役人で収集家の端方（たんぽう）のものになりました。",
    },
    {
      title: "家の富",
      body: "ひと組の器は形も作りもちがい、11点に文字があります。周が殷をたおしたころに作られ、ちがう工房で作られているので、一つの家の祖先の祭りの場に富が積み重なったのかもしれないとされています。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "3本足と2本柱の形" },
    { key: "技術", score: 5, why: "青銅を鋳た器と動物の頭" },
    { key: "希少性", score: 5, why: "紀元前11世紀の祭りの器" },
    { key: "物語", score: 4, why: "殷から周への時代の物語" },
    { key: "影響", score: 4, why: "中国の青銅器を知る手がかり" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "bull",
      text: "古代の金属の器や像どうし。原エラムの銀の牛と、周の青銅の器を比べましょう。",
    },
    {
      id: "dragonjar",
      text: "中国の器どうし。3000年前の青銅の器と、明の磁器の壺を比べましょう。",
    },
  ],
  kata: ["order", "comp", "icon", "color", "mat", "kogei"],
  quiz: [
    {
      q: "この器の足は何本ですか。",
      a: "3本",
      why: "口のふちには柱が2本。",
    },
    {
      q: "口のふちに立つ柱は何本ですか。",
      a: "2本",
      why: "足は3本。",
    },
    {
      q: "このひと組が墓から出たとされるのは何年ですか。",
      a: "1901年",
      why: "のちに端方のものになった。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Ritual Wine Container (Jia)」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/42170",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/42170）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/42170",
    },
  ],
  checkedAt: "2026-12-02",
};
