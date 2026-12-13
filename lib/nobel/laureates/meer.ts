import type { NobelLaureate } from "../types";

// シモン・ファンデルメール（1984年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1984年 物理学賞の press release、ファンデルメールの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const MEER: NobelLaureate = {
  id: "meer",
  group: "world",
  name: "シモン・ファンデルメール",
  reading: "しもん・ふぁんでるめーる",
  nameEn: "Simon van der Meer",
  year: 1984,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for their decisive contributions to the large project, which led to the discovery of the field particles W and Z, communicators of weak interaction",
  motivationJa:
    "弱い力をつたえる粒子 W と Z の発見につながった大きな計画に、決定的な貢献をしたことに対して（カルロ・ルビアと2分の1ずつ）",
  living: false,
  hitokoto:
    "反陽子をたくさん、ぎゅっと集めてためておく方法を考え、W と Z の発見をささえた技術者。",
  data: [
    ["生まれ", "1925年11月24日、オランダのハーグ"],
    ["亡くなった日", "2011年3月4日、スイスのジュネーブ"],
    ["受賞", "1984年 ノーベル物理学賞（ルビアと2分の1ずつ）"],
    ["受賞のときの所属", "CERN（欧州原子核研究機構、スイスのジュネーブ）"],
    ["学び", "ハーグのギムナジウム、1945年からデルフト工科大学で応用物理（1952年 技術者の学位）"],
    ["しごと", "1952〜56年 フィリップス研究所、1956年から CERN（1990年に退職）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "自然には4つの基本的な力がある。その1つ「弱い力」は、原子核がこわれて電子を出す現象（ベータ崩壊）や、太陽の中の反応にかかわる。理論では、弱い力をつたえる重い粒子 W と Z があるはずだと考えられていたが、見つかっていなかった。",
      fig: "wz-forces",
    },
    {
      title: "どう考えたか",
      body: "ぶつけるには、反陽子をたくさん集めて、こい束にする必要があった。ファンデルメールは、エネルギーの高い反陽子を、加速器のリングにたくさんためておく方法を考えた。この方法で、反陽子の流れは何十万倍にもふえた。",
      fig: "wz-cooling",
    },
    {
      title: "どう確かめられたか",
      body: "1983年、W と Z が見つかった。10億回ほどぶつけて、やっと10個ほどができるほどの、むずかしい実験だった。ノーベル財団の発表は、この発見で新しい研究の分野がひらけると書いている。",
      fig: "wz-found",
    },
  ],
  stories: [
    {
      title: "家じゅうに電子の工作",
      body: "ギムナジウムのころから電子工作をして、家にいろいろなしかけをとりつけた。物理の先生の実験の手伝いもした。",
    },
    {
      title: "小さなリングを設計",
      body: "1965年、ミューオンの性質を調べる実験のグループで、小さな加速器のリングを設計した。これで加速器づくりを学んだという。",
    },
    {
      title: "1968年のアイデア",
      body: "1960年代の終わり、粒子の束をととのえる方法（確率冷却）を考え、1968年にはじめの理論を書いた。1974年に最初の実験がおこなわれた。",
    },
  ],
  impact: {
    lead: "反陽子をためる方法は、W と Z の発見に欠かせないものでした。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "反陽子をためる装置",
        value: "1976年から",
        note: "反陽子をためる装置づくりを、共同でひきいた。",
        source: {
          label: "NobelPrize.org「Simon van der Meer – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1984/meer/biographical/",
        },
      },
      {
        label: "反陽子の流れ",
        value: "何十万倍",
        note: "ノーベル財団の発表は、この方法で反陽子の流れが何十万倍にもなったと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1984年10月17日）」",
          url: "https://www.nobelprize.org/prizes/physics/1984/press-release/",
        },
      },
    ],
    moneyNote:
      "素粒子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "カルロ・ルビア（同じ年に受賞）", href: "/learn/nobel/rubbia" },
    { label: "グラショー、サラム、ワインバーグ（W と Z を予言した理論）", href: "/learn/nobel/glashow" },
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1984年10月17日）」",
      url: "https://www.nobelprize.org/prizes/physics/1984/press-release/",
    },
    {
      label: "NobelPrize.org「Simon van der Meer – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1984/meer/facts/",
    },
    {
      label: "NobelPrize.org「Simon van der Meer – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1984/meer/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
