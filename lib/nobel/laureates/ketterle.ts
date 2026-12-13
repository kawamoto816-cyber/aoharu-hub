import type { NobelLaureate } from "../types";

// ヴォルフガング・ケターレ（2001年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2001年 物理学賞の press release、ヴォルフガング・ケターレの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const KETTERLE: NobelLaureate = {
  id: "ketterle",
  group: "world",
  name: "ヴォルフガング・ケターレ",
  reading: "う゛ぉるふがんぐ・けたーれ",
  nameEn: "Wolfgang Ketterle",
  year: 2001,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for the achievement of Bose-Einstein condensation in dilute gases of alkali atoms, and for early fundamental studies of the properties of the condensates",
  motivationJa:
    "アルカリ原子のうすい気体でボース＝アインシュタイン凝縮を実現し、その性質を早くから調べたことに対して（エリック・コーネル、カール・ワイマンと3人で受賞）",
  living: true,
  hitokoto:
    "ナトリウムの原子でボース＝アインシュタイン凝縮をつくり、原子が波のようにそろってふるまうことを示したドイツ生まれの物理学者。",
  data: [
    ["生まれ", "1957年10月21日、ドイツのハイデルベルク"],
    ["受賞", "2001年 ノーベル物理学賞（コーネル、ワイマンと3分の1ずつ）"],
    ["受賞のときの所属", "マサチューセッツ工科大学（アメリカ）"],
    ["学び", "1976年 ハイデルベルク大学、ミュンヘン工科大学、1986年 ミュンヘン大学とマックス・プランク量子光学研究所で博士"],
    ["しごと", "ハイデルベルクで燃焼の研究、1990年からマサチューセッツ工科大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1924年、ボースの考えをもとに、アインシュタインは、原子をとても低い温度まで冷やすと、新しい物質の状態ができると予想した。でも、それを実際につくることは、70年以上できなかった。",
      fig: "bec-cold",
    },
    {
      title: "どう考えたか",
      body: "1995年、コーネルとワイマンはルビジウムの原子で、ケターレはナトリウムの原子で、この状態（ボース＝アインシュタイン凝縮）をつくった。原子たちはいちばん低いエネルギーの状態に集まり、レーザーの光のように、みんなで足なみをそろえてふるまった。",
      fig: "bec-together",
    },
    {
      title: "どう確かめられたか",
      body: "ケターレは、2つの凝縮を重ねて、波のような「干渉のしま模様」ができることを示し、原子がそろってふるまっていることを確かめた。ノーベル財団の発表は、精密な測定やナノテクノロジーなどへの応用が期待されると書いている。",
      fig: "bec-wave",
    },
  ],
  stories: [
    {
      title: "動くレゴ",
      body: "子どものころ、レゴで動くものをつくった。",
    },
    {
      title: "光る電子の帽子",
      body: "博士になったお祝いの帽子には、電子に点めつする光をつけた分子の模型がのっていた。",
    },
    {
      title: "山歩き",
      body: "イタリアのアルプスでの夏の学校で山歩きを知り、いまも大すきだ。",
    },
  ],
  impact: {
    lead: "ボース＝アインシュタイン凝縮の実現は、原子の新しい研究の道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ボース＝アインシュタイン凝縮",
        value: "1995年",
        note: "原子をとても冷やして、予想されていた新しい物質の状態をつくった。",
        source: {
          label: "NobelPrize.org「Press release（2001年10月9日）」",
          url: "https://www.nobelprize.org/prizes/physics/2001/press-release/",
        },
      },
      {
        label: "干渉のしま模様",
        value: "1990年代",
        note: "2つの凝縮を重ねて、原子が波のようにそろってふるまうことを示した。",
        source: {
          label: "NobelPrize.org「Press release（2001年10月9日）」",
          url: "https://www.nobelprize.org/prizes/physics/2001/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "エリック・コーネル（同じ年に受賞）", href: "/learn/nobel/cornell" },
    { label: "カール・ワイマン（同じ年に受賞）", href: "/learn/nobel/wieman" },
    { label: "アルベルト・アインシュタイン（1924年の予想）", href: "/learn/nobel/einstein" },
    { label: "スティーブン・チュー（レーザーで原子を冷やす）", href: "/learn/nobel/schu" },
    { label: "高校理科（物理・原子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2001年10月9日）」",
      url: "https://www.nobelprize.org/prizes/physics/2001/press-release/",
    },
    {
      label: "NobelPrize.org「Wolfgang Ketterle – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2001/ketterle/facts/",
    },
    {
      label: "NobelPrize.org「Wolfgang Ketterle – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2001/ketterle/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
