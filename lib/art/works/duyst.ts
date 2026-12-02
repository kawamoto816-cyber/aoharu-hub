import type { ArtWork } from "../types";

// 男性の肖像（ニコラス・ピーテルスゾーン・デュイスト・ファン・フォールハウトか）（フランス・ハルス）。基本データはメトロポリタン美術館の公式 API（objects/436621）、内容は作品ページで確認（2026-12-02）。
// 1636〜38年ごろ・油彩・カンヴァス・80.6×66cm・1949年ジュールズ・ベイチ・コレクション（49.7.33）・現在は展示されていない・
// 作品ページ：古い書き込みから、ハールレムのビール醸造業者ニコラス・ピーテルスゾーン・デュイスト・ファン・フォールハウトとされる・ビール醸造はオランダ共和国でもっとももうかる仕事の一つ・
// この人物は亡くなったとき47点の絵を持っていた・手のこんだレースの襟から1630年代後半とされる。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。作者「フランス・ハルス」の記事 7,771。
// 基準：AP（artdaily 2012年1月）「ハルスの落札記録は2008年サザビーズの『ウィレム・ファン・ヘイトハイゼンの肖像』1,390万ドル」。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const DUYST: ArtWork = {
  id: "duyst",
  group: "seiyo",
  title: "男性の肖像（ビール醸造業者デュイスト・ファン・フォールハウトか）",
  artist: "フランス・ハルス",
  hitokoto:
    "腰に手をあて、こちらを見る男性。モデルは、オランダの町ハールレムのビール醸造業者とされる。",
  data: [
    ["制作", "1636〜38年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦80.6×横66cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/duyst.jpg",
    width: 983,
    height: 1200,
    alt: "黒いつば広の帽子に、大きなレースの襟の男性。銀色に光る服を着て、右手を腰にあて、少し上からこちらを見る",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "フランス・ハルス",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Portrait_of_a_Man,_Possibly_Nicolaes_Pietersz_Duyst_van_Voorhout_(born_about_1600,_died_1650)_MET_DP124055.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「Portrait of a Man, Possibly Nicolaes Pietersz Duyst van Voorhout」",
    url: "https://www.metmuseum.org/en/art/collection/search/436621",
  },
  points: [
    {
      title: "レースの襟",
      body: "大きく広がった、手のこんだレースの襟。この襟の形から、絵は1630年代後半に描かれたと考えられています。",
      kata: ["style"],
    },
    {
      title: "腰にあてた手",
      body: "男性は腰に手をあて、体をこちらに向けています。少し上から見下ろす顔つきと合わせて、自信のある人物に見えます。",
      kata: ["comp"],
    },
    {
      title: "光る服",
      body: "銀色に光る服や白いそで口をよく見ると、絵の具をのせた筆のあとが見えます。",
      kata: ["style"],
    },
  ],
  stories: [
    {
      title: "ビールの町の人",
      body: "古い書き込みから、モデルはハールレム（オランダ）のビール醸造業者ニコラス・ピーテルスゾーン・デュイスト・ファン・フォールハウトとされています。",
    },
    {
      title: "もうかる仕事",
      body: "メトロポリタン美術館によると、ビールづくりは当時のオランダでもっとももうかる仕事の一つでした。",
    },
    {
      title: "47点の絵",
      body: "この人物は、亡くなったとき47点の絵を持っていました。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "筆のあとが見える、生き生きした描き方" },
    { key: "技術", score: 5, why: "レースや光る布を少ない筆で描く" },
    { key: "希少性", score: 3, why: "ハルスの肖像はいくつも残る" },
    { key: "物語", score: 3, why: "ビール醸造業者と、集めた47点の絵" },
    { key: "影響", score: 3, why: "町の人を描いたオランダの肖像の1点" },
  ],
  price: {
    anchor: {
      title: "ウィレム・ファン・ヘイトハイゼンの肖像",
      artist: "フランス・ハルス",
      sale: "2008年、サザビーズ。1,390万ドル",
      year: 2008,
      usd: 13_900_000,
      usdLabel: "1,390万ドル（記事の金額）",
      source: {
        label:
          "artdaily（AP）「Liz Taylor-owned Dutch master sells for $2M in New York City」",
        url: "https://artdaily.com/news/53255/",
      },
      rule: "① 同じ作者の作品。ハルスの落札最高額（2012年の記事の時点）",
      scoreTotal: 17,
      scoreWhy: "革新性4・技術4・希少性3・物語3・影響3",
      views: 7_771,
      viewsNote:
        "基準の作品の記事がないため、作者「フランス・ハルス」の記事でくらべた",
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
      id: "rembrandtself",
      text: "同じ17世紀オランダの肖像。レンブラントの自画像と、人物の見せ方を比べましょう。",
    },
    {
      id: "merrycompany",
      text: "同じ17世紀オランダのヤン・ステーン。テラスに集まる町の人びとの場面と比べましょう。",
    },
  ],
  kata: ["style", "comp"],
  quiz: [
    {
      q: "モデルとされる人物の仕事は何でしたか。",
      a: "ビール醸造業者",
      why: "ハールレムの人とされる。",
    },
    {
      q: "絵が1630年代後半に描かれたと考えられる手がかりは何ですか。",
      a: "手のこんだレースの襟",
      why: "服の形から年代がわかる。",
    },
    {
      q: "この人物は、亡くなったとき何点の絵を持っていましたか。",
      a: "47点",
      why: "メトロポリタン美術館の解説より。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Portrait of a Man, Possibly Nicolaes Pietersz Duyst van Voorhout」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/436621",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/436621）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436621",
    },
    {
      label:
        "artdaily（AP）「Liz Taylor-owned Dutch master sells for $2M in New York City」（2012年）",
      url: "https://artdaily.com/news/53255/",
    },
  ],
  checkedAt: "2026-12-02",
};
