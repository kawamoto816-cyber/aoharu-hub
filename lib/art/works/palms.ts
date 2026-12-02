import type { ArtWork } from "../types";

// ヤシの木の習作（ジャン＝レオン・ジェローム）。基本データはメトロポリタン美術館の公式 API（objects/441364）、内容は作品ページで確認（2026-12-02）。
// 1855/56年・油彩・カンヴァス（板に貼る）・26.7×32.4cm・2015年 ケネス・ジェイ・レーン寄贈（2015.506.3）・展示室805・
// 作品ページ：1855〜56年、はじめてのエジプト旅行のあいだに描いた習作・同じヤシの木の茂みが、少し変えて「水飲み場のラクダ」（カナダ国立美術館、オタワ）にふたたび出てくる・
// その絵を出した1857年のサロンで、ジェロームは中東を主題とする画家としてデビューし、その後ずっとこの主題と結びつけられた。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。ジェローム2点目。基準は bashibazouk.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const PALMS: ArtWork = {
  id: "palms",
  group: "seiyo",
  title: "ヤシの木の習作",
  artist: "ジャン＝レオン・ジェローム",
  hitokoto:
    "はじめてのエジプト旅行で描いた、ヤシの木の茂み。このスケッチが、のちのサロンでのデビュー作に生かされた。",
  data: [
    ["制作", "1855〜56年"],
    ["材料", "油彩・カンヴァス（板に貼る）"],
    ["大きさ", "縦26.7×横32.4cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/palms.jpg",
    width: 1400,
    height: 1116,
    alt: "夕暮れの青紫の空の下、扇形の葉を広げた大きなヤシの木の茂み。手前は黄緑の草地、右奥に細いヤシが並ぶ",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ジャン＝レオン・ジェローム",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Jean-L%C3%A9on_G%C3%A9r%C3%B4me_-_Study_of_Palm_Trees_-_2015.506.3_-_Metropolitan_Museum_of_Art.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Study of Palm Trees」",
    url: "https://www.metmuseum.org/en/art/collection/search/441364",
  },
  points: [
    {
      title: "扇形の葉",
      body: "大きな茂みの葉は、扇のように広がっています。一枚一枚の葉の形を、光と影で描き分けています。",
      kata: ["style"],
    },
    {
      title: "人のいない景色",
      body: "人物はいません。のちの絵で使うために、木の形をよく見て描いた習作です。",
      kata: ["comp"],
    },
    {
      title: "暮れていく空",
      body: "青紫の空と、黄緑の草地。手前の草には、やわらかな光が当たっています。",
      kata: ["light"],
    },
  ],
  stories: [
    {
      title: "はじめてのエジプト",
      body: "ジェロームは1855〜56年、はじめてのエジプト旅行のあいだにこの習作を描きました。",
    },
    {
      title: "ラクダの絵にふたたび",
      body: "同じヤシの茂みが、少し形を変えて「水飲み場のラクダ」（カナダ国立美術館）にふたたび出てきます。",
    },
    {
      title: "サロンでのデビュー",
      body: "「水飲み場のラクダ」を出した1857年のサロンで、ジェロームは中東を描く画家としてデビューしました。その後ずっと、この主題と結びつけられることになります。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "旅先で見た木を油彩で写す" },
    { key: "技術", score: 4, why: "扇形の葉を光と影で描き分ける" },
    { key: "希少性", score: 3, why: "サロンの作品につながる習作" },
    { key: "物語", score: 4, why: "はじめての旅とサロンでのデビュー" },
    { key: "影響", score: 3, why: "中東の主題の出発点の1点" },
  ],
  price: {
    anchor: {
      title: "砂漠の騎手と馬",
      artist: "ジャン＝レオン・ジェローム",
      sale: "2019年4月、サザビーズ（ロンドン）。手数料込み116万ポンド",
      year: 2019,
      usd: 1_500_000,
      usdLabel: "約150万ドル（報告のドル換算、手数料込み）",
      source: {
        label: "Rehs Galleries「Sotheby's London – The Orientalists」",
        url: "https://rehs.com/eng/2019/04/sothebys-london-the-orientalists/",
      },
      rule: "① 同じ作者の作品。ジェロームの絵画の、近年の落札例",
      scoreTotal: 12,
      scoreWhy: "革新性2・技術4・希少性2・物語2・影響2",
      views: 14_058,
      viewsNote:
        "基準の作品の記事がないため、作者「ジャン＝レオン・ジェローム」の記事でくらべた",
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
      id: "bashibazouk",
      text: "同じジェローム。仕上げた人物画と、旅先の木の習作を比べましょう。",
    },
    {
      id: "stoke",
      text: "これも小さな油彩スケッチ。コンスタブルがイギリスの村の木々を描いた絵と比べましょう。",
    },
  ],
  kata: ["style", "comp", "light"],
  quiz: [
    {
      q: "ジェロームがこの習作を描いたのは、どこへの旅のあいだですか。",
      a: "エジプト",
      why: "1855〜56年、はじめての旅。",
    },
    {
      q: "同じヤシの茂みがふたたび出てくる絵は何ですか。",
      a: "「水飲み場のラクダ」",
      why: "カナダ国立美術館にある。",
    },
    {
      q: "ジェロームは1857年のサロンで、どんな主題の画家としてデビューしましたか。",
      a: "中東を描く画家",
      why: "その後ずっとこの主題と結びつけられた。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Study of Palm Trees」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/441364",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/441364）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/441364",
    },
  ],
  checkedAt: "2026-12-02",
};
