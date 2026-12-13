import type { NobelLaureate } from "../types";

// ホルスト・シュテルマー（1998年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1998年 物理学賞の press release、ホルスト・シュテルマーの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const STORMER: NobelLaureate = {
  id: "stormer",
  group: "world",
  name: "ホルスト・シュテルマー",
  reading: "ほるすと・しゅてるまー",
  nameEn: "Horst L. Störmer",
  year: 1998,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for their discovery of a new form of quantum fluid with fractionally charged excitations",
  motivationJa:
    "分数の電荷をもつ、新しい種類の量子の液体を発見したことに対して（ロバート・ラフリン、ダニエル・ツイと3人で受賞）",
  living: true,
  hitokoto:
    "強い磁石ととても低い温度の中で、電子が分数の電荷をもつようにふるまうことを見つけた物理学者。6歳ごろには物理学者になりたいと言っていた。",
  data: [
    ["生まれ", "1949年4月6日、ドイツのフランクフルト"],
    ["受賞", "1998年 ノーベル物理学賞（ラフリン、ツイと3分の1ずつ）"],
    ["受賞のときの所属", "コロンビア大学（アメリカのニューヨーク）"],
    ["学び", "フランクフルト大学（物理学と数学）、1977年 シュツットガルト大学で物理学の博士"],
    ["しごと", "1977年からベル研究所（1991年 物理研究所の所長）、1998年からコロンビア大学"],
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
      title: "紙の模型",
      body: "子どものころ、厚紙を切りぬいて船や飛行機の模型をつくった。",
    },
    {
      title: "手づくりの電話",
      body: "家の小屋どうしで合図を送るために、電話や光の箱を自分で考えてつくった。",
    },
    {
      title: "6歳の夢",
      body: "6歳ごろ、テレビの修理に来た人に「物理学者になりたい」と話した。",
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
        label: "ベル研究所",
        value: "1977年から",
        note: "ベル研究所で、電子のふしぎなふるまいを調べた。",
        source: {
          label: "NobelPrize.org「Horst L. Störmer – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1998/stormer/biographical/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ロバート・ラフリン（同じ年に受賞）", href: "/learn/nobel/rblaughlin" },
    { label: "ダニエル・ツイ（同じ年に受賞）", href: "/learn/nobel/dctsui" },
    { label: "クラウス・フォン・クリッツィング（量子ホール効果）", href: "/learn/nobel/klitzing" },
    { label: "高校理科（物理・電気と磁気）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1998年10月13日）」",
      url: "https://www.nobelprize.org/prizes/physics/1998/press-release/",
    },
    {
      label: "NobelPrize.org「Horst L. Störmer – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1998/stormer/facts/",
    },
    {
      label: "NobelPrize.org「Horst L. Störmer – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1998/stormer/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
