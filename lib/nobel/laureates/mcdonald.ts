import type { NobelLaureate } from "../types";

// アーサー・マクドナルド（2015年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（アーサー・マクドナルドの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const MCDONALD: NobelLaureate = {
  id: "mcdonald",
  group: "world",
  name: "アーサー・マクドナルド",
  reading: "あーさー・まくどなるど",
  nameEn: "Arthur B. McDonald",
  year: 2015,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for the discovery of neutrino oscillations, which shows that neutrinos have mass",
  motivationJa:
    "ニュートリノに質量があることを示す、ニュートリノ振動の発見に対して（梶田隆章と2分の1ずつ）",
  living: true,
  hitokoto:
    "カナダの地下の検出器で、太陽のニュートリノが型を変えることを示した物理学者。梶田隆章と同じ年に受賞した。",
  data: [
    ["生まれ", "1943年8月29日、カナダのノバスコシア州シドニー"],
    ["受賞", "2015年 ノーベル物理学賞（梶田隆章と2分の1ずつ）"],
    ["受賞のときの所属", "クイーンズ大学（カナダのキングストン）"],
    ["学び", "1964年 ダルハウジー大学、1965年 同大学で修士、1969年 カリフォルニア工科大学で博士"],
    ["しごと", "1969〜82年 チョークリバー研究所、1982〜89年 プリンストン大学の教授、1989〜2013年 クイーンズ大学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ニュートリノは、太陽などで生まれる、とても小さな粒子で、電子型・ミュー型・タウ型の3種類がある。太陽から来るニュートリノは、予想より少なくしか見つからず、なぞになっていた。",
      fig: "kajita-three",
    },
    {
      title: "どう考えたか",
      body: "マクドナルドのチームは、カナダの地下深くの検出器で、太陽から来るニュートリノを調べた。2000年ごろの測定で、太陽で生まれた電子型のニュートリノが、とちゅうで別の型に変わっていることを示した。",
      fig: "mcd-sun",
    },
    {
      title: "どう確かめられたか",
      body: "ニュートリノが型を変える（振動する）ことは、ニュートリノに重さ（質量）があることを示している。日本の梶田隆章も、大気で生まれたニュートリノで同じことを示し、2人は2015年のノーベル物理学賞を分けあった。",
      fig: "kajita-mass",
    },
  ],
  stories: [
    {
      title: "のぼり坂の新聞配達",
      body: "10代のころ、新聞配達をした。道はほとんどのぼり坂で、冬はとくにたいへんだった。",
    },
    {
      title: "重力をはかる",
      body: "学生の夏休みに、道路で重力をはかる仕事をした。見つけた変わった数値は、のちに石こうの鉱山の発見につながった。",
    },
    {
      title: "星をめざして",
      body: "大学院の先生の合言葉は「努力と楽しさで星へ」だった。",
    },
  ],
  impact: {
    lead: "ニュートリノ振動の発見は、素粒子の理解を大きく変えました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "太陽ニュートリノの測定",
        value: "2000年ごろ",
        note: "太陽のニュートリノが別の型に変わっていることを示した。",
        source: {
          label: "NobelPrize.org「Arthur B. McDonald – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/2015/mcdonald/facts/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "梶田隆章（同じ年に受賞）", href: "/learn/nobel/kajita" },
    { label: "レイモンド・デイビス（太陽ニュートリノ）", href: "/learn/nobel/rdavis" },
    { label: "小柴昌俊（ニュートリノ天文学）", href: "/learn/nobel/koshiba" },
    { label: "高校理科（物理・原子と原子核）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Arthur B. McDonald – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2015/mcdonald/facts/",
    },
    {
      label: "NobelPrize.org「Arthur B. McDonald – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2015/mcdonald/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
