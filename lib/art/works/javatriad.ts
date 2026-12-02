import type { ArtWork } from "../types";

// 観音と金剛手をしたがえた仏の三尊像。基本データはメトロポリタン美術館の公式 API（objects/72498）、内容は作品ページと音声ガイド7913で確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const JAVATRIAD: ArtWork = {
  id: "javatriad",
  group: "sekai",
  title: "観音と金剛手をしたがえた仏の三尊像",
  artist: "インドネシア（ジャワ）",
  hitokoto: "7つの部品を組み合わせた、高さ約30センチの青銅の三尊。",
  data: [
    ["制作", "10世紀後半（インドネシア、東ジャワ時代の初め）"],
    ["形", "三尊像（7つの部品）"],
    ["材料", "青銅"],
    ["大きさ", "高さ29.2×幅21.9×奥行12.7cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/javatriad.jpg",
    width: 985,
    height: 1200,
    alt: "青銅の三尊像。まん中に台座に座る仏、左右に少し小さな菩薩が座る。それぞれのうしろに光背と、上に傘のような飾りがある。台座の中央に小さな獅子",
    note: "写真のふちを少し切りとっています。",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ジャワの工人",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:MET_ASA501.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「Enthroned Buddha Attended by the Bodhisattvas Avalokiteshvara and Vajrapani」",
    url: "https://www.metmuseum.org/en/art/collection/search/72498",
  },
  points: [
    {
      title: "説法の手",
      body: "まん中の仏は、手を上げて教えを説くしぐさをしています。釈迦か毘盧遮那（びるしゃな）仏と考えられます。",
      kata: ["butsuzo", "icon"],
    },
    {
      title: "台座の獅子",
      body: "台座のまん中から獅子が出ています。獅子は、仏の一族の名前にかかわるしるしです。",
      kata: ["sym", "order"],
    },
    {
      title: "左右の菩薩",
      body: "左には観音、右には金剛手が座り、それぞれの乗り物の動物がそえられています。",
      kata: ["butsuzo", "comp"],
    },
  ],
  stories: [
    {
      title: "7つの部品",
      body: "この像は、別々に鋳た7つの部品でできています。残っているジャワの青銅像のなかで、特に手のこんだものの一つです。",
    },
    {
      title: "東ジャワの姿",
      body: "ほっそりした体つきと角ばった顔立ちから、東ジャワ時代の初めの作とわかります。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "7つの部品を組み合わせた三尊" },
    { key: "技術", score: 5, why: "小さな青銅に細かな表現" },
    { key: "希少性", score: 4, why: "ジャワの青銅像で特に手のこんだもの" },
    { key: "物語", score: 3, why: "仏と二人の菩薩" },
    { key: "影響", score: 4, why: "東ジャワの仏教美術を知る例" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "miroku",
      text: "小さな金銅・青銅の仏の祭壇どうし。北魏の弥勒と、ジャワの三尊を比べましょう。",
    },
    {
      id: "mathurabuddha",
      text: "インドから広がった仏像どうし。マトゥラーの仏と、ジャワの仏を比べましょう。",
    },
  ],
  kata: ["butsuzo", "icon", "sym", "order", "comp", "mat"],
  quiz: [
    {
      q: "この像はいくつの部品でできていますか。",
      a: "7つ",
      why: "別々に鋳て組み合わせた。",
    },
    {
      q: "台座の獅子は何にかかわるしるしですか。",
      a: "仏の一族の名前",
      why: "台座のまん中から出ている。",
    },
    {
      q: "左に座る菩薩はだれですか。",
      a: "観音",
      why: "右は金剛手。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Enthroned Buddha Attended by the Bodhisattvas Avalokiteshvara and Vajrapani」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/72498",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/72498）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/72498",
    },
  ],
  checkedAt: "2026-12-02",
};
