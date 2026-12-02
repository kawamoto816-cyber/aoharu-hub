import type { ArtWork } from "../types";

// 夜明けの森の鹿狩り（ピーテル・パウル・ルーベンス）。基本データはメトロポリタン美術館の公式 API（objects/437526）、内容は作品ページで確認（2026-12-02）。
// 1635年ごろ・油彩・板・61.5×90.2cm・1990年購入（1990.196）・API のタグ：狩り、鹿、森、夜明け・
// 作品ページ：1635年、ルーベンスはヘット・ステーンという館を手に入れ、その風景が晩年に自分の楽しみのために描いた多くの絵の着想になった・
// 夜明け、厚く塗った太陽が枝の間からのぞき、赤い上着の狩人と猟犬が森で鹿を追う・狩りは貴族の特権で、館の主というルーベンスの新しい立場にふさわしかった・
// ページの説明文：アメリカのコレクションにある、ルーベンスの完成した風景画（油彩スケッチではないもの）は、これ1点だけ・知られている約30数点の風景画のほとんどはイギリスとヨーロッパ大陸にある。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。基準は rubensfamily.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const DEERHUNT: ArtWork = {
  id: "deerhunt",
  group: "seiyo",
  title: "夜明けの森の鹿狩り",
  artist: "ピーテル・パウル・ルーベンス",
  hitokoto:
    "木々の間からのぞく朝日、森を駆ける狩人と猟犬。館の主になったルーベンスが、自分の楽しみのために描いた風景。",
  data: [
    ["制作", "1635年ごろ"],
    ["材料", "油彩・板"],
    ["大きさ", "縦61.5×横90.2cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/deerhunt.jpg",
    width: 1400,
    height: 965,
    alt: "高い木々が茂る暗い森。木の幹の間から明るい空と光がのぞく。右下の地面に、駆ける犬と動物の小さな姿",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ピーテル・パウル・ルーベンス",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:A_Forest_at_Dawn_with_a_Deer_Hunt_MET_DT4532.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「A Forest at Dawn with a Deer Hunt」",
    url: "https://www.metmuseum.org/en/art/collection/search/437526",
  },
  points: [
    {
      title: "枝の間の朝日",
      body: "夜明けの太陽が、木の枝の間からのぞいています。美術館によると、この太陽は絵の具を厚く塗って描かれています。",
      kata: ["style", "icon"],
    },
    {
      title: "森の中の狩り",
      body: "よく見ると、赤い上着の狩人と猟犬が、森の中で鹿を追っています。大きな森の中で、人や動物はとても小さく描かれています。",
      kata: ["icon", "comp"],
    },
    {
      title: "うねる木々",
      body: "高くのびる木々と、ねじれた幹。光と暗がりが入りまじる森の中を、目でたどってみましょう。",
      kata: ["comp", "place"],
    },
  ],
  stories: [
    {
      title: "館の主になって",
      body: "1635年、ルーベンスはヘット・ステーンという館を手に入れました。その土地の風景から、晩年のルーベンスは、注文ではなく自分の楽しみのための絵をたくさん描きました。",
    },
    {
      title: "貴族の楽しみ",
      body: "当時、狩りは貴族だけに許された楽しみでした。狩りの場面は、館の主になったルーベンスの新しい立場にぴったりでした。",
    },
    {
      title: "アメリカでただ1点",
      body: "ルーベンスの風景画は30数点が知られ、ほとんどがイギリスやヨーロッパにあります。下絵ではない完成した風景画でアメリカにあるのは、この1点だけだといいます。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "自分の楽しみのために風景を描いた",
    },
    { key: "技術", score: 4, why: "厚く塗った太陽と、光の入る森" },
    { key: "希少性", score: 5, why: "アメリカにあるただ1点の完成した風景画" },
    { key: "物語", score: 4, why: "館の主になった画家と、貴族の狩り" },
    { key: "影響", score: 4, why: "晩年の風景画の1点" },
  ],
  price: {
    anchor: {
      title: "幼児虐殺",
      artist: "ピーテル・パウル・ルーベンス",
      sale: "2002年7月、サザビーズ（ロンドン）",
      year: 2002,
      usd: 69_690_000,
      usdLabel:
        "約6,969万ドル（HENI の記事の金額。Irish Times は手数料込み 49,506,650ポンドと報道）",
      source: {
        label:
          "HENI（2002年7月10日の落札を、ルーベンスの落札記録として紹介する記事）",
        url: "https://heni.com/news/article/sir-peter-paul-rubens-massacre-of-the-innocents-2002-07-10",
      },
      rule: "① 同じ作者の作品。ルーベンスの落札最高額（HENI の記事による）",
      scoreTotal: 19,
      scoreWhy: "革新性4・技術5・希少性4・物語3・影響3",
      views: 52_595,
      viewsNote:
        "基準の作品の記事の中身を確かめていないため、作者「ピーテル・パウル・ルーベンス」の記事でくらべた",
    },
    views: 231,
    lang: "ja",
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "rubensfamily",
      text: "同じころのルーベンス。自宅の庭を思わせる家族の肖像と、自分の楽しみのために描いた森の風景を比べましょう。",
    },
    {
      id: "salisbury",
      text: "木々の間から光を見せる風景。200年後のコンスタブルと比べましょう。",
    },
  ],
  kata: ["style", "icon", "comp", "place"],
  quiz: [
    {
      q: "1635年にルーベンスが手に入れた館の名前は何ですか。",
      a: "ヘット・ステーン",
      why: "その風景が晩年の多くの絵の着想になった。",
    },
    {
      q: "この絵で、狩人と猟犬が追っている動物は何ですか。",
      a: "鹿",
      why: "狩りは貴族の特権だった。",
    },
    {
      q: "この絵は、アメリカにあるルーベンスの風景画として、どんな点で特別ですか。",
      a: "完成した風景画としてはただ1点",
      why: "風景画のほとんどはイギリスやヨーロッパにある。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「A Forest at Dawn with a Deer Hunt」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/437526",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437526）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437526",
    },
  ],
  checkedAt: "2026-12-02",
};
