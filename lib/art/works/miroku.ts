import type { ArtWork } from "../types";

// 弥勒仏の祭壇。基本データはメトロポリタン美術館の公式 API（objects/53474）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイドなし。同じ美術館の 42162（524年の銘のある祭壇）とは別の作品。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const MIROKU: ArtWork = {
  id: "miroku",
  group: "sekai",
  title: "弥勒仏の祭壇",
  reading: "みろくぶつのさいだん",
  artist: "中国・北魏",
  hitokoto:
    "炎の光の中から、未来の仏があらわれる。高さ約59センチの、金色の小さな祭壇。",
  data: [
    ["制作", "525〜530年ごろ（中国・北魏。年の銘はない）"],
    ["形", "祭壇（7つの部分の組み合わせ）"],
    ["材料", "金銅（銅に金をほどこしたもの）"],
    ["大きさ", "高さ59.1×幅38.1×奥行19.1cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/miroku.jpg",
    width: 901,
    height: 1200,
    alt: "四本足の台の上に立つ金色の仏の像。うしろに炎の形の大きな光背があり、左右に小さな像、手前に香炉が置かれている",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "北魏の工人",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E5%BD%8C%E5%8B%92%E4%BD%9B-Altarpiece_dedicated_to_the_Buddha_Maitreya_(Mile_fo)_MET_DP217570.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Buddha Maitreya (Mile) altarpiece」",
    url: "https://www.metmuseum.org/en/art/collection/search/53474",
  },
  points: [
    {
      title: "炎の光背",
      body: "仏のうしろの大きな板は、炎の形をした光背です。美術館は、弥勒が炎の光の中からあらわれる姿だと説明しています。",
      kata: ["icon", "butsuzo"],
    },
    {
      title: "7つの部分",
      body: "この祭壇は、台の上の仏、炎の光背、香炉、2体の菩薩、2体の僧の、7つの部分でできています。まん中の仏から、まわりへ目を動かしましょう。",
      kata: ["order", "comp"],
    },
    {
      title: "金と緑",
      body: "金色は、銅の上にほどこした金です。緑色に見えるところも探してみましょう。",
      kata: ["mat", "color"],
    },
  ],
  stories: [
    {
      title: "弥勒とは",
      body: "弥勒は、次にさとりを開くとされる存在です。仏教のなかで、菩薩としても仏としてもうやまわれるのは弥勒だけだと、美術館は説明しています。",
    },
    {
      title: "地上におりる",
      body: "この祭壇は、信じる人びとを救うために、弥勒が地上におりてくるところを表しています。",
    },
    {
      title: "広まった信仰",
      body: "中国では、5世紀の終わりから6世紀に、弥勒への信仰が広まりました。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "像と光背とまわりの像を組み合わせた祭壇" },
    { key: "技術", score: 5, why: "透かしのある光背など細かな金銅の細工" },
    { key: "希少性", score: 5, why: "6世紀前半の金銅の祭壇がそろって残る" },
    { key: "物語", score: 4, why: "未来の仏が地上におりる場面" },
    { key: "影響", score: 4, why: "北魏の仏教美術を知る手がかり" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "mathurabuddha",
      text: "立つ仏の像どうし。インドの石の仏と、中国の金銅の仏を比べましょう。",
    },
    {
      id: "suigetsu",
      text: "仏教の美術どうし。北魏の金銅の祭壇と、高麗の絹の絵を比べましょう。",
    },
  ],
  kata: ["icon", "butsuzo", "order", "comp", "mat", "color"],
  quiz: [
    {
      q: "仏のうしろの大きな板は、何の形ですか。",
      a: "炎",
      why: "弥勒が炎の光の中からあらわれる。",
    },
    {
      q: "弥勒は、どんな存在ですか。",
      a: "次にさとりを開くとされる存在",
      why: "菩薩としても仏としてもうやまわれる。",
    },
    {
      q: "この祭壇の材料は何ですか。",
      a: "金銅（銅に金をほどこしたもの）",
      why: "北魏の525〜530年ごろ。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Buddha Maitreya (Mile) altarpiece」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/53474",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/53474）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/53474",
    },
  ],
  checkedAt: "2026-12-02",
};
