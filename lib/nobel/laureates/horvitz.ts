import type { NobelLaureate } from "../types";

// ロバート・ホロビッツ（2002年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2002年 生理学・医学賞の press release、ロバート・ホロビッツの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const HORVITZ: NobelLaureate = {
  id: "horvitz",
  group: "world",
  name: "ロバート・ホロビッツ",
  reading: "ろばーと・ほろびっつ",
  nameEn: "H. Robert Horvitz",
  year: 2002,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning genetic regulation of organ development and programmed cell death",
  motivationJa:
    "器官ができるしくみと、プログラム細胞死の遺伝子による調節を発見したことに対して（シドニー・ブレナー、ジョン・サルストンと3人で受賞）",
  living: true,
  hitokoto:
    "線虫で、細胞が決められたしくみで死ぬことを決める「死の遺伝子」を初めて見つけた科学者。子どものころは自転車で町を探検した。",
  data: [
    ["生まれ", "1947年5月8日、アメリカのイリノイ州シカゴ"],
    ["受賞", "2002年 ノーベル生理学・医学賞（ブレナー、サルストンと3分の1ずつ）"],
    ["受賞のときの所属", "マサチューセッツ工科大学（アメリカ）"],
    ["学び", "マサチューセッツ工科大学（数学と経済学）、ハーバード大学の大学院"],
    ["しごと", "ケンブリッジのMRC分子生物学研究所でブレナーと研究、その後マサチューセッツ工科大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "わたしたちの体では、1日に1兆個をこえる細胞がつくられ、同じくらいの数の細胞が、決められたしくみで死んでいく（プログラム細胞死）。でも、それを決める遺伝子はわかっていなかった。",
      fig: "worm-cells",
    },
    {
      title: "どう考えたか",
      body: "ブレナーは、体がすきとおった長さ約1ミリの線虫（C. エレガンス）を研究に使うことを考え、1974年に遺伝子の変異をつくる方法を示した。1976年、サルストンは、線虫の細胞が分かれていく道すじをすべてたどった。線虫では1090個の細胞がつくられ、ちょうど131個がプログラム細胞死でとりのぞかれる。",
      fig: "worm-lineage",
    },
    {
      title: "どう確かめられたか",
      body: "1986年、ホロビッツは、細胞死を決める最初の「死の遺伝子」を見つけた。人にも同じような遺伝子がある。ノーベル財団の発表は、この発見が多くの病気のしくみに新しい光を当て、がんの治療などの研究にもつながると書いている。",
      fig: "death-genes",
    },
  ],
  stories: [
    {
      title: "自転車で探検",
      body: "自転車に乗って、シカゴの知らない地域を探検した。",
    },
    {
      title: "昆虫のコレクション",
      body: "学校の理科の研究で大きな昆虫のコレクションをつくり、学校がそれを展示した。",
    },
  ],
  impact: {
    lead: "線虫を使った研究は、体ができるしくみと細胞死の理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "死の遺伝子",
        value: "1986年",
        note: "細胞死を決める最初の遺伝子を見つけた。",
        source: {
          label: "NobelPrize.org「Press release（2002年10月7日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2002/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "シドニー・ブレナー（同じ年に受賞）", href: "/learn/nobel/brenner" },
    { label: "ジョン・サルストン（同じ年に受賞）", href: "/learn/nobel/sulston" },
    { label: "中学理科（細胞分裂と生物の成長）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2002年10月7日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2002/press-release/",
    },
    {
      label: "NobelPrize.org「H. Robert Horvitz – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2002/horvitz/facts/",
    },
    {
      label: "NobelPrize.org「H. Robert Horvitz – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2002/horvitz/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
