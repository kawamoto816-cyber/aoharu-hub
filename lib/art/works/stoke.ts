import type { ArtWork } from "../types";

// ストーク・バイ・ネイランド（ジョン・コンスタブル）。基本データはメトロポリタン美術館の公式 API（objects/435923）、内容は作品ページで確認（2026-12-02）。
// 1810〜11年ごろ・油彩・カンヴァス・28.3×36.2cm・1926年 チャールズ・B・カーティス基金で購入（26.128）・展示室808・
// 作品ページ：1810年、叔母マーサ・スミスの注文でネイランドの教会の祭壇画を描いた・叔母を訪ねるとき、となりの村ストーク・バイ・ネイランドを通った・
// この主題を描いた3点の油彩スケッチのうち、もっとも早いもの・ほかの2点はテート・ブリテンとヴィクトリア＆アルバート博物館にある。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。コンスタブル2点目。基準は salisbury.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const STOKE: ArtWork = {
  id: "stoke",
  group: "seiyo",
  title: "ストーク・バイ・ネイランド",
  artist: "ジョン・コンスタブル",
  hitokoto:
    "大きな木々と、雲の流れる空。イギリスの村を、小さなカンヴァスにすばやく描いた油彩スケッチ。",
  data: [
    ["制作", "1810〜11年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦28.3×横36.2cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/stoke.jpg",
    width: 1400,
    height: 1102,
    alt: "右に茂った大きな木々、左奥に高い塔と白い家。雲が流れる青い空。手前の道と、草地にいる牛",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ジョン・コンスタブル",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Stoke-by-Nayland_MET_DP164805.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Stoke-by-Nayland」",
    url: "https://www.metmuseum.org/en/art/collection/search/435923",
  },
  points: [
    {
      title: "油彩スケッチ",
      body: "縦28cmほどの小さなカンヴァス。この村を描いた3点の油彩スケッチのうち、もっとも早い1点です。",
      kata: ["style"],
    },
    {
      title: "雲の流れる空",
      body: "画面の上半分は、青空と灰色の雲。筆のあとがそのまま残り、空の動きを感じさせます。",
      kata: ["style", "light"],
    },
    {
      title: "大きな木々",
      body: "右半分を大きな木々がおおい、左奥に村の塔と白い家が見えます。",
      kata: ["comp"],
    },
  ],
  stories: [
    {
      title: "叔母の注文",
      body: "1810年、コンスタブルは叔母マーサ・スミスの注文で、ネイランドの教会の祭壇画を描きました。",
    },
    {
      title: "叔母を訪ねる道",
      body: "叔母を訪ねるとき、コンスタブルはとなりの村ストーク・バイ・ネイランドを通りました。",
    },
    {
      title: "3点のスケッチ",
      body: "この村を描いた油彩スケッチは3点あり、ほかの2点はロンドンのテート・ブリテンとヴィクトリア＆アルバート博物館にあります。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "屋外の景色をすばやく油彩でとらえる" },
    { key: "技術", score: 4, why: "筆のあとで空と木々の動きを出す" },
    { key: "希少性", score: 3, why: "同じ村のスケッチがほかに2点" },
    { key: "物語", score: 3, why: "叔母を訪ねる道で通った村" },
    { key: "影響", score: 3, why: "イギリスの風景画家の若いころの1点" },
  ],
  price: {
    anchor: {
      title: "閘門（ザ・ロック）",
      artist: "ジョン・コンスタブル",
      sale: "2012年7月、クリスティーズ（ロンドン）。2,244万1,250ポンド",
      year: 2012,
      usd: 35_120_558,
      usdLabel: "約3,512万ドル（記事のドル換算）",
      source: {
        label: "theartwolf.com「Constable's The Lock sold at Christie's」",
        url: "https://theartwolf.com/news/constable-lock-christies-sold/",
      },
      rule: "① 同じ作者の作品。コンスタブルの落札最高額（記事の時点）",
      scoreTotal: 19,
      scoreWhy: "革新性4・技術4・希少性4・物語3・影響4",
      views: 8_820,
      viewsNote:
        "基準の作品の記事がないため、作者「ジョン・コンスタブル」の記事でくらべた",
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
      id: "salisbury",
      text: "同じコンスタブル。仕上げた大聖堂の絵と、小さな油彩スケッチを比べましょう。",
    },
    {
      id: "woodgatherers",
      text: "同じイギリスのゲインズバラ。イギリスの田舎の描き方を比べましょう。",
    },
  ],
  kata: ["style", "comp", "light"],
  quiz: [
    {
      q: "1810年、コンスタブルが叔母の注文で描いたものは何ですか。",
      a: "ネイランドの教会の祭壇画",
      why: "叔母を訪ねるとき、この村を通った。",
    },
    {
      q: "この村を描いた油彩スケッチは、全部で何点ありますか。",
      a: "3点",
      why: "この絵がもっとも早いもの。",
    },
    {
      q: "ほかの2点のスケッチがある美術館はどこですか。",
      a: "テート・ブリテンとヴィクトリア＆アルバート博物館",
      why: "どちらもロンドン。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Stoke-by-Nayland」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/435923",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/435923）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/435923",
    },
  ],
  checkedAt: "2026-12-02",
};
