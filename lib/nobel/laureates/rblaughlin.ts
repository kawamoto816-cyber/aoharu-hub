import type { NobelLaureate } from "../types";

// ロバート・ラフリン（1998年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1998年 物理学賞の press release、ロバート・ラフリンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const RBLAUGHLIN: NobelLaureate = {
  id: "rblaughlin",
  group: "world",
  name: "ロバート・ラフリン",
  reading: "ろばーと・らふりん",
  nameEn: "Robert B. Laughlin",
  year: 1998,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for their discovery of a new form of quantum fluid with fractionally charged excitations",
  motivationJa:
    "分数の電荷をもつ、新しい種類の量子の液体を発見したことに対して（ホルスト・シュテルマー、ダニエル・ツイと3人で受賞）",
  living: true,
  hitokoto:
    "電子たちが力を合わせて「量子の液体」になるという理論で、ふしぎな分数の電荷を説明した物理学者。子どものころはこわれた電気製品を分解していた。",
  data: [
    ["生まれ", "1950年11月1日、アメリカのカリフォルニア州バイセリア"],
    ["受賞", "1998年 ノーベル物理学賞（シュテルマー、ツイと3分の1ずつ）"],
    ["受賞のときの所属", "スタンフォード大学（アメリカ）"],
    ["学び", "1979年 マサチューセッツ工科大学で物理学の博士"],
    ["しごと", "ベル研究所、1989年からスタンフォード大学の物理学の教授"],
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
      title: "分解してしらべる",
      body: "子どものころ、こわれた電気製品を分解して、しくみを調べた。",
    },
    {
      title: "テレビを組み立てる",
      body: "カラーテレビの組み立てキットをはんだづけして、ちゃんと映るようにした。",
    },
    {
      title: "自分で学んだ微分積分",
      body: "電子の動きを式であらわしたくて、学生のころに微分積分を自分で学んだ。",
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
        label: "量子の液体の理論",
        value: "1983年",
        note: "電子が力を合わせて新しい量子の液体になるという理論で説明した。",
        source: {
          label: "NobelPrize.org「Robert B. Laughlin – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1998/laughlin/facts/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ホルスト・シュテルマー（同じ年に受賞）", href: "/learn/nobel/stormer" },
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
      label: "NobelPrize.org「Robert B. Laughlin – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1998/laughlin/facts/",
    },
    {
      label: "NobelPrize.org「Robert B. Laughlin – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1998/laughlin/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
