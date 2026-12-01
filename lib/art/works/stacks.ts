import type { ArtWork } from "../types";

// 積みわら（夏の終わり）（モネ）。基本データ・解説・来歴はシカゴ美術館の公式 API（artworks/64818）、連作の背景は同館のデジタル出版
// 「Monet Paintings and Drawings at the Art Institute of Chicago」Cat. 27–33（前半の本文）で確認（2026-12-02）。
// 1890〜91年・油彩・カンヴァス・60×100.5cm・左下に「Claude Monet 91」・アーサー・M・ウッドの寄贈（1985.1103）・
// 積みわらは高さ15〜20フィート、ジヴェルニーの家のすぐ外・外で何台ものイーゼルを並べて同時に描き、アトリエで仕上げた・
// 1891年5月、デュラン＝リュエル画廊の小部屋に15点、批評でも売上でも前例のない成功・夏や秋の絵では頂上が地平線を破って空へ・モネにとって暮らしと生きることの象徴・
// のちポプラ、ルーアン大聖堂、庭の連作へ・連作は約25点、シカゴ美術館は6点で世界一・干し草ではなく麦の山（ロバート・ハーバートの説）・
// 来歴：1891年5月にデュラン＝リュエルが3,000フラン、8月にシカゴのポッター・パーマーが6,000フラン。
// 知名度は連作の記事「積みわら」の閲覧数を使った。画像は Wikimedia Commons（シカゴ美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則。

export const STACKS: ArtWork = {
  id: "stacks",
  group: "seiyo",
  title: "積みわら（夏の終わり）",
  artist: "クロード・モネ",
  hitokoto:
    "同じ積みわらを、季節と時間を変えて約25枚。光そのものを描こうとした、モネの連作の1枚。",
  data: [
    ["制作", "1890〜91年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦60×横100.5cm"],
    ["所蔵", "シカゴ美術館"],
  ],
  image: {
    src: "/media/art/stacks.jpg",
    width: 1400,
    height: 830,
    alt: "夏の終わりのやわらかな光の中、畑に大小2つの円すい形の積みわらが立つ。奥に木々と丘",
    credit: {
      via: "Wikimedia Commons（シカゴ美術館 オープンアクセス）",
      author: "クロード・モネ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Claude_Monet_-_Stacks_of_Wheat_(End_of_Summer)_-_1985.1103_-_Art_Institute_of_Chicago.jpg",
    },
  },
  official: {
    label: "シカゴ美術館「Stacks of Wheat (End of Summer)」",
    url: "https://www.artic.edu/artworks/64818/stacks-of-wheat-end-of-summer",
  },
  points: [
    {
      title: "空にとどく頂上",
      body: "夏や秋の絵では、積みわらのとがった頂上が地平線をこえて空にとどいています。冬の絵では、丘と畑の帯に包まれるように描かれます。季節による置き方のちがいに注目しましょう。",
      kata: ["comp", "compare"],
    },
    {
      title: "何台ものイーゼル",
      body: "モネは外に何台ものイーゼルを並べ、光の変化に合わせて同時に何枚も描きました。そのあとアトリエで、画面全体の色の調和を整えました。",
      kata: ["light", "mat"],
    },
    {
      title: "光の色",
      body: "よく見ると、積みわらにはピンクやオレンジ、紫や青の色が使われています。夏の終わりの光が、どんな色に見えたのか確かめましょう。",
      kata: ["color", "light"],
    },
  ],
  stories: [
    {
      title: "家のすぐ外",
      body: "描かれた積みわらは、高さ15〜20フィート（約5〜6m）。ジヴェルニーのモネの家のすぐ外の畑に立っていました。干し草ではなく、麦を積み上げたものです。",
    },
    {
      title: "15点を並べた展覧会",
      body: "1891年5月、パリのデュラン＝リュエル画廊の小さな部屋に、積みわらの絵15点が並びました。評価の面でも売上の面でも前例のない成功で、モネにとっても19世紀フランス美術にとっても転機になりました。",
    },
    {
      title: "3,000フランからシカゴへ",
      body: "この絵は1891年5月に画商が3,000フランで買い、8月にはシカゴのポッター・パーマーが6,000フランで手に入れました。シカゴ美術館は連作約25点のうち6点を持ち、世界でもっとも多く所蔵しています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "同じ主題を、光と季節を変えて何枚も描いた",
    },
    { key: "技術", score: 4, why: "光の色を、細かな色の重なりで表す" },
    { key: "希少性", score: 4, why: "約25点の連作のうちの1点" },
    { key: "物語", score: 4, why: "15点の展覧会の成功と、モネの家の畑" },
    {
      key: "影響",
      score: 5,
      why: "このあとポプラやルーアン大聖堂の連作へつながった",
    },
  ],
  price: {
    anchor: {
      title: "積みわら",
      artist: "クロード・モネ",
      sale: "2019年5月、サザビーズ（ニューヨーク）",
      year: 2019,
      usd: 110_747_000,
      usdLabel: "約1億1,075万ドル",
      source: {
        label:
          "サザビーズ「Monet's Meules Sells For Astonishing $110.7 Million, A New Artist Record」（2019年）",
        url: "https://www.sothebys.com/en/articles/monets-meules-sells-for-astonishing-110-7-million-a-new-artist-record",
      },
      rule: "① 同じ作者・同じ連作の作品。モネの落札最高額（2019年時点）",
      scoreTotal: 17,
      scoreWhy: "革新性4・技術4・希少性3・物語3・影響3",
      views: 9_810,
      viewsNote: "連作「積みわら」の記事でくらべた",
    },
    views: 9_810,
    lang: "ja",
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "impression",
      text: "同じモネの、「印象派」の名のもとになった絵。すばやく描いた港の朝と、何枚も描き重ねた積みわらです。",
    },
    {
      id: "jatte",
      text: "同じシカゴ美術館の、同じころの絵。光を色の点で組み立てたスーラと比べましょう。",
    },
  ],
  kata: ["comp", "compare", "light", "mat", "color"],
  quiz: [
    {
      q: "同じ主題を、季節や時間を変えて何枚も描くことを何といいますか。",
      a: "連作",
      why: "積みわらの連作は約25点ある。",
    },
    {
      q: "モネの積みわらがあったのは、どこの畑ですか。",
      a: "ジヴェルニーのモネの家のすぐ外",
      why: "高さ15〜20フィートの麦の山だった。",
    },
    {
      q: "積みわらの連作をもっとも多く所蔵する美術館はどこですか。",
      a: "シカゴ美術館",
      why: "約25点のうち6点を持つ。",
    },
  ],
  sources: [
    {
      label: "シカゴ美術館「Stacks of Wheat (End of Summer)」（作品ページ）",
      url: "https://www.artic.edu/artworks/64818/stacks-of-wheat-end-of-summer",
    },
    {
      label: "シカゴ美術館 公式 API（artworks/64818、来歴）",
      url: "https://api.artic.edu/api/v1/artworks/64818",
    },
    {
      label:
        "シカゴ美術館「Monet Paintings and Drawings at the Art Institute of Chicago」Cat. 27–33",
      url: "https://www.artic.edu/digital-publications/48/monet-paintings-and-drawings-at-the-art-institute-of-chicago-2/398/cats-27-33-stacks-of-wheat-189091",
    },
  ],
  checkedAt: "2026-12-02",
};
