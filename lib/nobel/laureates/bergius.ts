import type { NobelLaureate } from "../types";

// フリードリヒ・ベルギウス（1931年 化学賞、ボッシュと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1931年の summary）で確かめた（2026-12-05）。
// 温度・圧力の数値（1909年の実験室の300気圧をのぞく）と、特許の年は読んだページにないので書かない。
// 戦争での使われ方は読んだページにないので書かない。

export const BERGIUS: NobelLaureate = {
  id: "bergius",
  group: "world",
  name: "フリードリヒ・ベルギウス",
  reading: "ふりーどりひ・べるぎうす",
  nameEn: "Friedrich Bergius",
  year: 1931,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "in recognition of their contributions to the invention and development of chemical high pressure methods",
  motivationJa:
    "高い圧力を使う化学の方法を発明し、発展させた功績に対して（ボッシュと半分ずつ）",
  living: false,
  hitokoto:
    "石炭に高い圧力で水素をくわえて、液体の油にかえる方法を開発した人。木から糖をつくる方法も研究した。",
  photo: {
    src: "/media/nobel/bergius.jpg",
    width: 280,
    height: 396,
    alt: "男性の白黒の肖像写真",
    caption: "フリードリヒ・ベルギウス（1931年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Bergius.jpg",
    },
  },
  data: [
    ["生まれ", "1884年10月11日、ドイツのブレスラウ近く（いまのポーランド）"],
    ["亡くなった日", "1949年3月30日、アルゼンチンのブエノスアイレス"],
    ["受賞", "1931年 ノーベル化学賞（ボッシュと半分ずつ）"],
    ["受賞のときの所属", "ハイデルベルク大学、IGファルベン社"],
    ["学び", "ブレスラウ大学、ライプツィヒ大学（1907年 学位）"],
    [
      "しごと",
      "1910年 ハノーファーに自分の研究所をつくる、1914年 エッセンの会社の研究所へ",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "石炭はかたい固体だ。これを、車などに使える液体の油にかえることはできないだろうか。",
      fig: "bergius-question",
    },
    {
      title: "どう考えたか",
      body: "ベルギウスは、1909年から高い圧力の実験を始めた。そして、石炭に高い圧力で水素ガスをくわえれば、炭化水素（油のなかま）ができると考えた。",
      fig: "bergius-hydrogen",
    },
    {
      title: "どう確かめられたか",
      body: "1913年、褐炭という石炭を液体の油にかえる方法を開発した。小さな実験から工場の大きさに広げるのに長い年月がかかったが、1927年に石炭の液化の研究をまとめた。この方法は、おもに車の燃料をつくるのに使われた。",
      fig: "bergius-fuel",
    },
  ],
  stories: [
    {
      title: "父の工場で学ぶ",
      body: "父は化学工場をもっていた。ベルギウスは学校に通いながら、父の工場で化学技術の作業を学んだ。",
    },
    {
      title: "木から糖をつくる",
      body: "木のセルロースを分解して糖をつくる方法も研究した。とても濃い塩酸をあつかうむずかしさがあり、15年かけて工場をつくった。",
    },
    {
      title: "アルゼンチンへ",
      body: "晩年はドイツで仕事を見つけられず、アルゼンチンにうつった。1949年、ブエノスアイレスでなくなった。",
    },
  ],
  impact: {
    lead: "石炭から油をつくる研究は、高い圧力を使う化学の大切な成果の一つになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "石炭を油にかえる方法",
        value: "1913年",
        note: "褐炭を液体の油にかえる方法を開発した。",
        source: {
          label: "NobelPrize.org「Friedrich Bergius – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1931/bergius/facts/",
        },
      },
      {
        label: "木から糖をつくる研究",
        value: "15年",
        note: "工場をつくるまでにかかった年月。",
        source: {
          label: "NobelPrize.org「Friedrich Bergius – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1931/bergius/biographical/",
        },
      },
    ],
    moneyNote:
      "石炭の液化の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
    { label: "ボッシュ（高い圧力の化学）", href: "/learn/nobel/bosch" },
    {
      label: "ネルンスト（ベルギウスが学んだ研究所）",
      href: "/learn/nobel/nernst",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1931」",
      url: "https://www.nobelprize.org/prizes/chemistry/1931/summary/",
    },
    {
      label: "NobelPrize.org「Friedrich Bergius – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1931/bergius/facts/",
    },
    {
      label: "NobelPrize.org「Friedrich Bergius – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1931/bergius/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
