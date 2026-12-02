import type { ArtWork } from "../types";

// 集会所の柱の像（アモ）。基本データはメトロポリタン美術館の公式 API（objects/313697）、内容は作品ページで確認（2026-12-02）。メモ：art-facts/seiyo-batch1.md
// 音声ガイドは未確認。推定価格：基準にできる落札記録を出典つきで確かめられていないので、まだ計算しない。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。

export const AMO: ArtWork = {
  id: "amo",
  group: "sekai",
  title: "集会所の柱の像（アモ）",
  artist: "マオリの彫刻家（テ・アラワ）",
  hitokoto:
    "大きな目に、つき出した舌。集会所の祖先の体の一部として彫られた、マオリの木の像。",
  data: [
    ["制作", "1800年ごろ（ニュージーランド、マオリのテ・アラワ）"],
    ["形", "集会所の柱の像"],
    ["材料", "木"],
    ["大きさ", "高さ109.2×幅27.9×奥行12.7cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/amo.jpg",
    width: 808,
    height: 1200,
    alt: "こげ茶色の木を彫った細長い像。大きな丸い目と大きく開けた口から舌をつき出し、全身がうずまきやすかしの文様でおおわれている",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "マオリの彫刻家",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:House_Post_Figure_(Amo)_MET_DP314873.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Amo (house post figure)」",
    url: "https://www.metmuseum.org/en/art/collection/search/313697",
  },
  points: [
    {
      title: "つき出した舌",
      body: "大きく開けた口から舌をつき出しています。これは、敵へのいどみを表すしぐさです。",
      kata: ["icon", "sym"],
    },
    {
      title: "うでの形",
      body: "うでの表し方は、戦いの踊りを思わせるとされています。",
      kata: ["comp", "icon"],
    },
    {
      title: "全身の文様",
      body: "顔から足まで、うずまきや透かしの文様でおおわれています。木の彫りの深さと浅さを見くらべましょう。",
      kata: ["mat", "style"],
    },
  ],
  stories: [
    {
      title: "祖先の体としての家",
      body: "大きな集会所は、地域の人びとの暮らしの中心です。建物全体が、祖先の体に見立てられています。",
    },
    {
      title: "力のある祖先",
      body: "集会所の中の彫刻は、力のある祖先を表しています。この像は、テ・アラワの祖先の一人で、昔の戦士かもしれないとされています。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "建物を祖先の体に見立てる考え方" },
    { key: "技術", score: 5, why: "全身をおおう細かな彫り" },
    { key: "希少性", score: 4, why: "1800年ごろのマオリの柱の像" },
    { key: "物語", score: 4, why: "祖先と地域の結びつき" },
    { key: "影響", score: 4, why: "マオリの集会所の彫刻を知る例" },
  ],
  priceNote:
    "基準にできる落札記録を出典つきで確かめられていないため、まだ計算していません。",
  compare: [
    {
      id: "beninplaque",
      text: "建物を飾った作品どうし。ベニンの王宮の板と、マオリの集会所の柱を比べましょう。",
    },
    {
      id: "lamassu",
      text: "建物の入口や柱にかかわる像どうし。アッシリアの門の守り神と、マオリの祖先の像を比べましょう。",
    },
  ],
  kata: ["icon", "sym", "comp", "mat", "style"],
  quiz: [
    {
      q: "つき出した舌は、何を表していますか。",
      a: "敵へのいどみ",
      why: "うでの形は戦いの踊りを思わせる。",
    },
    {
      q: "マオリの集会所は、何に見立てられていますか。",
      a: "祖先の体",
      why: "地域の暮らしの中心。",
    },
    {
      q: "この像はだれを表していると考えられていますか。",
      a: "テ・アラワの祖先（昔の戦士かもしれない）",
      why: "集会所の中の彫刻は力のある祖先を表す。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Amo (house post figure)」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/313697",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/313697）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/313697",
    },
  ],
  checkedAt: "2026-12-02",
};
