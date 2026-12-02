import type { ArtWork } from "../types";

// 睡蓮（モネ、1906年）。基本データ・解説・来歴はシカゴ美術館の公式 API（artworks/16568）と作品ページで確認（2026-12-02）。
// 1906年・油彩・カンヴァス・89.9×94.1cm・右下に「Claude Monet 1906」の署名・マーティン・A・ライアソン夫妻コレクション（1933.1157）・
// 解説：1890年代にジヴェルニーにつくった水の庭が、約25年にわたり主な着想源に・睡蓮の連作は約250点・日本の橋のある池から、オランジュリーの壁画（1914〜26年）のほぼ抽象的な睡蓮へ向かう中ほど・
// 1903〜08年の一群の1点・ほぼ正方形の画面で水面だけに集中・左下と右上の睡蓮の群れが道をつくり、水面に木々と雲が映る・モネは「とりつかれている」とよんだ・調査で描く途中の大きな変更が多く見つかった・
// 来歴：1909年デュラン＝リュエルとベルネーム＝ジュヌへ・1914年シカゴのライアソンが購入・1933年遺贈。1909年のデュラン＝リュエル画廊「睡蓮」展に出品。
// 日本語版 Wikipedia は連作の記事「睡蓮 (モネ)」（2025/11〜2026/10 の閲覧 52,463）。
// 画像は Wikimedia Commons（シカゴ美術館のオープンアクセス画像、CC0）。推定価格は docs/art-price.md の規則（基準は stacks.ts と同じ）。

export const LILIES: ArtWork = {
  id: "lilies",
  group: "seiyo",
  title: "睡蓮",
  artist: "クロード・モネ",
  hitokoto:
    "岸も空も描かず、水面だけ。映りこむ雲と木々のあいだに、睡蓮が浮かぶ。",
  data: [
    ["制作", "1906年"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦89.9×横94.1cm"],
    ["所蔵", "シカゴ美術館"],
  ],
  image: {
    src: "/media/art/lilies.jpg",
    width: 1200,
    height: 1155,
    alt: "青い水面に空と木々の影が映り、左下と右上に緑の睡蓮の葉の群れ。ところどころに赤や白の花",
    credit: {
      via: "Wikimedia Commons（シカゴ美術館 オープンアクセス）",
      author: "クロード・モネ",
      license: "CC0 1.0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Claude_Monet_-_Water_Lilies_-_1933.1157_-_Art_Institute_of_Chicago.jpg",
    },
  },
  official: {
    label: "シカゴ美術館「Water Lilies」",
    url: "https://www.artic.edu/artworks/16568/water-lilies",
  },
  points: [
    {
      title: "水面だけ",
      body: "ほぼ正方形の画面には、岸も空もありません。モネは水面だけに集中しました。空がどこに描かれているか、水に映る雲と木々の影から探してみましょう。",
      kata: ["comp", "light"],
    },
    {
      title: "睡蓮がつくる道",
      body: "左下と右上の睡蓮の群れが、画面の中に一本の道のような流れをつくっています。目がどう動くか、たどってみましょう。",
      kata: ["order", "comp"],
    },
    {
      title: "描き直しのあと",
      body: "美術館の調査で、描いている途中に大きな変更が何度も加えられたことがわかっています。モネ自身、この連作を「とりつかれている」とよびました。",
      kata: ["mat", "words"],
    },
  ],
  stories: [
    {
      title: "自分でつくった庭",
      body: "モネは1890年代、ジヴェルニーの家に水の庭をつくりました。そこから約25年、この庭が主な題材になり、睡蓮の絵はおよそ250点にのぼります。",
    },
    {
      title: "壁画への途中",
      body: "日本風の橋のある池の絵から、パリのオランジュリー美術館のほぼ抽象的な大壁画（1914〜26年）へ。この絵は、その歩みの中ほど、1903〜08年に描かれた一群の1点です。",
    },
    {
      title: "シカゴへ",
      body: "1909年にパリの画商デュラン＝リュエルの「睡蓮」展に出品され、1914年にシカゴのライアソンが買いました。1933年に美術館へ遺贈されています。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 4,
      why: "岸も空も描かず、水面だけで画面をつくった",
    },
    { key: "技術", score: 4, why: "映りこみと睡蓮を、色の筆触で重ねる" },
    { key: "希少性", score: 3, why: "約250点ある連作の1点" },
    { key: "物語", score: 4, why: "自分でつくった庭を、四半世紀描き続けた" },
    {
      key: "影響",
      score: 4,
      why: "ほぼ抽象的なオランジュリーの壁画へ向かう連作",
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
      rule: "① 同じ作者の作品。モネの落札最高額（2019年時点）",
      scoreTotal: 17,
      scoreWhy: "革新性4・技術4・希少性3・物語3・影響3",
      views: 9_810,
      viewsNote:
        "連作「積みわら」の記事。この作品は連作「睡蓮 (モネ)」の記事の閲覧数でくらべた",
    },
    views: 52_463,
    lang: "ja",
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "stacks",
      text: "同じモネ・同じシカゴ美術館の連作。畑の積みわらと、庭の池の水面です。",
    },
    {
      id: "impression",
      text: "同じモネの水面。1870年代の港の朝と、のちに自分でつくった庭の池を比べましょう。",
    },
  ],
  kata: ["comp", "light", "order", "mat", "words"],
  quiz: [
    {
      q: "モネが睡蓮を描いた庭があった場所はどこですか。",
      a: "ジヴェルニー",
      why: "1890年代に水の庭をつくった。",
    },
    {
      q: "モネの睡蓮の絵は、およそ何点ありますか。",
      a: "約250点",
      why: "約25年にわたって描き続けた。",
    },
    {
      q: "この絵に描かれていないものは、次のどれですか。（岸・水面・睡蓮）",
      a: "岸",
      why: "モネは水面だけに集中した。",
    },
  ],
  sources: [
    {
      label: "シカゴ美術館「Water Lilies」（作品ページ）",
      url: "https://www.artic.edu/artworks/16568/water-lilies",
    },
    {
      label: "シカゴ美術館 公式 API（artworks/16568、解説・来歴）",
      url: "https://api.artic.edu/api/v1/artworks/16568",
    },
  ],
  checkedAt: "2026-12-02",
};
