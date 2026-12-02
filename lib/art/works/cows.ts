import type { ArtWork } from "../types";

// 牛を呼び集める（ジャン＝フランソワ・ミレー）。基本データはメトロポリタン美術館の公式 API（objects/437095）、内容は作品ページで確認（2026-12-02）。
// 1872年ごろ・油彩・板・94.6×64.8cm・1950年 アーサー・ホイットニー夫人寄贈（50.151）・現在は展示されていない・
// 作品ページ：ミレーは1872年8月の手紙でこの絵にふれ、一日の終わりに角笛を吹いて牛を集める牛飼いの場面と書いた・同じ主題を1857〜58年の木炭画と1866年のパステルでも描いた。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。ミレー2点目。基準は haystacks.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const COWS: ArtWork = {
  id: "cows",
  group: "seiyo",
  title: "牛を呼び集める",
  artist: "ジャン＝フランソワ・ミレー",
  hitokoto:
    "夕焼けの空の下、丘の上で角笛を吹く牛飼い。一日の終わりに、牛たちを呼び集めている。",
  data: [
    ["制作", "1872年ごろ"],
    ["材料", "油彩・板"],
    ["大きさ", "縦94.6×横64.8cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/cows.jpg",
    width: 827,
    height: 1200,
    alt: "オレンジ色の夕焼け空。右上の岩の上で、杖を持った人が角笛を吹く。手前の暗い坂道に白い牛と茶色の牛、遠くの丘にも牛が見える",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ジャン＝フランソワ・ミレー",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Calling_the_Cows_Home_MET_DP345570.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Calling the Cows Home」",
    url: "https://www.metmuseum.org/en/art/collection/search/437095",
  },
  points: [
    {
      title: "角笛を吹く人",
      body: "右上の岩の上で、牛飼いが角笛を吹いています。空を背にした黒い姿が、遠くからでもわかります。",
      kata: ["comp"],
    },
    {
      title: "夕焼けの空",
      body: "空はオレンジ色に染まり、地面は暗くなりかけています。一日の終わりの時間です。",
      kata: ["light"],
    },
    {
      title: "集まってくる牛",
      body: "手前の坂道には白い牛と茶色の牛。遠くの丘の上にも牛の姿が見えます。",
      kata: ["comp"],
    },
  ],
  stories: [
    {
      title: "手紙に書いた絵",
      body: "ミレーは1872年8月の手紙でこの絵にふれ、一日の終わりに角笛を吹いて牛を集める牛飼いの場面だと書いています。",
    },
    {
      title: "くりかえし描いた主題",
      body: "ミレーは同じ主題を、1857〜58年の木炭画、1866年のパステルでも描いています。この油彩はそのあとの作品です。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "夕焼けの空に人の姿を黒く浮かべた" },
    { key: "技術", score: 4, why: "暮れていく光と暗い地面" },
    { key: "希少性", score: 3, why: "同じ主題の木炭画やパステルもある" },
    { key: "物語", score: 3, why: "手紙に書かれた、一日の終わりの仕事" },
    { key: "影響", score: 3, why: "農村のくらしを描いたミレーの1点" },
  ],
  price: {
    anchor: {
      title: "子を見守る農婦",
      artist: "ジャン＝フランソワ・ミレー",
      sale: "2024年10月、クリスティーズ（ニューヨーク）",
      year: 2024,
      usd: 302_400,
      usdLabel: "約30万ドル（記事の金額、手数料込み）",
      source: {
        label:
          "HENI「Jean Francois Millet Leads Christie's $1.92m 'European Art' Auction in New York」",
        url: "https://heni.com/news/article/jean-francois-millet-leads-christie-s-1-92m-european-art-auction-in-new-york-2024-10-09t10-00-00-04",
      },
      rule: "① 同じ作者の作品。ミレーの近年の落札例（落札最高額は確かめられなかった）",
      scoreTotal: 12,
      scoreWhy: "革新性2・技術3・希少性2・物語3・影響2",
      views: 65_986,
      viewsNote:
        "基準の作品の記事がないため、作者「ジャン＝フランソワ・ミレー」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの日本語版 Wikipedia の記事が見つからないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "haystacks",
      text: "同じミレー。秋の干し草の山と羊の群れの絵と、夕暮れに牛を呼び集める絵を比べましょう。",
    },
    {
      id: "calves",
      text: "同じ19世紀フランスで動物を描いたローザ・ボヌール。牛の描き方を比べましょう。",
    },
  ],
  kata: ["light", "comp"],
  quiz: [
    {
      q: "牛飼いは、牛を集めるために何を吹いていますか。",
      a: "角笛",
      why: "ミレーが1872年8月の手紙に書いた場面。",
    },
    {
      q: "この絵は、一日のうちのいつごろの場面ですか。",
      a: "一日の終わり（夕方）",
      why: "空がオレンジ色に染まっている。",
    },
    {
      q: "ミレーは同じ主題を、油彩のほかに何で描きましたか。",
      a: "木炭画とパステル",
      why: "1857〜58年と1866年。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Calling the Cows Home」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/437095",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437095）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437095",
    },
  ],
  checkedAt: "2026-12-02",
};
