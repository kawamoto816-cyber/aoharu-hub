import type { ArtWork } from "../types";

// 荒野の聖アントニウス（サーノ・ディ・ピエトロ）。基本データはメトロポリタン美術館の公式 API（objects/458967）、内容は作品ページで確認（2026-12-02）。
// 1440年ごろ・テンペラと金・板・47.6×34.6cm・1975年 ロバート・リーマン・コレクション（1975.1.27）・展示室956・
// 作品ページ：隠者の聖アントニウス（大アントニウス）の生涯の連作の1枚・荒れた土地と動物は聖人が受けた誘惑の象徴・左下の金の山（今は削られている）は聖人がしりぞけた、心をひきつける世の富の象徴・
// 8枚のうちの6枚目で、中央の聖アントニウスの絵か像のまわりに縦に並べられていたとみられる・長く「オッセルヴァンツァの画家」の作とされてきたが、今は若いころのサーノ・ディ・ピエトロとされる。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。サーノ2点目。基準は bernardino.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const ANTHONY: ArtWork = {
  id: "anthony",
  group: "seiyo",
  title: "荒野の聖アントニウス",
  artist: "サーノ・ディ・ピエトロ",
  hitokoto:
    "夕焼けの空の下、枯れ木の荒野を歩く年老いた聖人。誘惑に負けず、ひとり祈りの生活を続けた隠者の物語。",
  data: [
    ["制作", "1440年ごろ"],
    ["材料", "テンペラと金・板"],
    ["大きさ", "縦47.6×横34.6cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/anthony.jpg",
    width: 872,
    height: 1200,
    alt: "オレンジ色の夕焼け空、なだらかな丘と枯れ木の荒野。右下に金の光輪の白いひげの老人が杖を持って立つ。奥に赤い建物、道に動物",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "サーノ・ディ・ピエトロ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Saint_Anthony_the_Abbot_in_the_Wilderness_MET_DT706.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Saint Anthony the Abbot in the Wilderness」",
    url: "https://www.metmuseum.org/en/art/collection/search/458967",
  },
  points: [
    {
      title: "荒れた土地と動物",
      body: "枯れ木の荒野や動物たちは、聖人が受けた誘惑の象徴です。",
      kata: ["icon"],
    },
    {
      title: "消された金の山",
      body: "左下には、もとは金の山が描かれていました。聖人がしりぞけた、心をひきつける世の富の象徴です。今は削られています。",
      kata: ["icon"],
    },
    {
      title: "夕焼けの空",
      body: "空は夕焼けで、丘はなだらかな形にまとめられています。",
      kata: ["light", "style"],
    },
  ],
  stories: [
    {
      title: "8枚の連作",
      body: "聖アントニウスの生涯を描いた8枚の連作の6枚目です。中央の聖アントニウスの絵か像のまわりに、縦に並べられていたとみられます。",
    },
    {
      title: "名前のなかった画家",
      body: "この絵は長いあいだ「オッセルヴァンツァの画家」とよばれる画家の作とされてきました。今は、若いころのサーノ・ディ・ピエトロだと考えられています。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "荒野と動物で誘惑を表す" },
    { key: "技術", score: 4, why: "夕焼けの空となだらかな丘" },
    { key: "希少性", score: 4, why: "8枚の連作の1枚" },
    { key: "物語", score: 4, why: "誘惑に負けない隠者と、画家の正体" },
    { key: "影響", score: 3, why: "シエナ派の物語画の1点" },
  ],
  price: {
    anchor: {
      title:
        "聖母子と福音書記者聖ヨハネ、聖ヒエロニムス（持ち運べる三連祭壇画）",
      artist: "サーノ・ディ・ピエトロ",
      sale: "2018年5月、サザビーズ（ニューヨーク）",
      year: 2018,
      usd: 1_600_000,
      usdLabel: "約160万ドル（記事の金額）",
      source: {
        label:
          "artdaily「Sotheby's Sales of European Art and Master Paintings total $23.4 million in New York」",
        url: "https://artdaily.com/news/104836/images/close.gif",
      },
      rule: "① 同じ作者の作品。サーノの落札最高額（記事の時点）",
      scoreTotal: 15,
      scoreWhy:
        "革新性2・技術4・希少性4・物語3・影響2（完全な形で残る三連祭壇画）",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "日本語版 Wikipedia に作品の記事も作者の記事も見つからないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "bernardino",
      text: "同じサーノ・ディ・ピエトロ。1人の聖人を立たせた板と、荒野を歩く聖人の物語の場面を比べましょう。",
    },
    {
      id: "agony",
      text: "これも風景の中の祈りの場面。ラファエロの「オリーブ山の祈り」と比べましょう。",
    },
  ],
  kata: ["icon", "light", "style"],
  quiz: [
    {
      q: "荒れた土地と動物は、何の象徴ですか。",
      a: "聖人が受けた誘惑",
      why: "メトロポリタン美術館の解説より。",
    },
    {
      q: "左下にもとは描かれていて、今は削られているものは何ですか。",
      a: "金の山",
      why: "心をひきつける世の富の象徴。",
    },
    {
      q: "この絵は長いあいだ、だれの作とされてきましたか。",
      a: "「オッセルヴァンツァの画家」",
      why: "今は若いころのサーノ・ディ・ピエトロとされる。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Saint Anthony the Abbot in the Wilderness」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/458967",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/458967）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/458967",
    },
  ],
  checkedAt: "2026-12-02",
};
