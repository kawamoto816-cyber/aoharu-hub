import type { ArtWork } from "../types";

// 聖ベルナルディーノ（サーノ・ディ・ピエトロ）。基本データはメトロポリタン美術館の公式 API（objects/458986）、内容は作品ページで確認（2026-12-02）。
// 1447年か（API の表記は「1447?」）・テンペラ・板・金地・24.1×22.2cm・1975年ロバート・リーマン・コレクション（1975.1.46）・展示されていない・
// 作品ページ：15世紀の重要なフランシスコ会の説教者サン・ベルナルディーノを、修道会の服で描く・聖なる組み文字「YHS」を書いた板を持つ・
// リーマン・コレクションの聖フランチェスコの板（1975.1.50）と同じ祭壇画の一部で、柱の下のほうにあったとみられる・シエナのオッセルヴァンツァ聖堂にあるサーノの三連祭壇画の柱の板に似ている・
// サーノは人気があり、とても多くの作品を残したシエナの画家・写本装飾家。音声ガイドなし。
// 日本語版 Wikipedia に作品の記事も作者の記事も見つからない → popularityFixed 1/3。
// 基準：2018年5月23日ごろ、サザビーズ（ニューヨーク）持ち運べる三連祭壇画「聖母子と福音書記者聖ヨハネ、聖ヒエロニムス」（1450〜55年ごろ）160万ドル、サーノの世界最高額（artdaily）。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const BERNARDINO: ArtWork = {
  id: "bernardino",
  group: "seiyo",
  title: "聖ベルナルディーノ",
  artist: "サーノ・ディ・ピエトロ",
  hitokoto:
    "金色の背景に、茶色い修道服の聖人。胸に掲げた青い板には、光を放つ「YHS」の文字。手のひらほどの祭壇画のかけら。",
  data: [
    ["制作", "1447年か"],
    ["材料", "テンペラ・板・金地"],
    ["大きさ", "縦24.1×横22.2cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/bernardino.jpg",
    width: 1093,
    height: 1200,
    alt: "金地の背景に、頭に光の輪をつけた茶色い修道服の男性。胸の前に、金の光線に囲まれた文字の入った青い板を持つ",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "サーノ・ディ・ピエトロ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Saint_Bernardino_MET_DT3034.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Saint Bernardino」",
    url: "https://www.metmuseum.org/en/art/collection/search/458986",
  },
  points: [
    {
      title: "光る「YHS」",
      body: "胸の前の青い板には、金の光線に囲まれた「YHS」の文字。聖なる組み文字です。",
      kata: ["sym", "icon"],
    },
    {
      title: "修道会の服",
      body: "聖人は、フランシスコ会の修道士の服を着ています。15世紀のイタリアで活躍した、重要な説教者でした。",
      kata: ["icon"],
    },
    {
      title: "金の背景",
      body: "背景は金。板に金地をつくり、テンペラで描いています。頭のまわりの光の輪にも、細かな模様が見えます。",
      kata: ["style"],
    },
  ],
  stories: [
    {
      title: "祭壇画のかけら",
      body: "この小さな板は、もとは大きな祭壇画の一部で、柱の下のほうにはめこまれていたと考えられています。同じリーマン・コレクションにある聖フランチェスコの板も、同じ祭壇画から来たものです。",
    },
    {
      title: "シエナの人気画家",
      body: "サーノ・ディ・ピエトロは、イタリアのシエナで人気があり、とてもたくさんの作品を残した画家で、写本の挿絵も描きました。シエナの聖堂に残るサーノの祭壇画の柱の板と、よく似ています。",
    },
    {
      title: "2018年の記録",
      body: "2018年、サーノの持ち運べる小さな三連祭壇画がニューヨークのオークションで160万ドルで落札され、サーノの世界最高額になりました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 2,
      why: "決まった姿で聖人を描く、伝統的な祭壇画",
    },
    { key: "技術", score: 4, why: "金地と、細かな模様の光の輪" },
    { key: "希少性", score: 3, why: "15世紀の祭壇画の、ばらばらになった1枚" },
    { key: "物語", score: 3, why: "祭壇画のかけらと、シエナの聖人" },
    { key: "影響", score: 2, why: "シエナで多くの作品を残した画家の1点" },
  ],
  price: {
    anchor: {
      title:
        "聖母子と福音書記者聖ヨハネ、聖ヒエロニムス（持ち運べる三連祭壇画）",
      artist: "サーノ・ディ・ピエトロ",
      sale: "2018年5月、サザビーズ（ニューヨーク）",
      year: 2018,
      usd: 1_600_000,
      usdLabel: "約160万ドル（記事の金額）",
      source: {
        label:
          "artdaily「Sotheby's Sales of European Art and Master Paintings total $23.4 million in New York」",
        url: "https://artdaily.com/news/104836/images/close.gif",
      },
      rule: "① 同じ作者の作品。サーノの落札最高額（記事の時点）",
      scoreTotal: 15,
      scoreWhy:
        "革新性2・技術4・希少性4・物語3・影響2（完全な形で残る三連祭壇画）",
    },
    popularityFixed: {
      value: 1 / 3,
      why: "日本語版 Wikipedia に作品の記事も作者の記事も見つからないため、知名度は下限の1/3倍",
    },
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "jerome",
      text: "同じ15世紀イタリアの、テンペラで描いた小さな信仰の絵。フィレンツェのボッティチェリと、シエナのサーノです。",
    },
    {
      id: "shepherds",
      text: "同じ1450年ごろのイタリア。金の背景の聖人と、細かな風景の中の聖家族を比べましょう。",
    },
  ],
  kata: ["sym", "icon", "style"],
  quiz: [
    {
      q: "聖人が持つ板に書かれている聖なる組み文字は何ですか。",
      a: "YHS",
      why: "金の光線に囲まれている。",
    },
    {
      q: "この聖人が着ているのは、どの修道会の服ですか。",
      a: "フランシスコ会",
      why: "15世紀の重要な説教者だった。",
    },
    {
      q: "この小さな板は、もとは何の一部でしたか。",
      a: "祭壇画（柱の下のほう）",
      why: "聖フランチェスコの板も同じ祭壇画から来た。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Saint Bernardino」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/458986",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/458986）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/458986",
    },
  ],
  checkedAt: "2026-12-02",
};
