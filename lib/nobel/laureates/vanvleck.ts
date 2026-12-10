import type { NobelLaureate } from "../types";

// ジョン・ヴァン・ヴレック（1977年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1977年 物理学賞のヴァン・ヴレックの facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts のことばだけ。戦争、家族のことは書かない。

export const VANVLECK: NobelLaureate = {
  id: "vanvleck",
  group: "world",
  name: "ジョン・ヴァン・ヴレック",
  reading: "じょん・う゛ぁん・う゛れっく",
  nameEn: "John H. Van Vleck",
  year: 1977,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for their fundamental theoretical investigations of the electronic structure of magnetic and disordered systems",
  motivationJa:
    "磁石の性質をもつ物質や、原子の並びがばらばらな物質の中の、電子のふるまいを理論で深く研究したことに対して（フィリップ・アンダーソン、ネヴィル・モットと3人で受賞）",
  living: false,
  hitokoto:
    "結晶の中に入ったほかの原子が、まわりの電気の力をどう受けるのか、そして結晶の中にどう小さな磁石ができるのかを理論で示した人。",
  data: [
    ["生まれ", "1899年3月13日、アメリカのコネチカット州ミドルタウン"],
    [
      "亡くなった日",
      "1980年10月27日、アメリカのマサチューセッツ州ケンブリッジ",
    ],
    ["受賞", "1977年 ノーベル物理学賞（アンダーソン、モットと3分の1ずつ）"],
    ["受賞のときの所属", "ハーバード大学（アメリカ）"],
    ["学び", "1920年 ウィスコンシン大学 卒業、1922年 ハーバード大学で博士"],
    [
      "しごと",
      "1923〜28年 ミネソタ大学、1928〜34年 ウィスコンシン大学、1934〜69年 ハーバード大学",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "物質の電気や磁石の性質は、原子核のまわりの電子の動きで決まる。結晶の中にほかの原子を入れると、性質が変わることがある。それはなぜだろうか。",
      fig: "vanvleck-impurity",
    },
    {
      title: "どう考えたか",
      body: "1930年代、ヴァン・ヴレックは、結晶の中の電気の力（結晶場）が、入りこんだ原子にどうはたらくか、そしてその原子が電子を通してまわりの原子とどう結びつくかの理論をつくった。",
      fig: "vanvleck-field",
    },
    {
      title: "どう確かめられたか",
      body: "さらに、電子どうしのはたらき合いによって、結晶の中のところどころに小さな磁石（磁気モーメント）ができることを示した。",
      fig: "vanvleck-moment",
    },
  ],
  stories: [
    {
      title: "大学の町で育つ",
      body: "7歳のときに、父がウィスコンシン大学につとめることになり、マディソンで育った。",
    },
    {
      title: "大学の先生にはならない？",
      body: "子どものころは、大学の先生にはならないと心に決めていた。でも、のちにその決心をやめ、長く大学で教えた。",
    },
    {
      title: "ハーバードで学ぶ",
      body: "ハーバード大学では、ブリッジマンやケンブルに学んだ。博士論文はケンブルのもとで書いた。",
    },
  ],
  impact: {
    lead: "結晶の中の電子と磁石の性質の研究は、物質の磁石の性質の理解を深めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "結晶場の理論",
        value: "1930年代",
        note: "結晶の中の電気の力が、入りこんだ原子にどうはたらくかの理論をつくった。",
        source: {
          label: "NobelPrize.org「John H. Van Vleck – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1977/vleck/facts/",
        },
      },
      {
        label: "アメリカ物理学会の会長",
        value: "1952年",
        note: "アメリカ物理学会の会長をつとめた。",
        source: {
          label: "NobelPrize.org「John H. Van Vleck – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1977/vleck/biographical/",
        },
      },
    ],
    moneyNote:
      "物性物理の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "フィリップ・アンダーソン（同じ年に受賞）",
      href: "/learn/nobel/panderson",
    },
    { label: "ネヴィル・モット（同じ年に受賞）", href: "/learn/nobel/mott" },
    {
      label: "パーシー・ブリッジマン（ハーバードの先生）",
      href: "/learn/nobel/bridgman",
    },
    {
      label: "ヴェルナー・ハイゼンベルク（新しい力学）",
      href: "/learn/nobel/heisenberg",
    },
    { label: "高校理科（物理・磁気）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1977」",
      url: "https://www.nobelprize.org/prizes/physics/1977/summary/",
    },
    {
      label: "NobelPrize.org「John H. Van Vleck – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1977/vleck/facts/",
    },
    {
      label: "NobelPrize.org「John H. Van Vleck – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1977/vleck/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
