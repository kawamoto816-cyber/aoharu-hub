import type { ArtWork } from "../types";

// 太刀 銘 三条（名物 三日月宗近）（東京国立博物館）。平安時代（10〜12世紀）・太刀1口・刃長80.0cm 反り2.7cm・「三条」銘・京都の刀工 三条宗近の代表作・
// 刃文に三日月形が多いことが名の由来・糸巻太刀拵が付属・宗近は一条天皇のころ（986〜1011年）京都三条に住んだと伝わり三条小鍛冶の名で知られる・
// 高台院（秀吉の正室）が所持し、のちに徳川将軍家へ・天下五剣のうち最も美しいとされるは、
// 和樂web「国宝 東寺 立体曼荼羅とは？名物 三日月宗近とは？」（2017年）で確認（2026-12-02）。
// 画像は Wikimedia Commons（国立文化財機構 ColBase、CC BY 4.0。刀身と拵の2枚を上下に並べた）。推定価格は docs/art-price.md の規則。

export const MIKAZUKI: ArtWork = {
  id: "mikazuki",
  group: "kokuho",
  title: "太刀 銘 三条（名物 三日月宗近）",
  reading: "たち めい さんじょう（めいぶつ みかづきむねちか）",
  artist: "三条宗近",
  kokuho: true,
  hitokoto:
    "刃の模様に、いくつもの三日月。「天下五剣」のなかで、最も美しいといわれる平安の太刀。",
  data: [
    ["時代", "平安時代（10〜12世紀）"],
    ["形", "太刀 1口（糸巻太刀拵つき）"],
    ["大きさ", "刃長80.0cm、反り2.7cm"],
    ["銘", "三条"],
    ["所蔵", "東京国立博物館"],
  ],
  image: {
    src: "/media/art/mikazuki.jpg",
    width: 1600,
    height: 687,
    alt: "上は、黒い背景の上のゆるやかに反った刀身。下は、金色の模様のある鞘におさめた太刀の拵",
    note: "上が刀身、下が付属の拵（2枚を上下に並べた）",
    credit: {
      via: "Wikimedia Commons（ColBase）",
      author: "国立文化財機構",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Mikazuki_Munechika_haki-omote.jpg",
    },
  },
  official: {
    label: "ColBase（国立文化財機構）の作品ページ（東京国立博物館 F-20103）",
    url: "https://colbase.nich.go.jp/collection_items/tnm/F-20103",
  },
  points: [
    {
      title: "三日月の刃文",
      body: "刃の部分の模様（刃文）に、三日月の形がいくつも見られます。名前の「三日月」は、ここから付けられました。",
      kata: ["mat", "icon"],
    },
    {
      title: "反りの線",
      body: "刃の長さ80.0cmに対して、反りは2.7cm。全体のカーブの美しさを、刀の端から端まで目でたどってみましょう。",
      kata: ["style", "comp"],
    },
    {
      title: "刀と拵",
      body: "刀身とは別に、糸巻太刀拵（刀をおさめる外装）が付いています。刀身と外装、2つの工芸を見くらべましょう。",
      kata: ["kogei", "compare"],
    },
  ],
  stories: [
    {
      title: "天下五剣",
      body: "室町時代から名刀とされた5振りの「天下五剣」のなかで、三日月宗近は最も美しいといわれます。",
    },
    {
      title: "三条の刀工",
      body: "作者の宗近は、一条天皇のころ（986〜1011年）に京都の三条に住んだと伝わる刀工で、「三条小鍛冶」の名で知られます。",
    },
    {
      title: "高台院から将軍家へ",
      body: "豊臣秀吉の正室・高台院が持っていたことがあり、のちに徳川将軍家に伝わりました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "反りの美しい平安の太刀の代表",
    },
    { key: "技術", score: 5, why: "三日月形の刃文と、ゆるやかな反り" },
    { key: "希少性", score: 5, why: "天下五剣の1振りで、国宝" },
    { key: "物語", score: 4, why: "三日月の名と、高台院から将軍家への伝来" },
    {
      key: "影響",
      score: 4,
      why: "日本刀の名品として広く知られている",
    },
  ],
  price: {
    anchor: {
      title: "大日如来坐像",
      artist: "運慶（とされる）",
      sale: "2008年3月、クリスティーズ（ニューヨーク）",
      year: 2008,
      usd: 14_377_000,
      usdLabel: "約1,438万ドル（手数料こみ）",
      source: {
        label:
          "The Art Wolf「Dainichi Nyorai sold」（2008年3月20日。日本美術の落札記録と報じた）",
        url: "https://theartwolf.com/news/dainichi-nyorai-sold/",
      },
      rule: "③ 日本の前近代の美術の落札記録。国宝級の日本刀で、出典のある大きな落札記録が見つからなかったため",
      scoreTotal: 21,
      scoreWhy: "革新性4・技術5・希少性5・物語4・影響3",
      views: 49_516,
      viewsNote: "基準の作品の記事がないため、作者「運慶」の記事でくらべた",
    },
    views: 52_932,
    lang: "ja",
    condition: {
      value: 1,
      why: "国宝・美術館の所蔵品として、状態と来歴がはっきりしている",
    },
  },
  compare: [
    {
      id: "kinin",
      text: "どちらも金属の国宝。小さな金の印と、長い鋼の太刀です。",
    },
    {
      id: "katawa",
      text: "どちらも平安時代の工芸の国宝。刀の美しさと、蒔絵の箱の美しさを比べましょう。",
    },
  ],
  kata: ["mat", "icon", "style", "kogei", "compare"],
  quiz: [
    {
      q: "「三日月宗近」の名前は、何に由来しますか。",
      a: "刃文に三日月の形が多く見られること",
      why: "刃文とは、刃の部分の模様。",
    },
    {
      q: "室町時代から名刀とされた5振りの刀を何といいますか。",
      a: "天下五剣",
      why: "三日月宗近は、そのなかで最も美しいといわれる。",
    },
    {
      q: "三日月宗近を持っていたことがある、豊臣秀吉の正室はだれですか。",
      a: "高台院",
      why: "のちに徳川将軍家に伝わった。",
    },
  ],
  sources: [
    {
      label:
        "和樂web「国宝 東寺 立体曼荼羅とは？名物 三日月宗近とは？」（2017年）",
      url: "https://intojapanwaraku.com/rock/art-rock/1706/",
    },
    {
      label: "ColBase（国立文化財機構）の作品ページ（画像の出どころ）",
      url: "https://colbase.nich.go.jp/collection_items/tnm/F-20103",
    },
  ],
  checkedAt: "2026-12-02",
};
