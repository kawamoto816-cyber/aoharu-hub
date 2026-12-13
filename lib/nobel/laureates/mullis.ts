import type { NobelLaureate } from "../types";

// キャリー・マリス（1993年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1993年 化学賞の press release、キャリー・マリスの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に受賞のときの所属がないので、press release の地名（ラホヤ）を書いた。

export const MULLIS: NobelLaureate = {
  id: "mullis",
  group: "world",
  name: "キャリー・マリス",
  reading: "きゃりー・まりす",
  nameEn: "Kary B. Mullis",
  year: 1993,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for his invention of the polymerase chain reaction (PCR) method",
  motivationJa:
    "ポリメラーゼ連鎖反応（PCR）法を発明したことに対して（マイケル・スミスと2分の1ずつ）",
  living: false,
  hitokoto:
    "ほんの少しの DNA を、短い時間で何百万倍にもふやす方法（PCR）を思いついた化学者。夜の山道を車で走っているときにひらめいた。",
  data: [
    ["生まれ", "1944年12月28日、アメリカのノースカロライナ州レノア"],
    ["亡くなった日", "2019年8月7日、アメリカのカリフォルニア州ニューポートビーチ"],
    ["受賞", "1993年 ノーベル化学賞（スミスと2分の1ずつ）"],
    ["受賞のときの所属", "アメリカのカリフォルニア州ラホヤ"],
    ["学び", "ジョージア工科大学（化学）、1966年からカリフォルニア大学バークレー校で生化学（博士）"],
    ["しごと", "シータス社で DNA の部品をつくる仕事、のちに相談役や文章を書く仕事"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "生き物の設計図は DNA にしまわれている。でも、DNA を調べるには、たくさんの DNA が必要だった。ほんの少しの DNA を、たくさんにふやせないだろうか。",
      fig: "pcr-need",
    },
    {
      title: "どう考えたか",
      body: "1985年に発表された PCR では、まず熱で DNA の2本のくさりを分ける。そこに部品がくっつき、酵素（DNA ポリメラーゼ）が新しいくさりをつくる。これをくり返すと、DNA はくり返すたびに倍になる。",
      fig: "pcr-cycle",
    },
    {
      title: "どう確かめられたか",
      body: "PCR を使うと、試験管の中で DNA を何百万倍にもふやせる。ノーベル財団の発表は、ウイルスの検査、遺伝の病気の研究、事件の現場の血1てきや髪の毛の DNA の分析、大昔の生き物の DNA の研究などに使われていると書いている。",
      fig: "pcr-use",
    },
  ],
  stories: [
    {
      title: "ジョージア工科大学で学ぶ",
      body: "数学、物理、化学など、役に立つことの多くを、ジョージア工科大学の4年間で学んだという。",
    },
    {
      title: "夜の山道のひらめき",
      body: "ある春の夜、カリフォルニアの山道を車で走っているときに、PCR のアイデアを思いついた。",
    },
    {
      title: "バークレーで博士",
      body: "1966年にカリフォルニアのバークレーにうつり、生化学の博士の研究をした。",
    },
  ],
  impact: {
    lead: "PCR は、DNA を調べるあらゆる研究や検査に欠かせない方法になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "PCR 法",
        value: "1985年",
        note: "少しの DNA を短い時間でたくさんにふやす方法を発表した。",
        source: {
          label: "NobelPrize.org「Kary B. Mullis – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1993/mullis/facts/",
        },
      },
      {
        label: "何百万倍",
        value: "試験管の中で",
        note: "ノーベル財団の発表は、PCR で DNA の一部を試験管の中で何百万倍にもふやせると書いている。",
        source: {
          label: "NobelPrize.org「Press release（1993年）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1993/press-release/",
        },
      },
    ],
    moneyNote:
      "生化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "マイケル・スミス（同じ年に受賞）", href: "/learn/nobel/msmith" },
    { label: "ワトソン、クリック、ウィルキンス（DNA の形）", href: "/learn/nobel/dna" },
    { label: "高校理科（生物・遺伝子とそのはたらき）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1993年）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1993/press-release/",
    },
    {
      label: "NobelPrize.org「Kary B. Mullis – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1993/mullis/facts/",
    },
    {
      label: "NobelPrize.org「Kary B. Mullis – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1993/mullis/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
