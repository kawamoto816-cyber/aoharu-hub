import type { ArtWork } from "../types";

// 納涼図屏風（久隅守景・東京国立博物館）。指定名称・二曲一隻・1952年11月22日の国宝指定は文化遺産オンライン、
// 17世紀後半・大きさ・3人の人物・月を見ていると読める視線・広い余白・守景の経歴（探幽門下の四天王、娘の清原雪信、破門と加賀の話）は
// artscape（影山幸一「アート・アーカイブ探求」）で確認（2026-12-01）。破門と加賀のことは「といわれる」と書く。
// 画像は Wikimedia Commons（パブリックドメイン）。推定価格は docs/art-price.md の規則（作品だけの記事がないので知名度1/3倍）。

export const NORYO: ArtWork = {
  id: "noryo",
  group: "kokuho",
  title: "納涼図屏風",
  reading: "のうりょうずびょうぶ",
  artist: "久隅守景",
  kokuho: true,
  hitokoto:
    "夏の夕べ、夕顔の棚の下でくつろぐ3人。英雄も名所も出てこない、ふつうの家族の時間が国宝になった。",
  data: [
    ["時代", "江戸時代・17世紀後半"],
    ["形", "二曲一隻の屏風"],
    ["材料", "紙本淡彩"],
    ["大きさ", "149.7×166.2cm"],
    ["所蔵", "東京国立博物館"],
    ["国宝の指定", "1952年"],
  ],
  image: {
    src: "/media/art/noryo.jpg",
    width: 1200,
    height: 1086,
    alt: "夕顔のからまる棚の下で、ござに座る男と女と子ども。左上に丸い月",
    credit: {
      via: "Wikimedia Commons",
      author: "久隅守景",
      license: "Public domain",
      source: "https://commons.wikimedia.org/wiki/File:Kusumi_Morikage_1.jpg",
    },
  },
  official: {
    label: "文化遺産オンライン「紙本淡彩納涼図」",
    url: "https://online.bunka.go.jp/heritages/detail/148158",
  },
  points: [
    {
      title: "3人の視線の先",
      body: "棚の下の3人は、同じ方向を見ています。何を見ているのか、視線をたどってみましょう。ゆったりとくつろいだ表情にも注目です。",
      kata: ["order", "words"],
    },
    {
      title: "広い余白",
      body: "画面の多くは何も描かれない余白です。その広さが、夏の夕べの静けさや涼しさを感じさせます。",
      kata: ["comp", "light"],
    },
    {
      title: "うすい墨と色",
      body: "うすい墨と淡い色だけで描かれています。金地の屏風と比べて、色の使い方のちがいを見ましょう。",
      kata: ["mat", "color"],
    },
  ],
  stories: [
    {
      title: "探幽の弟子",
      body: "久隅守景は江戸時代はじめの絵師で、狩野探幽の弟子の中で「四天王」の一人に数えられました。生まれた年や亡くなった年は分かっていません。画家の清原雪信は守景の娘です。",
    },
    {
      title: "破門と加賀",
      body: "守景はのちに狩野派を破門され、晩年の一時期は加賀藩に身を寄せていたといわれています。",
    },
    {
      title: "松林図屏風と同じ日に国宝に",
      body: "1952年11月22日、長谷川等伯の松林図屏風と同じ日に国宝に指定されました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "ふつうの家族の夕涼みを、屏風の主題にした",
    },
    { key: "技術", score: 4, why: "うすい墨と淡い色、広い余白で空気を描く" },
    { key: "希少性", score: 5, why: "守景の代表作で、国宝" },
    { key: "物語", score: 4, why: "探幽の弟子の破門の話と、娘の雪信" },
    {
      key: "影響",
      score: 4,
      why: "江戸の風俗画の名品として紹介されつづけている",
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
      rule: "② 同じ時代（江戸時代）・同じ分野（人々の暮らしを描く日本の絵画）の落札記録。守景の作品で、国宝と格が近い落札記録は見つからなかったため",
      scoreTotal: 17,
      scoreWhy: "革新性3・技術5・希少性4・物語3・影響2",
      views: 8_465,
    },
    popularityFixed: {
      value: 1 / 3,
      why: "この作品だけの Wikipedia の記事がない（「納涼図屏風」は転送ページ、「久隅守景」は人物の記事）ため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "国宝・美術館の所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "shorin",
      text: "同じ日に国宝になった2つの屏風。どちらも余白が大きく、墨の静けさが見どころです。",
    },
    {
      id: "hikone",
      text: "どちらも江戸の人々の暮らしを描いた国宝。金地の遊里の人々と、夕顔棚の家族です。",
    },
  ],
  kata: ["order", "words", "comp", "mat", "compare"],
  quiz: [
    {
      q: "納涼図屏風を描いた絵師はだれですか。",
      a: "久隅守景",
      why: "狩野探幽の弟子の「四天王」の一人。",
    },
    {
      q: "納涼図屏風に描かれているのは何人ですか。",
      a: "3人",
      why: "夕顔の棚の下で、夏の夕べにくつろいでいる。",
    },
    {
      q: "納涼図屏風と同じ日に国宝に指定された、長谷川等伯の屏風は何ですか。",
      a: "松林図屏風",
      why: "1952年11月22日に指定された。",
    },
  ],
  sources: [
    {
      label: "文化遺産オンライン「紙本淡彩納涼図」",
      url: "https://online.bunka.go.jp/heritages/detail/148158",
    },
    {
      label: "artscape 影山幸一「久隅守景《夕顔棚納涼図屏風》」1ページ",
      url: "https://artscape.jp/study/art-achive/1229401_1982.html",
    },
    {
      label: "同 3ページ",
      url: "https://artscape.jp/study/art-achive/1229401_1984.html",
    },
  ],
  checkedAt: "2026-12-01",
};
