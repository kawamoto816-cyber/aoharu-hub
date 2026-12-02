import type { ArtWork } from "../types";

// 編みものをする若い女性（ベルト・モリゾ）。基本データはメトロポリタン美術館の公式 API（objects/437159）、内容は作品ページで確認（2026-12-02）。
// 1883年ごろ・油彩・カンヴァス・50.2×60cm・1967年アデレード・ミルトン・ド・グルート遺贈（67.187.89）・展示されていない・
// 作品ページ：それまでの描き方の決まりを気にせず、顔立ちをさっと流し、細かい描写をはぶいた・今の時代の主題をスナップ写真のようにとらえる・
// モデルは最新の流行の服で、砂利の小道とバラの咲く庭で編みものをする・椅子から、中流家庭で人気になった裏庭だとわかる・
// おそらく1881〜84年の夏を過ごしたブージヴァルで描いた・娘の乳母をモデルにしたかもしれない。音声ガイドなし。
// 日本語版 Wikipedia にこの作品だけの記事は見つからない → popularityFixed 1/3。
// 基準：2013年2月6日、クリスティーズ（ロンドン）「昼食のあと」（1881年）698万5,250ポンド（1,092万4,931ドル）、モリゾの最高額で、当時女性画家の落札最高額（ArtFixDaily）。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const KNITTING: ArtWork = {
  id: "knitting",
  group: "seiyo",
  title: "編みものをする若い女性",
  artist: "ベルト・モリゾ",
  hitokoto:
    "バラの咲く庭で、編みものをする女性。顔も細部もさっと流し、夏の一瞬をスナップ写真のようにとらえた絵。",
  data: [
    ["制作", "1883年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦50.2×横60cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/knitting.jpg",
    width: 1400,
    height: 1170,
    alt: "緑の庭とバラの茂みを背に、麦わら帽子の女性が木の椅子に座って編みものをする。右に空いた椅子、足もとに明るい小道",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ベルト・モリゾ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Young_Woman_Knitting_MET_DT1928.jpg",
    },
  },
  official: {
    label: "メトロポリタン美術館「Young Woman Knitting」",
    url: "https://www.metmuseum.org/en/art/collection/search/437159",
  },
  points: [
    {
      title: "さっと流した顔",
      body: "女性の顔をよく見ると、目や口ははっきり描かれていません。モリゾは、それまでの決まりを気にせず、顔立ちや細かい描写をはぶきました。",
      kata: ["style"],
    },
    {
      title: "スナップ写真のように",
      body: "編みものの手を動かす一瞬を、スナップ写真のようにとらえています。女性は当時最新の流行の服を着ています。",
      kata: ["style", "icon"],
    },
    {
      title: "庭と椅子",
      body: "砂利の小道、咲いたバラ、そして椅子。椅子があることで、ここが家の裏庭だとわかります。裏庭は、当時の中流家庭で人気になっていました。",
      kata: ["place", "icon"],
    },
  ],
  stories: [
    {
      title: "夏を過ごした村で",
      body: "モリゾは1881〜84年の夏をブージヴァルで過ごしました。この絵もおそらくそこで描かれました。",
    },
    {
      title: "モデルはだれ？",
      body: "モデルは、モリゾの娘の乳母だったかもしれないと考えられています。身近な人の、ふだんの姿を描きました。",
    },
    {
      title: "女性画家の記録",
      body: "2013年、モリゾの別の絵「昼食のあと」がロンドンのオークションで約1,092万ドルで落札されました。当時、女性画家の作品として最高の値段だと報じられました。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "決まりを気にせず、細部をはぶいて一瞬をとらえた",
    },
    { key: "技術", score: 4, why: "細部をはぶいて、庭の明るさを表す" },
    { key: "希少性", score: 3, why: "身近な人を描いた作品の1点" },
    { key: "物語", score: 3, why: "夏の村と、モデルの乳母の話" },
    {
      key: "影響",
      score: 4,
      why: "2013年に女性画家の最高額を記録した画家の作品",
    },
  ],
  price: {
    anchor: {
      title: "昼食のあと",
      artist: "ベルト・モリゾ",
      sale: "2013年2月、クリスティーズ（ロンドン）。698万5,250ポンド",
      year: 2013,
      usd: 10_924_931,
      usdLabel: "約1,092万ドル（記事のドル換算）",
      source: {
        label:
          "ArtFixDaily「Modigliani, Morisot Lead Christie's $213 Million Sale」",
        url: "https://artfixdaily.com/news_feed/2013/02/07/8093-modigliani-morisot-lead-christies-213-million-sale",
      },
      rule: "① 同じ作者の作品。モリゾの落札最高額（記事の時点）",
      scoreTotal: 17,
      scoreWhy: "革新性4・技術4・希少性3・物語3・影響3",
      views: 25_455,
      viewsNote:
        "基準の作品の記事がないため、作者「ベルト・モリゾ」の記事でくらべた",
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
      id: "childsbath",
      text: "同じころフランスで描いた女性画家カサット。身近な人のふだんの姿を、2人はどう描いたでしょう。",
    },
    {
      id: "villeneuve",
      text: "同じころの、明るい屋外の光。シスレーの川辺と、モリゾの庭を比べましょう。",
    },
  ],
  kata: ["style", "icon", "place"],
  quiz: [
    {
      q: "モリゾは、女性の顔をどのように描きましたか。",
      a: "顔立ちをさっと流し、細かく描かなかった",
      why: "それまでの描き方の決まりを気にしなかった。",
    },
    {
      q: "この絵の場所が家の裏庭だとわかる手がかりは何ですか。",
      a: "椅子",
      why: "裏庭は当時の中流家庭で人気になっていた。",
    },
    {
      q: "この絵のモデルは、だれだったかもしれないと考えられていますか。",
      a: "モリゾの娘の乳母",
      why: "身近な人のふだんの姿を描いた。",
    },
  ],
  sources: [
    {
      label: "メトロポリタン美術館「Young Woman Knitting」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/437159",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/437159）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/437159",
    },
  ],
  checkedAt: "2026-12-02",
};
