import type { NobelLaureate } from "../types";

// ダニエル・ツイ（1998年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1998年 物理学賞の press release、ダニエル・ツイの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const DCTSUI: NobelLaureate = {
  id: "dctsui",
  group: "world",
  name: "ダニエル・ツイ",
  reading: "だにえる・つい",
  nameEn: "Daniel C. Tsui",
  year: 1998,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for their discovery of a new form of quantum fluid with fractionally charged excitations",
  motivationJa:
    "分数の電荷をもつ、新しい種類の量子の液体を発見したことに対して（ロバート・ラフリン、ホルスト・シュテルマーと3人で受賞）",
  living: true,
  hitokoto:
    "中国で生まれ、香港、アメリカで学び、電子が分数の電荷をもつようにふるまうことを見つけた物理学者。実験の装置を自分の手でつくった。",
  data: [
    ["生まれ", "1939年2月28日、中国の河南省"],
    ["受賞", "1998年 ノーベル物理学賞（ラフリン、シュテルマーと3分の1ずつ）"],
    ["受賞のときの所属", "プリンストン大学（アメリカ）"],
    ["学び", "香港の学校、1958年からアメリカのオーガスタナ大学、1967年 シカゴ大学で物理学の博士"],
    ["しごと", "1968年からベル研究所、1982年からプリンストン大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "電子はふつう、1つ1つばらばらに動く。とても強い磁石の中で、とても低い温度にした薄い板の中の電子は、どうふるまうのだろうか。",
      fig: "fqhe-setup",
    },
    {
      title: "どう考えたか",
      body: "1982年、シュテルマーとツイは、このような条件で、電子の電荷の「何分の1」かという半端な電荷をもつようにふるまうものが現れることを見つけた（分数量子ホール効果）。",
      fig: "fqhe-fraction",
    },
    {
      title: "どう確かめられたか",
      body: "1年ほどあとに、ラフリンは、電子たちが力を合わせて新しい種類の「量子の液体」になるという理論で、これを説明した。ノーベル財団の発表は、この研究が物理学の多くの分野で大切な新しい考え方につながったと書いている。",
      fig: "fqhe-theory",
    },
  ],
  stories: [
    {
      title: "助けてくれた友だち",
      body: "香港の学校で、まだ広東語がわからなかったとき、友だちがすすんで助けてくれた。",
    },
    {
      title: "自分でつくる装置",
      body: "シカゴ大学では、はんだづけや工作をして、実験の装置を自分でつくらせてもらった。",
    },
  ],
  impact: {
    lead: "分数量子ホール効果の発見は、物理学の新しい考え方につながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "分数量子ホール効果",
        value: "1982年",
        note: "強い磁石と低い温度の中で、電子が分数の電荷をもつようにふるまうことが見つかった。",
        source: {
          label: "NobelPrize.org「Press release（1998年10月13日）」",
          url: "https://www.nobelprize.org/prizes/physics/1998/press-release/",
        },
      },
      {
        label: "1981年10月6日の夜",
        value: "1981年",
        note: "この夜の測定が、発見の大切な手がかりになった。",
        source: {
          label: "NobelPrize.org「Daniel C. Tsui – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1998/tsui/biographical/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ロバート・ラフリン（同じ年に受賞）", href: "/learn/nobel/rblaughlin" },
    { label: "ホルスト・シュテルマー（同じ年に受賞）", href: "/learn/nobel/stormer" },
    { label: "クラウス・フォン・クリッツィング（量子ホール効果）", href: "/learn/nobel/klitzing" },
    { label: "高校理科（物理・電気と磁気）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1998年10月13日）」",
      url: "https://www.nobelprize.org/prizes/physics/1998/press-release/",
    },
    {
      label: "NobelPrize.org「Daniel C. Tsui – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1998/tsui/facts/",
    },
    {
      label: "NobelPrize.org「Daniel C. Tsui – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1998/tsui/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
