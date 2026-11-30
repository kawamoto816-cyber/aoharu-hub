import type { ArtWork } from "../types";

// 星月夜。基本データはニューヨーク近代美術館（MoMA）の作品ページで確認（2026-12-01）。
// 試作の「記憶と想像を合わせて描いた」は不正確（昼間に1階のアトリエで、寝室の窓からの眺めをもとに描いた）ので直した。

export const STARRY: ArtWork = {
  id: "starry",
  group: "seiyo",
  title: "星月夜",
  artist: "フィンセント・ファン・ゴッホ",
  hitokoto:
    "見たままの夜空ではなく、感じた夜空。うずまく筆あとが心の動きになる。",
  data: [
    ["制作", "1889年6月（サン＝レミ）"],
    ["材料", "油彩・カンヴァス"],
    ["大きさ", "縦73.7×横92.1cm"],
    ["所蔵", "ニューヨーク近代美術館（MoMA）"],
  ],
  image: {
    src: "/media/art/starry.jpg",
    width: 1200,
    height: 950,
    alt: "うずまく夜空と三日月、星。手前に黒い糸杉が立ち、下に小さな村が広がる",
    credit: {
      via: "Wikimedia Commons",
      author: "フィンセント・ファン・ゴッホ",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg",
    },
  },
  official: {
    label: "MoMA「The Starry Night」",
    url: "https://www.moma.org/collection/works/79802",
  },
  points: [
    {
      title: "うずまく空",
      body: "空は渦の形の筆あとで埋めつくされています。実際の空の様子より、画家が感じた動きを表しています。",
      kata: ["comp", "mat"],
    },
    {
      title: "筆の向きが見える",
      body: "絵の具を厚めにのせ、筆の向きがそのまま残っています。近づくと、筆の動きをたどれます。",
      kata: ["mat", "order"],
    },
    {
      title: "縦の糸杉と横の村",
      body: "手前の黒い糸杉が縦に立ち、下の村は横に広がります。縦と横、動と静の対比です。",
      kata: ["comp", "sym"],
    },
  ],
  stories: [
    {
      title: "療養所の窓から",
      body: "ゴッホは南フランスのサン＝レミの療養所にいたとき、寝室の東向きの窓から見た眺めをもとに、この絵を描きました。",
    },
    {
      title: "夜ではなく昼に描いた",
      body: "夜空の絵ですが、描いたのは昼間、療養所の1階のアトリエでした。「記憶だけで描いた」とする説明は正確ではないとされます。",
    },
    {
      title: "大きくした糸杉",
      body: "手前の糸杉は、実際より大きく描かれています。見たままより、画面の中での役割を優先した工夫です。",
    },
  ],
  values: [
    {
      key: "革新性",
      score: 5,
      why: "感じたことを、筆あとと形のうねりで表した",
    },
    { key: "技術", score: 4, why: "筆の向きで、空の動きを組み立てている" },
    { key: "希少性", score: 4, why: "ゴッホの代表作のひとつ" },
    { key: "物語", score: 5, why: "療養所の窓、画家の生涯" },
    {
      key: "影響",
      score: 5,
      why: "20世紀の表現主義などにつながる、心を描く絵の象徴",
    },
  ],
  price: {
    anchor: {
      title: "糸杉のある果樹園",
      artist: "フィンセント・ファン・ゴッホ",
      sale: "2022年11月、クリスティーズ（ニューヨーク）",
      year: 2022,
      usd: 117_200_000,
      usdLabel: "約1億1,720万ドル",
      source: {
        label:
          "The Art Newspaper「A Van Gogh record: landscape of orchard with cypresses soars to $117m at Paul Allen auction」",
        url: "https://www.theartnewspaper.com/2022/11/11/a-van-gogh-record-landscape-of-orchard-with-cypresses-soars-to-117m-at-paul-allen-auction",
      },
      rule: "① 同じ作者の作品。ファン・ゴッホの絵画の落札最高額（2022年時点）",
      scoreTotal: 15,
      scoreWhy: "革新性3・技術4・希少性3・物語3・影響2",
      views: 6_300,
    },
    views: 1_073_684,
    condition: {
      value: 1,
      why: "来歴がはっきりしていて、美術館で保存されている",
    },
  },
  compare: [
    {
      id: "wave",
      text: "ゴッホは日本の浮世絵に強くひかれた画家です。うねる波と、うずまく空を見くらべてください。",
    },
  ],
  kata: ["comp", "mat", "sym", "compare"],
  quiz: [
    {
      q: "星月夜は、ゴッホがどこにいたときに描いた絵ですか。",
      a: "南フランス・サン＝レミの療養所",
      why: "寝室の東向きの窓からの眺めがもとになっている。",
    },
    {
      q: "星月夜は、夜に外で描いた絵ですか。",
      a: "いいえ。昼間に療養所の1階のアトリエで描いた",
      why: "窓からの眺めをもとに、画面の中で組み立てた。",
    },
    {
      q: "画面の手前で、縦にのびる黒い木は何ですか。",
      a: "糸杉",
      why: "実際より大きく描かれ、横に広がる村と対比をつくる。",
    },
  ],
  related: [
    {
      label: "中学美術：バロックから印象派へ",
      href: "/learn/lecture/j-art-baroque-insho",
    },
  ],
  sources: [
    {
      label:
        "MoMA「Vincent van Gogh, The Starry Night, Saint Rémy, June 1889」",
      url: "https://www.moma.org/collection/works/79802",
    },
    {
      label:
        "Wikipedia「The Starry Night」（東向きの窓・昼間に1階で制作・糸杉）",
      url: "https://en.wikipedia.org/wiki/The_Starry_Night",
    },
  ],
  checkedAt: "2026-12-01",
};
