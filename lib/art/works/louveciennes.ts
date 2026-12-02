import type { ArtWork } from "../types";

// ヴェルサイユからルーヴシエンヌへの道（アルフレッド・シスレー）。基本データはメトロポリタン美術館の公式 API（objects/437685）、内容は作品ページで確認（2026-12-02）。
// おそらく1879年・油彩・カンヴァス・45.7×55.9cm・1964年 リチャード・ロジャース夫妻寄贈（64.154.2）・展示室824・
// 作品ページ：1870年代、シスレーはモネやピサロと同じく、パリと、急に郊外化していく北や西の村々を結ぶ道・橋・水路をよく描いた・
// ルーヴシエンヌの町の近く、ヴェルサイユとサン＝ジェルマン＝アン＝レーを結ぶ大通りの場所・荷車を押す労働者と、黒い上等なスーツにシルクハットの男性＝昔ながらの田舎のくらしと近代の都会の社会の対比・
// ゆるく、ざっとした筆づかいは、1870年代後半のシスレーの技法の特徴。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。シスレー2点目。基準は villeneuve.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const LOUVECIENNES: ArtWork = {
  id: "louveciennes",
  group: "seiyo",
  title: "ヴェルサイユからルーヴシエンヌへの道",
  artist: "アルフレッド・シスレー",
  hitokoto:
    "雲の多い空と、風にゆれる木々。パリ郊外の道を、荷車を押す人とシルクハットの紳士が歩く。",
  data: [
    ["制作", "1879年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦45.7×横55.9cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/louveciennes.jpg",
    width: 1400,
    height: 1149,
    alt: "左に大きな木、青灰色の雲の空。右へのびる道に、荷車を押す人と黒い服の男性が小さく見える。左下にシスレーのサイン",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "アルフレッド・シスレー",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:The_Road_from_Versailles_to_Louveciennes_MET_DT1871.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「The Road from Versailles to Louveciennes」",
    url: "https://www.metmuseum.org/en/art/collection/search/437685",
  },
  points: [
    {
      title: "道を行く2人",
      body: "荷車を押す労働者と、黒いスーツにシルクハットの男性。昔ながらの田舎のくらしと、近代の都会の社会の対比を表すとされます。",
      kata: ["icon"],
    },
    {
      title: "ざっとした筆づかい",
      body: "木の葉や雲を、ゆるく、ざっとした筆づかいで描いています。1870年代後半のシスレーの特徴です。",
      kata: ["style"],
    },
    {
      title: "空と木",
      body: "画面の多くを、雲の空と大きな木がしめています。人物は道の上に小さく描かれています。",
      kata: ["comp"],
    },
  ],
  stories: [
    {
      title: "郊外へのびる道",
      body: "1870年代、シスレーはモネやピサロと同じく、パリと、急に郊外化していく村々を結ぶ道や橋、水路をよく描きました。",
    },
    {
      title: "ルーヴシエンヌの近く",
      body: "描かれたのは、ルーヴシエンヌの町の近く、ヴェルサイユとサン＝ジェルマン＝アン＝レーを結ぶ大通りです。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "郊外の道という身近な景色を描く" },
    { key: "技術", score: 4, why: "ざっとした筆で空と木の動きを出す" },
    { key: "希少性", score: 3, why: "シスレーの風景画はいくつも残る" },
    { key: "物語", score: 3, why: "田舎のくらしと都会の対比" },
    { key: "影響", score: 3, why: "印象派の郊外風景の1点" },
  ],
  price: {
    anchor: {
      title: "夏のモレ＝シュル＝ロワンの橋",
      artist: "アルフレッド・シスレー",
      sale: "2025年10月、クリスティーズ（ロンドン）。194万ポンド",
      year: 2025,
      usd: 2_590_000,
      usdLabel: "約259万ドル（記事の金額）",
      source: {
        label:
          "HENI「Alfred Sisley Work Sells for $2.59m to Deliver a 2% Annualized Return」",
        url: "https://heni.com/news/article/alfred-sisley-le-pont-de-moret-sur-loing-en-ete-2025-10-15-18-30-00-00-00",
      },
      rule: "① 同じ作者の作品。シスレーの絵画の、近年の落札例（同じ橋の主題）",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術4・希少性3・物語2・影響3",
      views: 28_487,
      viewsNote:
        "基準の作品の記事がないため、作者「アルフレッド・シスレー」の記事でくらべた",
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
      id: "villeneuve",
      text: "同じシスレー。パリ近くの橋の絵と、郊外の道の絵を比べましょう。",
    },
    {
      id: "jalais",
      text: "同じ印象派のピサロ。ポントワーズの丘の風景と比べましょう。",
    },
  ],
  kata: ["icon", "style", "comp"],
  quiz: [
    {
      q: "道を行く2人の人物は、何の対比を表すとされていますか。",
      a: "昔ながらの田舎のくらしと、近代の都会の社会",
      why: "荷車を押す労働者と、シルクハットの男性。",
    },
    {
      q: "1870年代、シスレーやモネ、ピサロがよく描いたものは何ですか。",
      a: "パリと郊外の村々を結ぶ道・橋・水路",
      why: "村々は急に郊外化していた。",
    },
    {
      q: "この道は、ヴェルサイユとどこを結ぶ大通りですか。",
      a: "サン＝ジェルマン＝アン＝レー",
      why: "ルーヴシエンヌの町の近く。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「The Road from Versailles to Louveciennes」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/437685",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437685）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437685",
    },
    {
      label:
        "HENI「Alfred Sisley Work Sells for $2.59m to Deliver a 2% Annualized Return」",
      url: "https://heni.com/news/article/alfred-sisley-le-pont-de-moret-sur-loing-en-ete-2025-10-15-18-30-00-00-00",
    },
  ],
  checkedAt: "2026-12-02",
};
