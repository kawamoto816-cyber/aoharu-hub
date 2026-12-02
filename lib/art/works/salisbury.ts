import type { ArtWork } from "../types";

// 主教の庭から見たソールズベリー大聖堂（ジョン・コンスタブル）。基本データはメトロポリタン美術館の公式 API（objects/435922）、内容は作品ページで確認（2026-12-02）。
// 1825年ごろ・油彩・カンヴァス・87.9×111.8cm・1950年メアリー・スティルマン・ハークネス遺贈（50.145.8）・
// 作品ページ：フリック・コレクション（ニューヨーク）にある1826年の絵のための、原寸大の習作・完成作は友人のソールズベリー主教ジョン・フィッシャーのため・主教は両方の絵の左下に・
// 依頼は1822年にさかのぼる・構図を練るうちに、木々の天井をひらき、晴れた空を加えて中世の尖塔を囲んだ・尖塔はイングランドでいちばん高い・音声ガイド6046は文字起こしなし。
// 日本語版 Wikipedia の「ソールズベリー大聖堂」は建物の記事で、この絵の記事は見つからない → popularityFixed 1/3。
// 基準：2012年7月3日、クリスティーズ（ロンドン）「閘門（ザ・ロック）」2,244万1,250ポンド（3,512万558ドル）、コンスタブルの最高額（theartwolf、AP 配信の Fox News）。
// 画像は Wikimedia Commons（メトロポリタン美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const SALISBURY: ArtWork = {
  id: "salisbury",
  group: "seiyo",
  title: "主教の庭から見たソールズベリー大聖堂",
  artist: "ジョン・コンスタブル",
  hitokoto:
    "木々のアーチの向こうに、晴れた空へのびる白い尖塔。友人の主教のために描いた大聖堂の、原寸大の下絵。",
  data: [
    ["制作", "1825年ごろ"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦87.9×横111.8cm"],
    ["所蔵", "メトロポリタン美術館（ニューヨーク）"],
  ],
  image: {
    src: "/media/art/salisbury.jpg",
    width: 1400,
    height: 1103,
    alt: "左右の大きな木がアーチをつくり、その奥に高い尖塔の大聖堂。青空と白い雲、手前の水辺に牛、左下の小道に人の姿",
    credit: {
      via: "Wikimedia Commons（メトロポリタン美術館 オープンアクセス）",
      author: "ジョン・コンスタブル",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Salisbury_Cathedral_from_the_Bishop%27s_Grounds_MET_DP164837.jpg",
    },
  },
  official: {
    label:
      "メトロポリタン美術館「Salisbury Cathedral from the Bishop's Grounds」",
    url: "https://www.metmuseum.org/en/art/collection/search/435922",
  },
  points: [
    {
      title: "木々の額縁",
      body: "左右の木が枝をのばし、大聖堂を囲む額縁のようになっています。コンスタブルは構図を練るうちに、木々の天井をひらいて、晴れた空を加えました。",
      kata: ["comp", "order"],
    },
    {
      title: "イングランドいちばんの尖塔",
      body: "まん中にそびえる尖塔は、イングランドでいちばん高いとされます。中世に建てられた大聖堂が、青空と白い雲を背に光を受けています。",
      kata: ["place", "icon"],
    },
    {
      title: "左下の人物",
      body: "左下の小道にいる人物をさがしてみましょう。この絵を依頼した主教が、ここに描かれています。手前の水辺には牛もいます。",
      kata: ["icon", "comp"],
    },
  ],
  stories: [
    {
      title: "友人の主教のために",
      body: "完成作は、コンスタブルの友人だったソールズベリー主教ジョン・フィッシャーのために描かれました。依頼は1822年にさかのぼります。",
    },
    {
      title: "原寸大の習作",
      body: "この絵は、1826年に仕上げた絵のための、同じ大きさの習作（下絵）です。完成作は今、ニューヨークのフリック・コレクションにあります。主教は両方の絵の左下に描かれています。",
    },
    {
      title: "空を明るく",
      body: "コンスタブルは描き進めるうちに、木々のすきまを広げ、晴れた空を加えて尖塔を引き立てました。習作と完成作を比べると、画家が考えた跡が見えてきます。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 3,
      why: "実際の風景を、空と光を工夫して描いた",
    },
    { key: "技術", score: 4, why: "木の葉や雲、建物の光を描き分ける" },
    { key: "希少性", score: 3, why: "完成作とは別の、原寸大の習作" },
    { key: "物語", score: 4, why: "友人の主教の依頼と、絵の中の主教" },
    { key: "影響", score: 4, why: "イギリス風景画を代表する画家の名所の絵" },
  ],
  price: {
    anchor: {
      title: "閘門（ザ・ロック）",
      artist: "ジョン・コンスタブル",
      sale: "2012年7月、クリスティーズ（ロンドン）。2,244万1,250ポンド",
      year: 2012,
      usd: 35_120_558,
      usdLabel: "約3,512万ドル（記事のドル換算）",
      source: {
        label: "theartwolf.com「Constable's The Lock sold at Christie's」",
        url: "https://theartwolf.com/news/constable-lock-christies-sold/",
      },
      rule: "① 同じ作者の作品。コンスタブルの落札最高額（記事の時点）",
      scoreTotal: 19,
      scoreWhy: "革新性4・技術4・希少性4・物語3・影響4",
      views: 8_820,
      viewsNote:
        "基準の作品の記事がないため、作者「ジョン・コンスタブル」の記事でくらべた",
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
      id: "whalers",
      text: "同じころのイギリスの風景画家ターナー。荒れる海の光と、晴れた空の下の大聖堂を比べましょう。",
    },
    {
      id: "viaduct",
      text: "木の間から遠くの風景を見せる構図。セザンヌの絵と並べてみましょう。",
    },
  ],
  kata: ["comp", "order", "place", "icon"],
  quiz: [
    {
      q: "この絵の完成作は、だれのために描かれましたか。",
      a: "コンスタブルの友人、ソールズベリー主教ジョン・フィッシャー",
      why: "主教は絵の左下に描かれている。",
    },
    {
      q: "この絵は、完成作に対してどんな絵ですか。",
      a: "同じ大きさの習作（下絵）",
      why: "完成作（1826年）はニューヨークのフリック・コレクションにある。",
    },
    {
      q: "コンスタブルが描き進めるうちに加えたものは何ですか。",
      a: "晴れた空（木々のすきまを広げた）",
      why: "尖塔を引き立てるため。",
    },
  ],
  sources: [
    {
      label:
        "メトロポリタン美術館「Salisbury Cathedral from the Bishop's Grounds」（作品ページ）",
      url: "https://www.metmuseum.org/en/art/collection/search/435922",
    },
    {
      label: "メトロポリタン美術館 公式 API（objects/435922）",
      url: "https://collectionapi.metmuseum.org/public/collection/v1/objects/435922",
    },
  ],
  checkedAt: "2026-12-02",
};
