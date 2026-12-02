import type { ArtWork } from "../types";

// サンコファの鳥の金の分銅。基本データはメトロポリタン美術館の公式 API（objects/317688）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイドなし。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const SANKOFA: ArtWork = {
  id: "sankofa",
  group: "sekai",
  title: "サンコファの鳥の金の分銅",
  artist: "アカンの人びと（ガーナ）",
  hitokoto:
    "前に飛びながら、頭はうしろへ。「過去から学ぶのはまちがいではない」ということわざの鳥。",
  data: [
    ["制作", "18〜19世紀（アカンの人びと）"],
    ["形", "金をはかる分銅"],
    ["材料", "真鍮"],
    ["大きさ", "高さ約4.4cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/sankofa.jpg",
    width: 1161,
    height: 1200,
    alt: "小さな真鍮の分銅。台の上に鳥がいて、首を大きくうしろへ曲げ、頭が背中の上で輪のようになっている",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "アカンの工人",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Gold_Weight-_Bird_(Sankofa)_MET_DP102133.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Sankofa bird gold weight」",
    url: "https://www.metmuseum.org/en/art/collection/search/317688",
  },
  points: [
    {
      title: "うしろを向く頭",
      body: "鳥は首を大きくうしろへ曲げています。前に飛びながら頭をうしろへ向ける、神話の鳥がもとになっているとされます。",
      kata: ["icon", "comp"],
    },
    {
      title: "ことわざの形",
      body: "サンコファの形は、「うしろをふり返って学ぶのはまちがいではない」というアカンのことわざから来ています。",
      kata: ["sym", "words"],
    },
    {
      title: "小さな真鍮",
      body: "高さ4センチほどの真鍮の分銅です。小さな形のなかの細工を見ましょう。",
      kata: ["mat", "kogei"],
    },
  ],
  stories: [
    {
      title: "金の交易",
      body: "アカンの人びとは14世紀から、ポルトガルやスペインと広く交易をしていました。ヨーロッパやイスラームの商人との交易では、いろいろな複雑なはかり方を使い分けました。",
    },
    {
      title: "金と王の力",
      body: "アカンの社会では、金は権威や王の位、聖なるものと深く結びついていました。宮廷の儀式では、金がふんだんに使われました。",
    },
    {
      title: "ことばの力",
      body: "アカンの社会では、たくみな話し方とことわざの解き方がとても大切にされます。ことわざは、分銅をふくむ多くの美術の形のもとになっています。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "ことわざを小さな形にした" },
    { key: "技術", score: 4, why: "小さな真鍮の細工" },
    { key: "希少性", score: 3, why: "アカンの分銅の一つ" },
    { key: "物語", score: 5, why: "過去から学ぶということわざ" },
    { key: "影響", score: 4, why: "アカンの美術とことばの結びつき" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "beninplaque",
      text: "西アフリカの真鍮の作品どうし。ベニンの飾り板と、アカンの分銅を比べましょう。",
    },
    {
      id: "bull",
      text: "小さな金属の動物どうし。原エラムの銀の牛と、アカンの鳥を比べましょう。",
    },
  ],
  kata: ["icon", "comp", "sym", "words", "mat", "kogei"],
  quiz: [
    {
      q: "サンコファの鳥は、頭をどちらに向けていますか。",
      a: "うしろ",
      why: "前に飛びながら頭をうしろへ。",
    },
    {
      q: "サンコファのことわざは、どんな意味ですか。",
      a: "うしろをふり返って学ぶのはまちがいではない",
      why: "アカンのことわざ。",
    },
    {
      q: "この分銅は何に使われましたか。",
      a: "金をはかる",
      why: "アカンは14世紀からヨーロッパと交易した。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Sankofa bird gold weight」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/317688",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/317688）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/317688",
    },
  ],
  checkedAt: "2026-12-02",
};
