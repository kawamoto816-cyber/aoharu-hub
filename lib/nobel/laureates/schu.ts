import type { NobelLaureate } from "../types";

// スティーブン・チュー（1997年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1997年 物理学賞の press release、スティーブン・チューの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const SCHU: NobelLaureate = {
  id: "schu",
  group: "world",
  name: "スティーブン・チュー",
  reading: "すてぃーぶん・ちゅー",
  nameEn: "Steven Chu",
  year: 1997,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for development of methods to cool and trap atoms with laser light",
  motivationJa:
    "レーザーの光で原子を冷やしてとじこめる方法を開発したことに対して（クロード・コーエン＝タヌージ、ウィリアム・フィリップスと3人で受賞）",
  living: true,
  hitokoto:
    "6方向からのレーザーの光で原子の動きをおそくする「光のねばねば」をつくった物理学者。子どものころは模型づくりが大すき。",
  data: [
    ["生まれ", "1948年2月28日、アメリカのミズーリ州セントルイス"],
    ["受賞", "1997年 ノーベル物理学賞（コーエン＝タヌージ、フィリップスと3分の1ずつ）"],
    ["受賞のときの所属", "スタンフォード大学（アメリカ）"],
    ["学び", "ロチェスター大学（物理学）、1976年 カリフォルニア大学バークレー校で物理学の博士"],
    ["しごと", "1978〜87年 ベル研究所、1987年からスタンフォード大学、2004〜08年 ローレンス・バークレー国立研究所の所長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ふつうの温度の空気の中では、原子は時速約4000キロメートルというとても速さで動きまわっている。原子をくわしく調べるには、動きをおそくする、つまりとても冷やす必要があった。",
      fig: "cool-fast",
    },
    {
      title: "どう考えたか",
      body: "1985年ごろ、チューは、6方向からレーザーの光を当てて、原子の動きをおそくする方法（光のねばねば）をつくった。1987年には、レーザーと磁石を使って原子をとじこめるわなもつくられた。",
      fig: "cool-laser",
    },
    {
      title: "どう確かめられたか",
      body: "こうして原子は、絶対零度より100万分の1度ほどまで冷やされた。ノーベル財団の発表は、宇宙の航行などに使うさらに正確な原子時計や、重力をとても正確にはかる装置などに役立つと書いている。",
      fig: "cool-use",
    },
  ],
  stories: [
    {
      title: "模型の飛行機",
      body: "子どものころ、模型の飛行機をつくったり、組み立てのおもちゃで遊んだりした。",
    },
    {
      title: "自分でおぼえたテニス",
      body: "テニスや棒高とびを、自分で練習しておぼえた。",
    },
    {
      title: "土を調べる仕事",
      body: "夏に、庭の土を調べる小さな仕事をした。",
    },
  ],
  impact: {
    lead: "レーザーで原子を冷やす方法は、原子をくわしく調べる新しい道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "レーザー冷却",
        value: "1980年代",
        note: "レーザーの光で原子を冷やし、とじこめる方法を開発した。",
        source: {
          label: "NobelPrize.org「Steven Chu – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1997/chu/facts/",
        },
      },
      {
        label: "光のねばねば",
        value: "1985年ごろ",
        note: "6方向からのレーザーで原子をおそくする方法をつくった。",
        source: {
          label: "NobelPrize.org「Press release（1997年10月15日）」",
          url: "https://www.nobelprize.org/prizes/physics/1997/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "クロード・コーエン＝タヌージ（同じ年に受賞）", href: "/learn/nobel/cohentannoudji" },
    { label: "ウィリアム・フィリップス（同じ年に受賞）", href: "/learn/nobel/wdphillips" },
    { label: "高校理科（物理・原子と光）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1997年10月15日）」",
      url: "https://www.nobelprize.org/prizes/physics/1997/press-release/",
    },
    {
      label: "NobelPrize.org「Steven Chu – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1997/chu/facts/",
    },
    {
      label: "NobelPrize.org「Steven Chu – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1997/chu/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
