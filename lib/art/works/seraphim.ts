import type { ArtWork } from "../types";

// セラフィムとケルビムに囲まれた聖母子（アンドレア・マンテーニャ）。基本データはメトロポリタン美術館の公式 API（objects/436968）、内容は作品ページで確認（2026-12-02）。
// 1454年ごろ・テンペラと金・板・上部アーチ形・44.1×28.6cm・1931年 マイケル・フリードサム遺贈（32.100.97）・現在は展示されていない・
// 作品ページ：アーチ形の枠のだまし絵は、画面をつきぬけて見る人の空間に入りこもうとするマンテーニャらしさ・絵の具の表面がすり減って感情の強さが弱まり、聖母の顔はほとんど消えかけている・
// ページの説明（メタデータ）：大理石のアーチ形の開口部の奥の聖母、まわりに翼のあるセラフィム（赤）とケルビム（薄紫）。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。マンテーニャ2点目。基準は shepherds.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const SERAPHIM: ArtWork = {
  id: "seraphim",
  group: "seiyo",
  title: "セラフィムとケルビムに囲まれた聖母子",
  artist: "アンドレア・マンテーニャ",
  hitokoto:
    "赤い天使と薄紫の天使にかこまれ、幼子を抱く聖母。アーチ形の窓からこちらへ出てくるように描いた。",
  data: [
    ["制作", "1454年ごろ"],
    ["材料", "テンペラと金・板"],
    ["大きさ", "縦44.1×横28.6cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/seraphim.jpg",
    width: 770,
    height: 1200,
    alt: "上が丸いアーチ形の板。白いベールの聖母が幼子を抱き、ほおを寄せる。背景に赤い天使と薄紫の天使の顔がびっしり並び、下に大理石の台",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "アンドレア・マンテーニャ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Madonna_and_Child_with_Seraphim_and_Cherubim_MET_DP213853.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「Madonna and Child with Seraphim and Cherubim」",
    url: "https://www.metmuseum.org/en/art/collection/search/436968",
  },
  points: [
    {
      title: "アーチ形の窓",
      body: "聖母子は大理石のアーチ形の開口部の奥にいます。画面をつきぬけて、見る人の空間に入りこもうとする、マンテーニャらしい工夫です。",
      kata: ["comp"],
    },
    {
      title: "赤と薄紫の天使",
      body: "まわりには翼のある天使がびっしり。赤いのがセラフィム、薄紫のがケルビムです。",
      kata: ["icon"],
    },
    {
      title: "ほおを寄せる聖母",
      body: "聖母は幼子を抱き、ほおを寄せています。",
      kata: ["icon"],
    },
  ],
  stories: [
    {
      title: "すり減った絵の具",
      body: "絵の具の表面がすり減っていて、聖母の顔はほとんど消えかけています。そのため、もとの感情の強さが弱まっていると美術館は説明しています。",
    },
    {
      title: "20代前半の作品",
      body: "マンテーニャは1430年か1431年の生まれ。この絵は1454年ごろ、20代前半に描かれました。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "画面をつきぬけるだまし絵のアーチ" },
    { key: "技術", score: 4, why: "テンペラと金で描いた天使の群れ" },
    { key: "希少性", score: 3, why: "すり減りが進んだ若いころの小品" },
    { key: "物語", score: 3, why: "天使にかこまれた聖母子" },
    { key: "影響", score: 3, why: "マンテーニャの工夫がわかる1点" },
  ],
  price: {
    anchor: {
      title: "アレクサンドリアの凱旋（素描）",
      artist: "アンドレア・マンテーニャ",
      sale: "2020年1月、サザビーズ（ニューヨーク）",
      year: 2020,
      usd: 11_700_000,
      usdLabel: "約1,170万ドル（記事の金額）",
      source: {
        label:
          "artdaily「Sotheby's Masters Week kicks off with record-setting sales for Tiepolo, Mantegna & more」",
        url: "https://artdaily.com/news/120529/Sotheby-s-Masters-Week-kicks-off-with-record-setting-sales-for-Tiepolo--Mantegna---more",
      },
      rule: "① 同じ作者の作品。マンテーニャの素描の落札最高額（記事の時点）。絵画の最高額は確かめられなかった",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術4・希少性4・物語2・影響2（ペンとインクの素描）",
      views: 5_511,
      viewsNote:
        "基準の作品の記事がないため、作者「アンドレア・マンテーニャ」の記事でくらべた",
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
      id: "shepherds",
      text: "同じマンテーニャ。風景の中の「羊飼いの礼拝」と、アーチ形の窓の聖母子を比べましょう。",
    },
    {
      id: "portinari",
      text: "これも描いた枠で人物をこちらに出して見せる絵。メムリンクの夫婦の肖像と比べましょう。",
    },
  ],
  kata: ["comp", "icon"],
  quiz: [
    {
      q: "聖母のまわりの赤い天使を何といいますか。",
      a: "セラフィム",
      why: "薄紫の天使はケルビム。",
    },
    {
      q: "アーチ形の枠は、どんな工夫ですか。",
      a: "画面をつきぬけて、見る人の空間に入りこもうとする工夫",
      why: "マンテーニャらしいだまし絵。",
    },
    {
      q: "聖母の顔がほとんど消えかけているのはなぜですか。",
      a: "絵の具の表面がすり減ったから",
      why: "美術館の解説より。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Madonna and Child with Seraphim and Cherubim」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/436968",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/436968）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436968",
    },
  ],
  checkedAt: "2026-12-02",
};
