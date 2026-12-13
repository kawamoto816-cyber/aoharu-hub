import type { NobelLaureate } from "../types";

// ロベルト・フーバー（1988年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1988年 化学賞の press release、フーバーの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// 構造を決めた年は facts（1983年）と press release（1982〜85年）でちがうので、press release のはばのある書き方にした。

export const HUBER: NobelLaureate = {
  id: "huber",
  group: "world",
  name: "ロベルト・フーバー",
  reading: "ろべると・ふーばー",
  nameEn: "Robert Huber",
  year: 1988,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the determination of the three-dimensional structure of a photosynthetic reaction centre",
  motivationJa:
    "光合成の反応中心のたんぱく質の、立体のつくりを明らかにしたことに対して（ハルトムート・ミヒェル、ヨハン・ダイゼンホーファーと3人で受賞）",
  living: true,
  hitokoto:
    "結晶とX線でたんぱく質の形を調べる名人。光合成の反応中心の形を、ミヒェルやダイゼンホーファーとともに明らかにした。",
  data: [
    ["生まれ", "1937年2月20日、ドイツのミュンヘン"],
    ["受賞", "1988年 ノーベル化学賞（ミヒェル、ダイゼンホーファーと3分の1ずつ）"],
    ["受賞のときの所属", "マックス・プランク生化学研究所（ドイツのマルティンスリート）"],
    ["学び", "1956年 ミュンヘンのカール・ギムナジウムで卒業資格、ミュンヘン工科大学で化学（1960年 学位）"],
    ["しごと", "1971年からマックス・プランク生化学研究所の所長のひとり、1976年からミュンヘン工科大学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "光合成は、日光のエネルギーを、生き物が使える化学のエネルギーにかえるしくみで、ほとんどすべての食べもののもとになっている。その中心ではたらくのは、細胞の膜にうまったたんぱく質だが、膜のたんぱく質は結晶にするのがむずかしく、形がわからなかった。",
      fig: "rc-photosyn",
    },
    {
      title: "どう考えたか",
      body: "1982年から85年にかけて、ミヒェル、ダイゼンホーファー、フーバーの3人は、紫色の細菌の反応中心の結晶にX線を当てて調べ、たんぱく質の中の原子の位置を1つずつ決めていった。",
      fig: "rc-xray",
    },
    {
      title: "どう確かめられたか",
      body: "こうして、光合成の反応中心のたんぱく質の、原子1つ1つの位置まで明らかになった。ノーベル財団の発表は、この成果が、イオンを運ぶポンプや神経の信号など、ほかの膜のたんぱく質を知る手がかりになると書いている。",
      fig: "rc-structure",
    },
  ],
  stories: [
    {
      title: "教科書で化学をひとり学ぶ",
      body: "ギムナジウムのころ、教科書で化学をひとりで学んだ。陸上競技やスキーも楽しんだ。",
    },
    {
      title: "結晶の力におどろく",
      body: "大学の研究で、昆虫のホルモンの結晶を調べ、かんたんな実験で重さや形の特徴がわかった。これで結晶の研究の力を知った。",
    },
    {
      title: "たんぱく質の研究",
      body: "1970年から、あるたんぱく質の研究を始め、それがたんぱく質の形の研究のお手本になった。",
    },
  ],
  impact: {
    lead: "光合成の反応中心の形がわかり、膜のたんぱく質の研究が大きく進みました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "反応中心の立体のつくり",
        value: "1982〜1985年",
        note: "ミヒェル、ダイゼンホーファーとともに、反応中心のたんぱく質の形を決めた。",
        source: {
          label: "NobelPrize.org「Press release（1988年10月19日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1988/press-release/",
        },
      },
      {
        label: "マックス・プランク生化学研究所",
        value: "1971年から",
        note: "研究所の所長のひとりとして、たんぱく質の形の研究をひきいた。",
        source: {
          label: "NobelPrize.org「Robert Huber – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1988/huber/biographical/",
        },
      },
    ],
    moneyNote:
      "生化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ハルトムート・ミヒェル（同じ年に受賞・共同研究）", href: "/learn/nobel/hmichel" },
    { label: "ヨハン・ダイゼンホーファー（同じ年に受賞・共同研究）", href: "/learn/nobel/deisenhofer" },
    { label: "メルヴィン・カルヴィン（光合成のしくみ）", href: "/learn/nobel/calvin" },
    { label: "中学理科（植物のつくりとはたらき）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1988年10月19日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1988/press-release/",
    },
    {
      label: "NobelPrize.org「Robert Huber – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1988/huber/facts/",
    },
    {
      label: "NobelPrize.org「Robert Huber – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1988/huber/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
