import type { NobelLaureate } from "../types";

// ハルトムート・ミヒェル（1988年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1988年 化学賞の press release、ミヒェルの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// 構造を決めた年は facts（1983年）と press release（1982〜85年）でちがうので、press release のはばのある書き方にした。

export const HMICHEL: NobelLaureate = {
  id: "hmichel",
  group: "world",
  name: "ハルトムート・ミヒェル",
  reading: "はるとむーと・みひぇる",
  nameEn: "Hartmut Michel",
  year: 1988,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the determination of the three-dimensional structure of a photosynthetic reaction centre",
  motivationJa:
    "光合成の反応中心のたんぱく質の、立体のつくりを明らかにしたことに対して（ヨハン・ダイゼンホーファー、ロベルト・フーバーと3人で受賞）",
  living: true,
  hitokoto:
    "それまでむずかしいと思われていた膜のたんぱく質の結晶をつくり、光合成のしくみを原子のレベルで知る道をひらいた人。",
  data: [
    ["生まれ", "1948年7月18日、西ドイツのルートヴィヒスブルク（いまのドイツ）"],
    ["受賞", "1988年 ノーベル化学賞（ダイゼンホーファー、フーバーと3分の1ずつ）"],
    ["受賞のときの所属", "マックス・プランク生物物理学研究所（ドイツのフランクフルト）"],
    ["学び", "1969年からテュービンゲン大学で生化学（1974年 学位）、1977年 ヴュルツブルク大学で博士"],
    ["しごと", "マルティンスリートのマックス・プランク生化学研究所などをへて、1987年からマックス・プランク生物物理学研究所の部長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "光合成は、日光のエネルギーを、生き物が使える化学のエネルギーにかえるしくみで、ほとんどすべての食べもののもとになっている。その中心ではたらくのは、細胞の膜にうまったたんぱく質だが、膜のたんぱく質は結晶にするのがむずかしく、形がわからなかった。",
      fig: "rc-photosyn",
    },
    {
      title: "どう考えたか",
      body: "1982年、ミヒェルは、紫色の細菌の反応中心のたんぱく質を、きれいな結晶にすることに成功した。そのあと、ダイゼンホーファー、フーバーとともに、X線で形を調べた。",
      fig: "rc-crystal",
    },
    {
      title: "どう確かめられたか",
      body: "こうして、光合成の反応中心のたんぱく質の、原子1つ1つの位置まで明らかになった。ノーベル財団の発表は、この成果が、イオンを運ぶポンプや神経の信号など、ほかの膜のたんぱく質を知る手がかりになると書いている。",
      fig: "rc-structure",
    },
  ],
  stories: [
    {
      title: "外で遊ぶ子ども",
      body: "子どものころ、近所の子どもたちと外で遊び、野原を探検した。",
    },
    {
      title: "週に2〜4冊",
      body: "11歳で町の図書館の会員になり、1週間に2〜4冊の本を読んだ。",
    },
    {
      title: "膜のたんぱく質の結晶",
      body: "1977年のあと、膜のたんぱく質も結晶にできると考えるようになり、1979年4月に、初めて本当の立体の結晶をつくった。",
    },
  ],
  impact: {
    lead: "光合成の反応中心の形がわかり、膜のたんぱく質の研究が大きく進みました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "反応中心の結晶",
        value: "1982年",
        note: "紫色の細菌の、光合成の反応中心のたんぱく質を結晶にした。",
        source: {
          label: "NobelPrize.org「Hartmut Michel – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1988/michel/facts/",
        },
      },
      {
        label: "膜のたんぱく質の結晶づくり",
        value: "ほかのたんぱく質へ",
        note: "ノーベル財団の発表は、この結晶づくりの方法が、ほかの膜のたんぱく質の研究への道をひらいたと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1988年10月19日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1988/press-release/",
        },
      },
    ],
    moneyNote:
      "生化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ヨハン・ダイゼンホーファー（同じ年に受賞・共同研究）", href: "/learn/nobel/deisenhofer" },
    { label: "ロベルト・フーバー（同じ年に受賞・共同研究）", href: "/learn/nobel/huber" },
    { label: "メルヴィン・カルヴィン（光合成のしくみ）", href: "/learn/nobel/calvin" },
    { label: "中学理科（植物のつくりとはたらき）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1988年10月19日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1988/press-release/",
    },
    {
      label: "NobelPrize.org「Hartmut Michel – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1988/michel/facts/",
    },
    {
      label: "NobelPrize.org「Hartmut Michel – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1988/michel/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
