import type { ArtWork } from "../types";

// 花瓶の花とほら貝（アンヌ・ヴァライエ＝コステル）。基本データはメトロポリタン美術館の公式 API（objects/437864）、内容は作品ページで確認（2026-12-02）。
// 1780年・油彩・カンヴァス・楕円形・50.2×38.1cm・1906年J・ピアポント・モルガン寄贈（07.225.504）・
// 作品ページ：1770年に静物画家としてフランス王立アカデミーに入会・静物画は18世紀ヨーロッパで女性画家にふさわしいとされ、アカデミーのジャンルの序列ではいちばん下・
// 革命前は王妃マリー・アントワネット、革命後は皇后ジョゼフィーヌの後ろ盾を得た・生涯を通じて批評家の評価が高かった・
// おそらく1781年のサロンに出した静物4点と肖像2点のうちの1点・父はゴブラン織工場の金細工師、最初の10年をゴブランの敷地で暮らした・ジョゼフ・ヴェルネに学んだという説がある。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：2015年3月27日ごろ、サザビーズ（パリ）「ヴァイオリンを持つ女性の肖像」（1773年）90万3,000ユーロ（99万3,517ドル）、ヴァライエ＝コステルの世界最高額（artdaily）。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const CONCH: ArtWork = {
  id: "conch",
  group: "seiyo",
  title: "花瓶の花とほら貝",
  artist: "アンヌ・ヴァライエ＝コステル",
  hitokoto:
    "青い花瓶にあふれる色とりどりの花と、台の上のほら貝。王妃マリー・アントワネットにも支えられた女性画家の静物画。",
  data: [
    ["制作", "1780年"],
    ["材料", "油彩・カンヴァス（楕円形）"],
    ["大きさ", "縦50.2×横38.1cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/conch.jpg",
    width: 998,
    height: 1200,
    alt: "楕円の画面。暗い背景に、青い花瓶にさした桃色・白・赤・青の花。石の台の左に、ピンクがかったほら貝",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "アンヌ・ヴァライエ＝コステル",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Vase_of_Flowers_and_Conch_Shell_MET_DT11675.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Vase of Flowers and Conch Shell」",
    url: "https://www.metmuseum.org/en/art/collection/search/437864",
  },
  points: [
    {
      title: "楕円の画面",
      body: "画面は楕円形。暗い背景から、花瓶の花がふわりと浮かび上がります。花の色の組み合わせを見てみましょう。",
      kata: ["comp"],
    },
    {
      title: "台の上のほら貝",
      body: "花瓶の左、石の台の上に大きなほら貝が置かれています。やわらかな花びらと、かたい貝がらの質感の違いに注目しましょう。",
      kata: ["icon", "style"],
    },
    {
      title: "静物画というジャンル",
      body: "花や物を描く静物画は、当時のアカデミーで、ジャンルの序列のいちばん下とされていました。そのジャンルで、ヴァライエ＝コステルは高い評価を得ました。",
      kata: ["compare", "sym"],
    },
  ],
  stories: [
    {
      title: "王立アカデミーの静物画家",
      body: "ヴァライエ＝コステルは1770年、静物画家としてフランス王立アカデミーに入りました。静物画は、18世紀のヨーロッパで「女性画家にふさわしい」とされたジャンルでした。",
    },
    {
      title: "王妃と皇后",
      body: "フランス革命の前は王妃マリー・アントワネット、革命のあとは皇后ジョゼフィーヌの後ろ盾を得ました。批評家の評価も、生涯を通じて高かったといいます。",
    },
    {
      title: "サロンに出した絵？",
      body: "この絵は、おそらく1781年のサロン（展覧会）に出された静物4点のうちの1点と考えられています。父はゴブラン織の工場で働く金細工師でした。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "低いとされた静物画で、高い評価を得た",
    },
    { key: "技術", score: 4, why: "花びらと貝がらの質感を描き分ける" },
    { key: "希少性", score: 3, why: "18世紀の女性画家の静物画" },
    { key: "物語", score: 4, why: "アカデミーの女性画家と、王妃の後ろ盾" },
    { key: "影響", score: 3, why: "革命の前後に活躍した画家の作品" },
  ],
  price: {
    anchor: {
      title: "ヴァイオリンを持つ女性の肖像",
      artist: "アンヌ・ヴァライエ＝コステル",
      sale: "2015年3月、サザビーズ（パリ）。90万3,000ユーロ",
      year: 2015,
      usd: 993_517,
      usdLabel: "約99万ドル（記事のドル換算）",
      source: {
        label:
          "artdaily「Sotheby's Paris achieves highest total for a Sale of French Old Master Paintings in over 20 years」",
        url: "https://artdaily.com/news/77437/images/close.gif",
      },
      rule: "① 同じ作者の作品。ヴァライエ＝コステルの落札最高額（記事の時点）",
      scoreTotal: 14,
      scoreWhy: "革新性3・技術3・希少性3・物語3・影響2（肖像画）",
      views: 429,
      viewsNote:
        "基準の作品の記事がないため、作者「アンヌ・ヴァライエ＝コステル」の記事でくらべた",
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
      id: "madamegrand",
      text: "同じころ、同じ王妃に支えられた女性画家ヴィジェ＝ルブラン。肖像画と静物画を比べましょう。",
    },
    {
      id: "soapbubbles",
      text: "同じ18世紀フランスの画家シャルダン。ガラスや石の台など、質感の描き方を比べましょう。",
    },
  ],
  kata: ["comp", "icon", "style", "compare", "sym"],
  quiz: [
    {
      q: "ヴァライエ＝コステルは1770年、何の画家としてフランス王立アカデミーに入りましたか。",
      a: "静物画家",
      why: "静物画はジャンルの序列でいちばん下とされていた。",
    },
    {
      q: "フランス革命の前に、ヴァライエ＝コステルを支えた王妃はだれですか。",
      a: "マリー・アントワネット",
      why: "革命のあとは皇后ジョゼフィーヌが支えた。",
    },
    {
      q: "花瓶の左の台に置かれているものは何ですか。",
      a: "ほら貝",
      why: "花びらとの質感の違いが見どころ。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Vase of Flowers and Conch Shell」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/437864",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437864）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437864",
    },
  ],
  checkedAt: "2026-12-02",
};
