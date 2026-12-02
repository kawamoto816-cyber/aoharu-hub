import type { ArtWork } from "../types";

// かぶりものをつけた中空の坐像（オルメカの「赤ちゃん」）。基本データはメトロポリタン美術館の公式 API（objects/313327）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイドなし。ラベルの幼児の供犠の記述はページに入れない。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const OLMEC: ArtWork = {
  id: "olmec",
  group: "sekai",
  title: "かぶりものをつけた中空の坐像（オルメカの「赤ちゃん」）",
  artist: "ラス・ボカスの作り手（オルメカ）",
  hitokoto:
    "指を口にくわえ、上を見る。3000年前のメキシコで作られた、ふっくらした赤ちゃんの像。",
  data: [
    ["制作", "紀元前1200〜800年（オルメカ、メキシコ・プエブラ州ラス・ボカス）"],
    ["形", "中空の像"],
    ["材料", "焼き物（白い土）、辰砂、赤土"],
    ["大きさ", "高さ34×幅31.8×奥行14.6cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/olmec.jpg",
    width: 960,
    height: 1200,
    alt: "白い土で作られた、ふっくらした赤ちゃんのような坐像。足を開いて座り、片手を口もとに当てて上を見上げている。頭には赤いかぶりもの",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ラス・ボカスの作り手",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Seated_Figure_MET_DT1249.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Seated hollow figure with helmet」",
    url: "https://www.metmuseum.org/en/art/collection/search/313327",
  },
  points: [
    {
      title: "赤ちゃんのしぐさ",
      body: "上を見上げ、手を口に当てています。足を開いて座る姿勢も、ふっくらした体も、人間の赤ちゃんのようです。",
      kata: ["order", "comp"],
    },
    {
      title: "白と赤",
      body: "きめの細かい白い土で中が空っぽの像を作り、白い泥と赤い顔料でいろどっています。",
      kata: ["mat", "color"],
    },
    {
      title: "ふつうの人ではないしるし",
      body: "体にある文様と、変わったかぶりものが、この像をただの人間とは区別しています。",
      kata: ["icon", "sym"],
    },
  ],
  stories: [
    {
      title: "オルメカの「赤ちゃん」",
      body: "この像は、オルメカの「赤ちゃん」と呼ばれる像のなかでも、最もすぐれた例の一つとされています。",
    },
    {
      title: "赤いかぶりもの",
      body: "かぶりものは、辰砂と赤土で赤くぬられています。墓に置かれたとき、墓に塗るのに使われたのかもしれないとされています。",
    },
    {
      title: "高地の遺跡",
      body: "この像は、メキシコのプエブラ州の高地にある遺跡、ラス・ボカスから出たとされています。同じような像は、ほかの遺跡からも見つかっています。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "赤ちゃんの姿で特別な存在を表した" },
    { key: "技術", score: 4, why: "白い土で作った大きな中空の像" },
    { key: "希少性", score: 5, why: "約3000年前のオルメカの坐像" },
    { key: "物語", score: 4, why: "オルメカ美術の大切な主題" },
    { key: "影響", score: 3, why: "オルメカの美術を知る手がかり" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "djenne",
      text: "土で作った座る人の像どうし。マリのうずくまる人と、オルメカの赤ちゃんを比べましょう。",
    },
    {
      id: "bull",
      text: "人のようで人でない姿どうし。原エラムの銀の牛と、オルメカの赤ちゃんを比べましょう。",
    },
  ],
  kata: ["order", "comp", "mat", "color", "icon", "sym"],
  quiz: [
    {
      q: "この像は、何をしているように見えますか。",
      a: "上を見上げ、手を口に当てている",
      why: "赤ちゃんの姿勢と体つき。",
    },
    {
      q: "かぶりものの赤は、何でぬられていますか。",
      a: "辰砂と赤土",
      why: "墓に塗るのに使われたのかもしれない。",
    },
    {
      q: "この像をただの人間と区別しているのは何ですか。",
      a: "体の文様と変わったかぶりもの",
      why: "オルメカ美術では特別な赤ちゃんが大切だった。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Seated hollow figure with helmet」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/313327",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/313327）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/313327",
    },
  ],
  checkedAt: "2026-12-02",
};
