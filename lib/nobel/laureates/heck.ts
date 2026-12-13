import type { NobelLaureate } from "../types";

// リチャード・ヘック（2010年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2010年 化学賞の illustrated information、リチャード・ヘックの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const HECK: NobelLaureate = {
  id: "heck",
  group: "world",
  name: "リチャード・ヘック",
  reading: "りちゃーど・へっく",
  nameEn: "Richard F. Heck",
  year: 2010,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for palladium-catalyzed cross couplings in organic synthesis",
  motivationJa:
    "有機合成でのパラジウムを触媒にしたクロスカップリングに対して（根岸英一、鈴木章と3人で受賞）",
  living: false,
  hitokoto:
    "パラジウムを使って炭素どうしをつなぐ反応の研究を、最初にはじめたアメリカの化学者。10代のころからランを育てていた。",
  data: [
    ["生まれ", "1931年8月15日、アメリカのマサチューセッツ州スプリングフィールド"],
    ["亡くなった日", "2015年10月9日、フィリピンのマニラ"],
    ["受賞", "2010年 ノーベル化学賞（根岸英一、鈴木章と3分の1ずつ）"],
    ["受賞のときの所属", "デラウェア大学（アメリカ）"],
    ["学び", "1952年 カリフォルニア大学ロサンゼルス校、1954年 同大学で博士"],
    ["しごと", "スイス連邦工科大学チューリッヒ校、1956年から化学会社、1971年からデラウェア大学、1989年に退職"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "薬やプラスチックなど、私たちのまわりの多くのものは、炭素原子がつながった骨組みをもっている。新しい分子をつくるには、炭素と炭素をねらったとおりにつなぎたい。ところが、炭素はもともと安定した元素で、炭素原子どうしはなかなか反応しない。",
      fig: "coupling-meet",
    },
    {
      title: "どう考えたか",
      body: "かぎは、パラジウムという金属だった。2つの炭素原子をパラジウム原子の上で出会わせると、たがいに近づいて反応が始まる。パラジウムは反応を速めるが、できあがったものの一部にはならない。ヘックが1960年代の末にパラジウムの研究を始め、1977年に根岸英一が亜鉛を使う方法を開発した。そして1979年、鈴木はホウ素を使いはじめた。ノーベル財団は、ホウ素を「いちばんおだやか」で、亜鉛よりも毒性が低いと説明している。",
      fig: "coupling-three",
    },
    {
      title: "どう確かめられたか",
      body: "この反応は、世界中の研究室と工場で使われるようになった。ノーベル財団によると、パラジウムを使ったクロスカップリングは、製薬会社で行われる反応のおよそ4分の1で使われている。鈴木の反応は、作物をカビから守る薬を、何千トンという量でつくるのにも使われている。",
      fig: "coupling-use",
    },
  ],
  stories: [
    {
      title: "ランを育てる",
      body: "10代のはじめにランを育てはじめたことが、化学に興味をもつきっかけになった。いまもランを育てている。",
    },
    {
      title: "「どうなるか見てみよう」",
      body: "パラジウムを使った最初の実験は、「どうなるか見てみよう」と試したもので、いきなりうまくいった。",
    },
  ],
  impact: {
    lead: "パラジウムを使ったクロスカップリングは、くすりや材料づくりの大切な道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "パラジウムの研究",
        value: "1960年代の末",
        note: "パラジウムを使って炭素どうしをつなぐ研究をはじめた。",
        source: {
          label: "NobelPrize.org「Richard F. Heck – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/2010/heck/facts/",
        },
      },
      {
        label: "触媒の反応",
        value: "1972年",
        note: "パラジウムを触媒にした反応を発表した。",
        source: {
          label: "NobelPrize.org「Richard F. Heck – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/2010/heck/biographical/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "根岸英一（同じ年に受賞）", href: "/learn/nobel/negishi" },
    { label: "鈴木章（同じ年に受賞）", href: "/learn/nobel/suzuki" },
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「2010年化学賞 Illustrated information」",
      url: "https://nobelprize.org/prizes/chemistry/2010/illustrated-information",
    },
    {
      label: "NobelPrize.org「Richard F. Heck – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2010/heck/facts/",
    },
    {
      label: "NobelPrize.org「Richard F. Heck – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2010/heck/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
