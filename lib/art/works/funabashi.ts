import type { ArtWork } from "../types";

// 舟橋蒔絵硯箱（本阿弥光悦・東京国立博物館）。指定名称・大きさ・材料と技法・山形の蓋・散らし書き・指定の年は文化遺産オンライン、
// 17世紀・後撰和歌集の源等の歌・鉛板の橋は和樂web「ニッポンの国宝100」（2018年）で確認（2026-12-01）。
// 時代は資料で書き方がちがう（文化遺産オンラインは桃山、和樂webは17世紀）。歌の本文と文字の省き方は今回の資料にないので書かない。
// 画像は Wikimedia Commons（国立文化財機構、CC BY 4.0）。推定価格は docs/art-price.md の規則。

export const FUNABASHI: ArtWork = {
  id: "funabashi",
  group: "kokuho",
  title: "舟橋蒔絵硯箱",
  reading: "ふなばしまきえすずりばこ",
  artist: "本阿弥光悦",
  kokuho: true,
  hitokoto:
    "山のように盛り上がった蓋に、黒い鉛の橋が1本。和歌の文字を銀で散らした、光悦の大胆な硯箱。",
  data: [
    ["時代", "桃山〜江戸時代初め・17世紀"],
    ["形", "硯箱 1合"],
    ["材料", "木製漆塗。金地の蒔絵、鉛の橋、銀の文字"],
    ["大きさ", "総高12.0cm、蓋 縦24.3×横23.0cm"],
    ["所蔵", "東京国立博物館"],
    ["国宝の指定", "1967年"],
  ],
  image: {
    src: "/media/art/funabashi.jpg",
    width: 1200,
    height: 833,
    alt: "高く盛り上がった金色の蓋に、黒い板の橋が斜めにかかり、銀の文字が散らばる硯箱",
    credit: {
      via: "Wikimedia Commons",
      author: "国立文化財機構",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Writing_Box_with_Pontoon_Bridge_2007-06-11.jpg",
    },
  },
  official: {
    label: "文化遺産オンライン「舟橋蒔絵硯箱」",
    url: "https://online.bunka.go.jp/heritages/detail/159475",
  },
  points: [
    {
      title: "山のような蓋",
      body: "蓋は山形に高く盛り上がっています。ふつうの平らな硯箱とくらべると、その大胆さが分かります。横からも眺めてみましょう。",
      kata: ["kogei", "comp"],
    },
    {
      title: "鉛の橋、銀の文字",
      body: "金地の上に、舟とゆるやかな川の波を描き、その上に鉛の板の橋をかけています。蓋には、切り抜いた銀の文字が草書で散らして置かれています。",
      kata: ["mat", "kogei"],
    },
    {
      title: "和歌を形にする",
      body: "平安時代の『後撰和歌集』にある源等の歌がテーマです。歌の文字と、橋・舟の絵がいっしょになって、1首の歌を表しています。",
      kata: ["sho", "sym"],
    },
  ],
  stories: [
    {
      title: "書家・光悦のデザイン",
      body: "本阿弥光悦は江戸時代初めの書家です。この硯箱では、和歌の文字そのものを模様の一部として使っています。",
    },
    {
      title: "1967年に国宝",
      body: "1957年に重要文化財、1967年に国宝に指定されました。同じ年に、尾形光琳の八橋蒔絵螺鈿硯箱も国宝になっています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "山形の蓋と鉛の橋で、硯箱の形を大胆に変えた",
    },
    {
      key: "技術",
      score: 5,
      why: "金地の蒔絵、鉛板、切り抜いた銀文字を組み合わせる",
    },
    { key: "希少性", score: 5, why: "光悦の蒔絵の代表作で、国宝" },
    { key: "物語", score: 4, why: "平安の和歌を、桃山・江戸の工芸に写した" },
    {
      key: "影響",
      score: 5,
      why: "光琳の八橋蒔絵螺鈿硯箱と並べて紹介される、鉛の橋の硯箱",
    },
  ],
  price: {
    anchor: {
      title: "深川の雪",
      artist: "喜多川歌麿",
      sale: "2025年11月、サザビーズ（香港）。5,527.5万香港ドル",
      year: 2025,
      usd: 7_100_000,
      usdLabel: "約710万ドル（記事のドル換算）",
      source: {
        label:
          'The Value「Utamaro\'s monumental "Snow" sets US$7.1m record in US$88m Okada Museum auction」',
        url: "https://en.thevalue.com/articles/sothebys-hong-kong-masterpieces-of-asian-art-from-okada-museum-2025-japanese-art",
      },
      rule: "③ 同じ時代（江戸時代初め）の日本の美術の落札記録。光悦の蒔絵で、国宝と格が近い落札記録は見つからなかったため（八橋蒔絵螺鈿硯箱と同じ扱い）",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術5・希少性4・物語3・影響2",
      views: 8_465,
    },
    views: 5_425,
    lang: "ja",
    condition: {
      value: 1,
      why: "国宝・美術館の所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "yatsuhashi",
      text: "どちらも鉛の橋をかけた硯箱。光悦の舟橋と、光琳の八橋。時代のちがう2人の表し方を比べましょう。",
    },
    {
      id: "fushin",
      text: "どちらも文字が主役。空海の手紙の筆と、光悦が箱の上に散らした文字です。",
    },
  ],
  kata: ["kogei", "mat", "sho", "comp", "compare"],
  quiz: [
    {
      q: "舟橋蒔絵硯箱の橋は、何の板でできていますか。",
      a: "鉛",
      why: "文字は切り抜いた銀の板。",
    },
    {
      q: "舟橋蒔絵硯箱の蓋は、どんな形をしていますか。",
      a: "山のように高く盛り上がった形",
      why: "ふつうの平らな硯箱とちがう大胆な形。",
    },
    {
      q: "舟橋蒔絵硯箱のテーマになった和歌は、何という歌集にありますか。",
      a: "後撰和歌集",
      why: "平安時代の歌人・源等の歌。",
    },
  ],
  related: [{ label: "中学美術：工芸", href: "/learn/lecture/j-art-kogei" }],
  sources: [
    {
      label: "文化遺産オンライン「舟橋蒔絵硯箱」",
      url: "https://online.bunka.go.jp/heritages/detail/159475",
    },
    {
      label: "和樂web「ニッポンの国宝100 舟橋蒔絵硯箱」（2018年）",
      url: "https://intojapanwaraku.com/rock/art-rock/1811/",
    },
  ],
  checkedAt: "2026-12-01",
};
