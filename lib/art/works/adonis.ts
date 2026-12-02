import type { ArtWork } from "../types";

// ヴィーナスとアドニス（ティツィアーノ）。基本データはメトロポリタン美術館の公式 API（objects/437826）、内容は作品ページで確認（2026-12-02）。
// 1550年代・油彩・カンヴァス・106.7×133.4cm・1949年ジュールズ・ベイシュ・コレクション（49.7.16）・
// 作品ページ：オウィディウス『変身物語』の話から、ティツィアーノが「ポエジア（絵の詩）」とよんだ絵を描いた・ヴィーナスは、狩りに出る恋人アドニスを引きとめようとする（殺されると恐れ、その通りになる）・
// 背中から描かれたヴィーナスの美しさが、悲劇の結末を強める・交わす視線とおびえたキューピッド・工房は同じ構図の版を何点もつくったが、これは質が高くティツィアーノ自身が描いた。
// 音声ガイド5217は書き起こしなし。日本語版 Wikipedia の記事は中身を確かめていないので閲覧数は使わない → popularityFixed 1/3。
// 基準：クリスティーズ（ロンドン）2024年7月2日「エジプトへの逃避途上の休息」2,218万ドル（HENI、ティツィアーノの記録）。CPI 2024 は BLS の年平均 313.689（US Inflation Calculator の表とも一致）。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const ADONIS: ArtWork = {
  id: "adonis",
  group: "seiyo",
  title: "ヴィーナスとアドニス",
  artist: "ティツィアーノ・ヴェチェッリオ",
  hitokoto:
    "狩りに出ようとする恋人を、女神が引きとめる。結末を知っている女神と、知らない若者。",
  data: [
    ["制作", "1550年代"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦106.7×横133.4cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/adonis.jpg",
    width: 1400,
    height: 1120,
    alt: "背中を見せて座る女神が、槍を持って犬を連れた若者に抱きつき引きとめる。左の木陰にキューピッド",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ティツィアーノ・ヴェチェッリオ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Venus_and_Adonis_MET_DT5111.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Venus and Adonis」",
    url: "https://www.metmuseum.org/en/art/collection/search/437826",
  },
  points: [
    {
      title: "引きとめる腕",
      body: "女神ヴィーナスは、狩りに出ようとする恋人アドニスに抱きついて引きとめています。アドニスが狩りで命を落とすことを恐れているのです。そして、その恐れは本当になります。",
      kata: ["icon", "order"],
    },
    {
      title: "交わす視線",
      body: "見上げるヴィーナスと、見下ろすアドニス。2人の視線と、左でおびえるキューピッドが、悲しい結末を予感させます。",
      kata: ["comp", "words"],
    },
    {
      title: "背中から描く",
      body: "ヴィーナスは背中から描かれています。その美しさが、かえって物語の悲劇を強めていると美術館は説明しています。",
      kata: ["comp", "style"],
    },
  ],
  stories: [
    {
      title: "絵の詩「ポエジア」",
      body: "ティツィアーノは、古代ローマの詩人オウィディウスの『変身物語』の話を絵にし、それを「ポエジア（絵の詩）」とよびました。",
    },
    {
      title: "いくつもある版",
      body: "ティツィアーノの工房は、同じ構図の絵を何点もつくりました。その中でこの絵は質が高く、ティツィアーノ自身が描いたものとされています。",
    },
    {
      title: "ニューヨークへ",
      body: "1949年、ジュールズ・ベイシュのコレクションとしてメトロポリタン美術館に入りました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "神話を「絵の詩」として描いた",
    },
    { key: "技術", score: 5, why: "肌や布、空の光を描き分ける" },
    { key: "希少性", score: 4, why: "多くの版の中で、画家自身が描いた1点" },
    { key: "物語", score: 5, why: "結末を恐れる女神と、出かける若者" },
    { key: "影響", score: 4, why: "工房が同じ構図の版を何点もつくった" },
  ],
  price: {
    anchor: {
      title: "エジプトへの逃避途上の休息",
      artist: "ティツィアーノ・ヴェチェッリオ",
      sale: "2024年7月、クリスティーズ（ロンドン）",
      year: 2024,
      usd: 22_180_000,
      usdLabel: "約2,218万ドル（記事の金額。手数料の有無は書かれていない）",
      source: {
        label:
          "HENI「Titian Sells For $22.18M, New Auction Record for Italian Old Master」（2024年）",
        url: "https://heni.com/news/article/auction-record-set-for-titian-2024-07-02",
      },
      rule: "① 同じ作者の作品。ティツィアーノの落札最高額（2024年時点）",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響2",
      views: 23_848,
      viewsNote:
        "基準の作品の記事がないため、作者「ティツィアーノ・ヴェチェッリオ」の記事でくらべた",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "日本語版 Wikipedia の記事の中身をこの絵のものと確かめていないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "venus",
      text: "どちらも女神ヴィーナスを描いた絵。フィレンツェのボッティチェリと、ヴェネツィアのティツィアーノです。",
    },
    {
      id: "toledo",
      text: "ヴェネツィアをへてトレドに移ったエル・グレコの絵。色と筆づかいを比べてみましょう。",
    },
  ],
  kata: ["icon", "order", "comp", "words", "style"],
  quiz: [
    {
      q: "この絵の話は、何という古代の物語集から来ていますか。",
      a: "オウィディウスの『変身物語』",
      why: "ティツィアーノは「ポエジア（絵の詩）」とよんだ。",
    },
    {
      q: "ヴィーナスがアドニスを引きとめているのはなぜですか。",
      a: "狩りで命を落とすことを恐れているから",
      why: "その恐れは本当になる。",
    },
    {
      q: "同じ構図の絵が何点もあるのはなぜですか。",
      a: "ティツィアーノの工房が複数の版をつくったから",
      why: "この絵は画家自身が描いた質の高い1点。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Venus and Adonis」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/437826",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437826）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437826",
    },
  ],
  checkedAt: "2026-12-02",
};
