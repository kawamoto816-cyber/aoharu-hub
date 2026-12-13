import type { NobelLaureate } from "../types";

// ゲルハルト・エルトル（2007年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2007年 化学賞の press release、ゲルハルト・エルトルの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const ERTL: NobelLaureate = {
  id: "ertl",
  group: "world",
  name: "ゲルハルト・エルトル",
  reading: "げるはると・えるとる",
  nameEn: "Gerhard Ertl",
  year: 2007,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his studies of chemical processes on solid surfaces",
  motivationJa:
    "固体の表面で起こる化学反応を研究したことに対して（単独受賞）",
  living: true,
  hitokoto:
    "金属の表面で化学反応が進むようすを、くわしく明らかにしたドイツの化学者。学生のころはバンドでピアノをひいた。",
  data: [
    ["生まれ", "1936年10月10日、ドイツのバート・カンシュタット"],
    ["受賞", "2007年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "マックス・プランク協会 フリッツ・ハーバー研究所（ドイツのベルリン）"],
    ["学び", "1955年からシュトゥットガルト工科大学、1965年 ミュンヘン工科大学で博士"],
    ["しごと", "ハノーファー工科大学の教授、1973年からミュンヘン大学、のちにフリッツ・ハーバー研究所の所長、2004年に退職"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "多くの化学反応は、金属などの固体の表面で進む。肥料のもとになるアンモニアづくりや、自動車の排気ガスをきれいにする装置もそうだ。でも、表面で何が起きているかを調べるのはとてもむずかしかった。",
      fig: "surf-question",
    },
    {
      title: "どう考えたか",
      body: "1960年代から、エルトルは、空気をぬいた容器の中で、とてもきれいな金属の表面をつくり、いくつもの方法を組み合わせて、表面で反応が進むようすをくわしく調べた。",
      fig: "surf-vacuum",
    },
    {
      title: "どう確かめられたか",
      body: "エルトルは、鉄を触媒にしてアンモニアをつくる反応（ハーバー・ボッシュ法）のしくみや、自動車の触媒で白金の上で一酸化炭素が反応するしくみを明らかにした。ノーベル財団の発表は、燃料電池や鉄のさび、成層圏のオゾンがこわれるしくみの理解にも役立つと書いている。",
      fig: "surf-use",
    },
  ],
  stories: [
    {
      title: "バンドのピアノ",
      body: "学生のころ、パーティーで演奏するバンドでピアノをひいた。",
    },
    {
      title: "先生のすすめ",
      body: "先生に「固体と気体のさかい目はまだほとんどわかっていない」とすすめられ、自由に研究してよいと約束された。",
    },
    {
      title: "50年のなぞ",
      body: "学会で、アンモニアができるしくみが50年たってもなぞのままだと知り、とりくむことにした。",
    },
  ],
  impact: {
    lead: "表面の化学は、身のまわりの多くの技術をささえています。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "アンモニアの反応のしくみ",
        value: "1970〜80年代",
        note: "鉄の触媒の表面でアンモニアができるしくみを明らかにした。",
        source: {
          label: "NobelPrize.org「Press release（2007年10月10日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2007/press-release/",
        },
      },
      {
        label: "自動車の触媒",
        value: "現在",
        note: "白金の上での一酸化炭素の反応のしくみを明らかにした。",
        source: {
          label: "NobelPrize.org「Press release（2007年10月10日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2007/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "カール・ボッシュ（ハーバー・ボッシュ法）", href: "/learn/nobel/bosch" },
    { label: "アーヴィング・ラングミュア（表面の化学）", href: "/learn/nobel/langmuir" },
    { label: "高校理科（化学・反応の速さと触媒）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2007年10月10日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2007/press-release/",
    },
    {
      label: "NobelPrize.org「Gerhard Ertl – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2007/ertl/facts/",
    },
    {
      label: "NobelPrize.org「Gerhard Ertl – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2007/ertl/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
