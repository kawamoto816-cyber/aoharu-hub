import type { ArtWork } from "../types";

// 水差しを持つ女性とベッドのそばの男性（ピーテル・デ・ホーホ）。基本データはメトロポリタン美術館の公式 API（objects/436676）、内容は作品ページで確認（2026-12-02）。
// 1667〜70年ごろ・油彩・カンヴァス・61.5×52.1cm・1931年 マイケル・フリードサム遺贈（32.100.15）・現在は展示されていない・
// 作品ページ：1660年代後半の絵で、1841年より前に約7インチ（約18cm）切りつめられ、1785年の売り立て目録に書かれていた右のベッドの女性が消えた・上に2インチ（約5cm）足された・座る男性も同じときに上から塗られた（今は見えるのは画像で確認）。
// ラベルは男性を「女性の恋人らしい」とするが、生徒向けページでは関係にはふれない。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。デ・ホーホ2点目。基準は hoochcouple.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const HOOCHPITCHER: ArtWork = {
  id: "hoochpitcher",
  group: "seiyo",
  title: "水差しを持つ女性とベッドのそばの男性",
  artist: "ピーテル・デ・ホーホ",
  hitokoto:
    "光の差しこむ部屋で、水差しを運ぶ女性。この絵は昔、右側が切りとられ、上に布が足された。",
  data: [
    ["制作", "1667〜70年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦61.5×横52.1cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/hoochpitcher.jpg",
    width: 1015,
    height: 1200,
    alt: "市松模様の床の広い部屋。左の窓から光が入る。赤い上着と青いスカートの女性が、盆にのせた水差しを持って立つ。右はしに座る男性と犬",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ピーテル・デ・ホーホ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Woman_with_a_Water_Pitcher,_and_a_Man_by_a_Bed_(%22The_Maidservant%22)_MET_DP143173.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「Woman with a Water Pitcher, and a Man by a Bed」",
    url: "https://www.metmuseum.org/en/art/collection/search/436676",
  },
  points: [
    {
      title: "壁に落ちる光",
      body: "左の窓から入った光が、壁に窓の形を明るく映しています。デ・ホーホの得意な、部屋に差しこむ光です。",
      kata: ["light"],
    },
    {
      title: "右はしで切れた人",
      body: "右はしの男性は、画面のふちで切れています。この絵は昔、右側が切りとられたからです。",
      kata: ["comp"],
    },
    {
      title: "盆の水差し",
      body: "女性は盆にのせた水差しを運んでいます。",
      kata: ["icon"],
    },
  ],
  stories: [
    {
      title: "切りとられた右側",
      body: "この絵は1841年より前に、右側が約18cm切りとられました。1785年の売り立て目録には、右のベッドに女性がいたと書かれていますが、その部分はなくなりました。",
    },
    {
      title: "足された上と、塗られた男性",
      body: "そのとき、上には約5cmの布が足されました。座る男性も、同じときに上から塗られて隠されていました。",
    },
  ],
  values: [
    { key: "革新性", score: 3, why: "壁に映る窓の光" },
    { key: "技術", score: 4, why: "光と床の模様の描き分け" },
    { key: "希少性", score: 3, why: "切りとられ、形の変わった絵" },
    { key: "物語", score: 4, why: "切りとられた右側と塗られた男性" },
    { key: "影響", score: 3, why: "オランダの室内画の1点" },
  ],
  price: {
    anchor: {
      title: "テーブルでカードをする人々",
      artist: "ピーテル・デ・ホーホ",
      sale: "2025年2月、クリスティーズ（ニューヨーク）。199万ドル",
      year: 2025,
      usd: 1_990_000,
      usdLabel: "199万ドル（記事の金額）",
      source: {
        label:
          "HENI「Pieter de Hooch Work Sells for Nearly $2m But Delivers a 2% Negative Return」",
        url: "https://heni.com/news/article/pieter-de-hooch-card-players-at-a-table-2025-02-05",
      },
      rule: "① 同じ作者の作品。デ・ホーホの絵画の、近年の落札例（同じ室内画）",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術4・希少性3・物語2・影響3",
      views: 3_888,
      viewsNote:
        "基準の作品の記事がないため、作者「ピーテル・デ・ホーホ」の記事でくらべた",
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
      id: "hoochcouple",
      text: "同じデ・ホーホ。数年前に描いた、市松模様の床と窓の光の部屋の絵と比べましょう。",
    },
    {
      id: "pitcher",
      text: "同じころの水差しの絵。フェルメールの「水差しを持つ若い女」と比べましょう。",
    },
  ],
  kata: ["light", "comp", "icon"],
  quiz: [
    {
      q: "この絵は昔、どこが切りとられましたか。",
      a: "右側（約18cm）",
      why: "1841年より前のこと。",
    },
    {
      q: "1785年の売り立て目録によると、切りとられた部分には何が描かれていましたか。",
      a: "ベッドの女性",
      why: "今はその部分がない。",
    },
    {
      q: "座る男性は、昔どうなっていましたか。",
      a: "上から塗られて隠されていた",
      why: "絵を切りつめたのと同じとき。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Woman with a Water Pitcher, and a Man by a Bed」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/436676",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/436676）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436676",
    },
    {
      label:
        "HENI「Pieter de Hooch Work Sells for Nearly $2m But Delivers a 2% Negative Return」（2025年）",
      url: "https://heni.com/news/article/pieter-de-hooch-card-players-at-a-table-2025-02-05",
    },
  ],
  checkedAt: "2026-12-02",
};
