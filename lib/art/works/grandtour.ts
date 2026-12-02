import type { ArtWork } from "../types";

// 若い男性の肖像（ポンペオ・バトーニ）。基本データはメトロポリタン美術館の公式 API（objects/435623）、内容は作品ページで確認（2026-12-02）。
// 1760〜65年ごろ・油彩・カンヴァス・246.7×175.9cm・1903年ロジャーズ基金で購入（03.37.1）・
// 作品ページ：ローマでバトーニに肖像を頼むことは、グランド・ツアーの旅行者にとってほとんど通過儀礼だった・この若者はいちばんぜいたくな全身像を選んだ・人物がだれかは今もわからない・
// バトーニがくり返し使った小道具：ミネルヴァ像、天球儀（アーミラリー天球儀）、本（古代と現代のローマの案内書、画家の伝記、ホメロス『オデュッセイア』）＝グランド・ツアーの教養を示す・
// テーブルの上に、ハドリアヌス帝が愛した青年アンティノウスの大きな浮き彫り。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：2013年1月末、サザビーズ（ニューヨーク）「スザンナと長老たち」1,139万4,500ドル、バトーニの最高額（artdaily）。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const GRANDTOUR: ArtWork = {
  id: "grandtour",
  group: "seiyo",
  title: "若い男性の肖像",
  artist: "ポンペオ・バトーニ",
  hitokoto:
    "赤い上着で胸をはる、名前のわからない若者。ローマへの「グランド・ツアー」の記念に描かせた、高さ2.5メートル近い全身像。",
  data: [
    ["制作", "1760〜65年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦246.7×横175.9cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/grandtour.jpg",
    width: 850,
    height: 1200,
    alt: "金の刺しゅうの赤い上着の若い男性が、腰に手をあてて立ち、左の金色のテーブルを指す。テーブルに本と浮き彫り、奥に女神の像と天球儀、足もとに犬",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ポンペオ・バトーニ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Portrait_of_a_Young_Man_MET_DT4577.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Portrait of a Young Man」",
    url: "https://www.metmuseum.org/en/art/collection/search/435623",
  },
  points: [
    {
      title: "教養を示す小道具",
      body: "奥には知恵の女神ミネルヴァの像と天球儀（星の動きを表す道具）。テーブルには古代と現代のローマの案内書、画家の伝記、ホメロスの『オデュッセイア』が置かれています。どれも、旅で身につけた教養を示す小道具です。",
      kata: ["sym", "icon"],
    },
    {
      title: "古代の浮き彫り",
      body: "テーブルの上の大きな浮き彫りは、古代ローマの皇帝ハドリアヌスが愛した青年アンティノウスの姿です。若者は古代の美術品を指さし、その価値がわかる人物であることを示しています。",
      kata: ["icon", "place"],
    },
    {
      title: "いちばんぜいたくな形",
      body: "高さ2.5メートル近い全身像。肖像画の中でもいちばんぜいたくな形を、この若者は選びました。金の刺しゅうの赤い上着にも注目しましょう。",
      kata: ["comp", "style"],
    },
  ],
  stories: [
    {
      title: "グランド・ツアーの通過儀礼",
      body: "18世紀、イギリスなどの裕福な若者は、仕上げの教育としてイタリアなどを旅しました。これをグランド・ツアーといいます。ローマでバトーニに肖像を描いてもらうことは、ほとんど通過儀礼だったと美術館は説明しています。",
    },
    {
      title: "名前のわからない若者",
      body: "これほど立派な肖像なのに、描かれた若者がだれなのかは、今もわかっていません。小道具から、どんな旅をした人物なのかを想像してみましょう。",
    },
    {
      title: "くり返し使った小道具",
      body: "ミネルヴァ像や天球儀、本は、バトーニがほかの肖像でもくり返し使った小道具です。旅行者が求める「教養ある紳士」の姿を、決まった道具で描き出しました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "決まった小道具で、旅で得た教養を示した",
    },
    {
      key: "技術",
      score: 4,
      why: "刺しゅう、金のテーブル、大理石を描き分ける",
    },
    {
      key: "希少性",
      score: 3,
      why: "多く描かれた旅行者の肖像の、大きな全身像",
    },
    { key: "物語", score: 4, why: "グランド・ツアーと、名前のわからない若者" },
    { key: "影響", score: 3, why: "18世紀ローマで人気の肖像画家の作品" },
  ],
  price: {
    anchor: {
      title: "スザンナと長老たち",
      artist: "ポンペオ・バトーニ",
      sale: "2013年1月、サザビーズ（ニューヨーク）",
      year: 2013,
      usd: 11_394_500,
      usdLabel: "約1,139万ドル（記事の金額）",
      source: {
        label:
          "artdaily「Sotheby's Old Masters Week sales bring more than $80 million; record set for Pompeo Girolamo Batoni」",
        url: "https://artdaily.com/news/60505/Sotheby-s-Old-Masters-Week-sales-bring-more-than--80-million--record-set-for-Pompeo-Girolamo-Batoni",
      },
      rule: "① 同じ作者の作品。バトーニの落札最高額（記事の時点）",
      scoreTotal: 16,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響3",
      views: 703,
      viewsNote:
        "基準の作品の記事がないため、作者「ポンペオ・バトーニ」の記事でくらべた",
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
      id: "jamesstuart",
      text: "同じく、全身像で身分を示す肖像。どちらも足もとに犬がいます。17世紀のヴァン・ダイクと、18世紀のバトーニを比べましょう。",
    },
    {
      id: "marius",
      text: "同じ18世紀イタリアの画家。古代ローマを描いた大画面と、古代にあこがれた旅行者の肖像です。",
    },
  ],
  kata: ["sym", "icon", "place", "comp", "style"],
  quiz: [
    {
      q: "18世紀の裕福な若者が、仕上げの教育としてイタリアなどを旅したことを何とよびますか。",
      a: "グランド・ツアー",
      why: "ローマでバトーニに肖像を頼むのは、ほとんど通過儀礼だった。",
    },
    {
      q: "この絵の若者は、だれだとわかっていますか。",
      a: "わかっていない",
      why: "今も名前が知られていない。",
    },
    {
      q: "テーブルに置かれた本の中にある、ホメロスの物語は何ですか。",
      a: "『オデュッセイア』",
      why: "ローマの案内書や画家の伝記とともに、教養を示す。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Portrait of a Young Man」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/435623",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/435623）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/435623",
    },
  ],
  checkedAt: "2026-12-02",
};
