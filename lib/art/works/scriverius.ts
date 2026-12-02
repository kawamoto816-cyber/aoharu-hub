import type { ArtWork } from "../types";

// ペトルス・スクリヴェリウスの肖像（フランス・ハルス）。基本データはメトロポリタン美術館の公式 API（objects/436619）、内容は作品ページで確認（2026-12-02）。
// 1626年・油彩・板・22.2×16.5cm・1929年 H・O・ハヴマイヤー夫人遺贈（29.100.8）・現在は展示されていない・
// 作品ページ：スクリヴェリウスは名高い歴史家・詩人で、古典文学の学者・妻アンナ・ファン・デル・アール（ライデン市参事会員の娘）の肖像と対（29.100.9）・
// 大きさ、だ円の形、だまし絵の額縁は、それまで数十年、オランダの肖像版画でよく使われていたもの・男性の肖像だけが1626年にヤン・ファン・デ・ヴェルデ2世によって版画にされ、刷りはヨーロッパ中の学者仲間に送られたとみられる・
// 板の絵は家族の記念の品として手元に残された・ハルスはふだん大きな画面で描く生き生きとした効果を、この小さな板でも実現した・2枚ともハルスのモノグラムと1626年の年記（メタデータ）。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。ハルス2点目。基準は duyst.ts と同じ。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const SCRIVERIUS: ArtWork = {
  id: "scriverius",
  group: "seiyo",
  title: "ペトルス・スクリヴェリウスの肖像",
  artist: "フランス・ハルス",
  hitokoto:
    "縦22cmほどの小さな板。だ円の窓から、学者が手を外に出してこちらを見る。",
  data: [
    ["制作", "1626年"],
    ["材料", "油彩・板"],
    ["大きさ", "縦22.2×横16.5cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/scriverius.jpg",
    width: 889,
    height: 1200,
    alt: "茶色の板に描かれただ円の枠の中に、白い大きなひだ襟と黒い服のひげの男性。組んだ手が枠の外にはみ出している",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "フランス・ハルス",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Petrus_Scriverius_(1576%E2%80%931660)_MET_DP247208.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Petrus Scriverius (1576–1660)」",
    url: "https://www.metmuseum.org/en/art/collection/search/436619",
  },
  points: [
    {
      title: "だ円の窓",
      body: "人物はだ円の枠の中にいます。この大きさ、だ円の形、だまし絵の枠は、当時のオランダの肖像版画でよく使われていた形です。",
      kata: ["comp"],
    },
    {
      title: "枠からはみ出す手",
      body: "組んだ手と服のはしが、だ円の枠の外に出ています。人物がこちら側にいるように見えます。",
      kata: ["comp", "style"],
    },
    {
      title: "小さな板",
      body: "縦22cmほどの小さな板。ハルスはふだん大きな画面で描く生き生きとした効果を、ここでも実現しています。",
      kata: ["style"],
    },
  ],
  stories: [
    {
      title: "歴史家で詩人",
      body: "ペトルス・スクリヴェリウスは、名高い歴史家・詩人で、古典文学の学者でした。",
    },
    {
      title: "妻と2枚1組",
      body: "妻アンナ・ファン・デル・アール（ライデン市参事会員の娘）の肖像と2枚1組で、こちらもメトロポリタン美術館にあります。",
    },
    {
      title: "版画になった肖像",
      body: "男性の肖像だけが、1626年に版画になりました。刷ったものはヨーロッパ中の学者仲間に送られたとみられます。板の絵は、家族の記念の品として手元に残されました。",
    },
  ],
  values: [
    { key: "革新性", score: 4, why: "肖像版画の形を油彩に取り入れた" },
    { key: "技術", score: 4, why: "小さな板で生き生きとした描写" },
    { key: "希少性", score: 3, why: "妻の肖像と2枚1組で残る" },
    { key: "物語", score: 4, why: "学者仲間に送られた版画と家族の記念品" },
    { key: "影響", score: 3, why: "オランダの肖像版画とつながる1点" },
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
      id: "duyst",
      text: "同じハルス。腰に手をあてたビール醸造業者の大きな肖像と、小さな板の学者の肖像を比べましょう。",
    },
    {
      id: "portinari",
      text: "これも描いた額縁で人物をこちらに出して見せる肖像。メムリンクの夫婦の肖像と比べましょう。",
    },
  ],
  kata: ["comp", "style"],
  quiz: [
    {
      q: "スクリヴェリウスは、どんな仕事をしていた人ですか。",
      a: "歴史家・詩人（古典文学の学者）",
      why: "メトロポリタン美術館の解説より。",
    },
    {
      q: "このだ円の枠の形は、もとは何でよく使われていましたか。",
      a: "オランダの肖像版画",
      why: "数十年前から使われていた。",
    },
    {
      q: "この肖像と2枚1組になっているのは、だれの肖像ですか。",
      a: "妻アンナ・ファン・デル・アール",
      why: "2枚ともメトロポリタン美術館にある。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Petrus Scriverius (1576–1660)」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/436619",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/436619）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/436619",
    },
    {
      label:
        "artdaily（AP）「Liz Taylor-owned Dutch master sells for $2M in New York City」（2012年）",
      url: "https://artdaily.com/news/53255/",
    },
  ],
  checkedAt: "2026-12-02",
};
