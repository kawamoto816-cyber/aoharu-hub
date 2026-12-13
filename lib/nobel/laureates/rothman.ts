import type { NobelLaureate } from "../types";

// ジェームズ・ロスマン（2013年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（ジェームズ・ロスマンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const ROTHMAN: NobelLaureate = {
  id: "rothman",
  group: "world",
  name: "ジェームズ・ロスマン",
  reading: "じぇーむず・ろすまん",
  nameEn: "James E. Rothman",
  year: 2013,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries of machinery regulating vesicle traffic, a major transport system in our cells",
  motivationJa:
    "細胞の中の大切な運送システムである、小胞の運送を調節するしくみの発見に対して（ランディ・シェクマン、トーマス・スードフと3人で受賞）",
  living: true,
  hitokoto:
    "小胞が目的の膜にぴったり合わさるしくみを明らかにしたアメリカの科学者。子どものころは模型ロケットを打ち上げた。",
  data: [
    ["生まれ", "1950年11月3日、アメリカのマサチューセッツ州ヘイバーヒル"],
    ["受賞", "2013年 ノーベル生理学・医学賞（シェクマン、スードフと3分の1ずつ）"],
    ["受賞のときの所属", "イェール大学（アメリカ）"],
    ["学び", "1971年 イェール大学（物理学）、1976年 ハーバード大学で博士"],
    ["しごと", "マサチューセッツ工科大学、1978〜88年 スタンフォード大学、プリンストン大学、スローン・ケタリング記念がんセンター、コロンビア大学、2008年からイェール大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "細胞の中では、ホルモンや神経の合図を伝える物質などが、小さなふくろ（小胞）に入れられて運ばれる。小胞がどうやって正しい場所に正しいときにとどくのかは、なぞだった。",
      fig: "ves-question",
    },
    {
      title: "どう考えたか",
      body: "1970年代、シェクマンは、運ぶしくみがこわれた酵母を調べ、小胞の運送にかかわる遺伝子を見つけた。1980〜90年代、ロスマンは、小胞が目的の膜とぴったり合わさるしくみを明らかにした。1990年代、スードフは、神経の細胞で小胞が合図をすぐ出せるように待機するしくみを示した。",
      fig: "ves-machine",
    },
    {
      title: "どう確かめられたか",
      body: "こうして、細胞の中の大切な運送のしくみが明らかになった。ノーベル財団は、この発見が、細胞の中の運送システムを理解するための大きな発見だと紹介している。",
      fig: "ves-nerve",
    },
  ],
  stories: [
    {
      title: "模型ロケット",
      body: "子どものころ、電子工作をしたり、模型ロケットを打ち上げたりした。",
    },
    {
      title: "三角法を自分で",
      body: "12歳ごろ、ロケットがどこまで上がったかをはかるために、三角法を自分で学んだ。2年後には微分積分も学んだ。",
    },
  ],
  impact: {
    lead: "小胞の運送のしくみの発見は、細胞のはたらきの理解を深めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "小胞と膜の合体",
        value: "1980〜90年代",
        note: "小胞が目的の膜と合わさるしくみを明らかにした。",
        source: {
          label: "NobelPrize.org「James E. Rothman – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/2013/rothman/facts/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ランディ・シェクマン（同じ年に受賞）", href: "/learn/nobel/schekman" },
    { label: "トーマス・スードフ（同じ年に受賞）", href: "/learn/nobel/sudhof" },
    { label: "ジョージ・パラーデ（細胞の中の運送）", href: "/learn/nobel/palade" },
    { label: "中学理科（生物のからだと細胞）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「James E. Rothman – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2013/rothman/facts/",
    },
    {
      label: "NobelPrize.org「James E. Rothman – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2013/rothman/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
