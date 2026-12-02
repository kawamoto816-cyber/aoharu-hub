import type { ArtWork } from "../types";

// 若い夫婦のいる室内（ピーテル・デ・ホーホ）。基本データはメトロポリタン美術館の公式 API（objects/436675）、内容は作品ページで確認（2026-12-02）。
// おそらく1662〜65年ごろ・油彩・カンヴァス・54.9×62.9cm・1913年ベンジャミン・アルトマン遺贈（14.40.613）・
// 作品ページ：デ・ホーホは部屋に差しこむ光をとらえた室内画が得意・寝室で若い夫婦が過ごすひととき、女性は壁の鏡を見つめ、男性は犬と遊ぶ・
// アムステルダムで活動していた1660年代初め〜半ばの作品・開いた戸口、窓のカーテン、囲いのあるベッド、奥の壁と窓という同じ組み立ては1658〜60年ごろの作品（ワシントン・ナショナル・ギャラリー「寝室」など）にも見られる。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。作者「ピーテル・デ・ホーホ」の記事 3,888。
// 基準：HENI 2025年2月「カードをする人々」クリスティーズ・ニューヨーク 199万ドル（記録ではなく近年の落札例）。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const HOOCHCOUPLE: ArtWork = {
  id: "hoochcouple",
  group: "seiyo",
  title: "若い夫婦のいる室内",
  artist: "ピーテル・デ・ホーホ",
  hitokoto:
    "窓から光が差しこむ寝室。鏡を見る妻と、犬と遊ぶ夫。オランダの家の、なにげない一瞬。",
  data: [
    ["制作", "1662〜65年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦54.9×横62.9cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/hoochcouple.jpg",
    width: 1400,
    height: 1242,
    alt: "市松模様の床の部屋。右の窓から光が入る。いすに座る長い髪の男性と、そばに立つ赤いスカートの女性。左手前に小さな犬、奥に開いた戸口と、囲いのあるベッド",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ピーテル・デ・ホーホ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Interior_with_a_Young_Couple_MET_DP145906.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Interior with a Young Couple」",
    url: "https://www.metmuseum.org/en/art/collection/search/436675",
  },
  points: [
    {
      title: "差しこむ光",
      body: "右の窓から光が入り、女性や床を明るくしています。デ・ホーホは、部屋に差しこむ光をとらえた室内画を得意としました。",
      kata: ["light"],
    },
    {
      title: "鏡と犬",
      body: "女性は壁の鏡を見つめ、男性は犬と遊んでいます。夫婦が寝室で過ごす、ふだんの一瞬です。",
      kata: ["icon"],
    },
    {
      title: "開いた戸口",
      body: "左には開いた戸口があり、その先に別の部屋が見えます。部屋の奥行きを感じさせる組み立てです。",
      kata: ["comp"],
    },
  ],
  stories: [
    {
      title: "アムステルダムのころ",
      body: "この絵は1660年代の初めから半ば、デ・ホーホがアムステルダムで活動していたころの作品です。",
    },
    {
      title: "くりかえした組み立て",
      body: "開いた戸口、窓のカーテン、囲いのあるベッド。同じ組み立ては、1658〜60年ごろの「寝室」（ワシントン・ナショナル・ギャラリー）などにも見られます。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "戸口の先に別の部屋を見せる組み立て" },
    { key: "技術", score: 4, why: "窓から入る光と床の模様" },
    { key: "希少性", score: 3, why: "同じ組み立ての作品がほかにもある" },
    { key: "物語", score: 3, why: "夫婦と犬の、家の中の一瞬" },
    { key: "影響", score: 3, why: "オランダの室内画の1点" },
  ],
  price: {
    anchor: {
      title: "テーブルでカードをする人々",
      artist: "ピーテル・デ・ホーホ",
      sale: "2025年2月、クリスティーズ（ニューヨーク）。199万ドル",
      year: 2025,
      usd: 1_990_000,
      usdLabel: "199万ドル（記事の金額）",
      source: {
        label:
          "HENI「Pieter de Hooch Work Sells for Nearly $2m But Delivers a 2% Negative Return」",
        url: "https://heni.com/news/article/pieter-de-hooch-card-players-at-a-table-2025-02-05",
      },
      rule: "① 同じ作者の作品。デ・ホーホの絵画の、近年の落札例（同じ室内画）",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術4・希少性3・物語2・影響3",
      views: 3_888,
      viewsNote:
        "基準の作品の記事がないため、作者「ピーテル・デ・ホーホ」の記事でくらべた",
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
      id: "pitcher",
      text: "同じころのオランダの室内画。窓の光の中に立つフェルメールの女性と比べましょう。",
    },
    {
      id: "merrycompany",
      text: "同じオランダのヤン・ステーン。外のテラスでのにぎやかな場面と、静かな寝室を比べましょう。",
    },
  ],
  kata: ["light", "comp", "icon"],
  quiz: [
    {
      q: "デ・ホーホが得意とした室内画は、何をとらえた絵ですか。",
      a: "部屋に差しこむ光",
      why: "メトロポリタン美術館の解説より。",
    },
    {
      q: "この絵の女性は、何を見つめていますか。",
      a: "壁の鏡",
      why: "男性は犬と遊んでいる。",
    },
    {
      q: "この絵は、デ・ホーホがどの町で活動していたころの作品ですか。",
      a: "アムステルダム",
      why: "1660年代の初めから半ばの作品。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Interior with a Young Couple」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/436675",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/436675）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436675",
    },
    {
      label:
        "HENI「Pieter de Hooch Work Sells for Nearly $2m But Delivers a 2% Negative Return」（2025年）",
      url: "https://heni.com/news/article/pieter-de-hooch-card-players-at-a-table-2025-02-05",
    },
  ],
  checkedAt: "2026-12-02",
};
