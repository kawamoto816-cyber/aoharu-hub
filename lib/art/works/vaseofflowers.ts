import type { ArtWork } from "../types";

// 花瓶のそばに座る女性（ヴァルパンソン夫人？）（エドガー・ドガ）。基本データはメトロポリタン美術館の公式 API（objects/436121）、内容は作品ページと音声ガイド（6170）で確認（2026-12-02）。
// 1865年・油彩・カンヴァス・73.7×92.7cm・1929年H・O・ハヴマイヤー夫人遺贈（ハヴマイヤー・コレクション、29.100.128）・
// 作品ページ：目立つ花束と、右を上の空で見る中央からずれた人物の組み合わせは、何気ない日常の一場面のように人をとらえるドガのねらいを示す・
// モデルはおそらく学校時代の友人ポール・ヴァルパンソンの妻・ドガは一家の田舎の家メニル＝ユベールへの訪問を楽しんだ・ダリア、アスター、ガイラルディアの花束から夏の終わりの訪問とわかる・
// この絵の前に、同じ1865年の日付の鉛筆素描がある（フォッグ美術館）・
// 音声ガイド6170（学芸員アリソン・ホカンソン、キース・クリスチャンセン）：人物画としてとても珍しい構図、花瓶が中央を占め女性は右に押しこまれている・女性はあとから加えたとよくいわれるが、ドガはふつう念入りに考え、偶然生まれたような場面に見せるためにずれた構図を使った・
// 目をそらし手を口にあてた、気をゆるめた一瞬・静物画か肖像画か・ドガの言葉「私の芸術ほど自然発生的でないものはない」。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。基準は danceclass.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const VASEOFFLOWERS: ArtWork = {
  id: "vaseofflowers",
  group: "seiyo",
  title: "花瓶のそばに座る女性",
  artist: "エドガー・ドガ",
  hitokoto:
    "画面のまん中をうめる大きな花束と、右はしに押しこまれた女性。静物画なのか肖像画なのか、見る人をまよわせる一枚。",
  data: [
    ["制作", "1865年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦73.7×横92.7cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/vaseofflowers.jpg",
    width: 1400,
    height: 1121,
    alt: "テーブルの上の花瓶に、白・赤・紫・黄色の花があふれる。右はしで、白い帽子の女性がほおづえをつき、口もとに手をあてて右を見る",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "エドガー・ドガ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:A_Woman_Seated_beside_a_Vase_of_Flowers_(Madame_Paul_Valpin%C3%A7on%3F)_MET_DT1566.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「A Woman Seated beside a Vase of Flowers (Madame Paul Valpinçon?)」",
    url: "https://www.metmuseum.org/en/art/collection/search/436121",
  },
  points: [
    {
      title: "まん中は花束",
      body: "画面の中央を占めるのは、あふれるほどの花束。女性は右はしに押しこまれています。学芸員は、人物画としてはとても珍しい構図だと話しています。",
      kata: ["comp", "order"],
    },
    {
      title: "気をゆるめた一瞬",
      body: "女性は目をそらし、手を口にあてています。ふとした、気をゆるめた一瞬をとらえたように見えます。",
      kata: ["icon", "style"],
    },
    {
      title: "夏の終わりの花",
      body: "花束はダリア、アスター、ガイラルディア。こうした花から、夏の終わりの訪問だとわかると美術館は説明しています。",
      kata: ["place", "icon"],
    },
  ],
  stories: [
    {
      title: "友人の妻",
      body: "モデルはおそらく、ドガの学校時代の友人ポール・ヴァルパンソンの妻です。ドガは、一家の田舎の家メニル＝ユベールを訪ねるのを楽しみにしていました。",
    },
    {
      title: "偶然に見せる工夫",
      body: "女性はあとから描き足したのでは、といわれることもあります。でもドガはふつう、絵を念入りに考え、偶然生まれた場面のように見せるためにずらした構図を使いました。ドガは「私の芸術ほど自然発生的でないものはない」と語っています。",
    },
    {
      title: "先に描いた素描",
      body: "この絵の前に、同じ1865年の日付をもつ女性の鉛筆素描が描かれています。素描は今、アメリカのフォッグ美術館にあります。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "花束を中央に、人物をはしに置く大胆な構図",
    },
    { key: "技術", score: 4, why: "たくさんの花と、人物の表情を描き分ける" },
    { key: "希少性", score: 4, why: "1865年の、構図の工夫が目立つ人物画" },
    { key: "物語", score: 4, why: "友人の妻と、偶然に見せる工夫" },
    {
      key: "影響",
      score: 4,
      why: "日常の一場面をとらえる、ドガのねらいを示す",
    },
  ],
  price: {
    anchor: {
      title: "休む踊り子（パステルとグワッシュ）",
      artist: "エドガー・ドガ",
      sale: "2008年11月、サザビーズ（ニューヨーク）",
      year: 2008,
      usd: 37_042_500,
      usdLabel: "約3,704万ドル（記事の金額。手数料の有無は書かれていない）",
      source: {
        label:
          "The Art Wolf（2008年11月4日の記事。ドガの落札記録と報道。HENI も2022年のブロンズ彫刻の前の記録としてこの額を挙げる）",
        url: "https://theartwolf.com/news/sothebys-imp-nov-2008/",
      },
      rule: "① 同じ作者の作品。ドガの絵（パステル）の落札最高額（全体の記録は2022年のブロンズ彫刻『14歳の小さな踊り子』）",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術4・希少性3・物語2・影響3",
      views: 55_874,
      viewsNote:
        "基準の作品の記事がないため、作者「エドガー・ドガ」の記事でくらべた",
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
      id: "danceclass",
      text: "同じドガ。ふとした一瞬をとらえる人物の描き方を、ダンス教室の絵と比べましょう。",
    },
    {
      id: "conch",
      text: "花瓶の花を描いた絵。18世紀の静物画と、花束と人物を組み合わせた19世紀のドガを比べましょう。",
    },
  ],
  kata: ["comp", "order", "icon", "style", "place"],
  quiz: [
    {
      q: "この絵で、画面の中央を占めているのは何ですか。",
      a: "花束",
      why: "女性は右はしに押しこまれている。",
    },
    {
      q: "ドガは、自分の芸術についてどう語りましたか。",
      a: "「私の芸術ほど自然発生的でないものはない」",
      why: "偶然に見える構図も、念入りに考えていた。",
    },
    {
      q: "花束の花から、いつごろの訪問だとわかりますか。",
      a: "夏の終わり",
      why: "ダリア、アスター、ガイラルディアの花。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「A Woman Seated beside a Vase of Flowers (Madame Paul Valpinçon?)」（作品ページ・音声ガイド 6170）",
      url: "https://www.metmuseum.org/en/art/collection/search/436121",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/436121）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436121",
    },
  ],
  checkedAt: "2026-12-02",
};
