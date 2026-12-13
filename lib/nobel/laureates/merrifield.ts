import type { NobelLaureate } from "../types";

// ブルース・メリフィールド（1984年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1984年 化学賞の press release、メリフィールドの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const MERRIFIELD: NobelLaureate = {
  id: "merrifield",
  group: "world",
  name: "ブルース・メリフィールド",
  reading: "ぶるーす・めりふぃーるど",
  nameEn: "Robert Bruce Merrifield",
  year: 1984,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his development of methodology for chemical synthesis on a solid matrix",
  motivationJa:
    "固体の上で化学合成をする方法を開発したことに対して（単独受賞）",
  living: false,
  hitokoto:
    "アミノ酸を固体のつぶにつないで、1つずつ足しては洗う方法で、ペプチドやタンパク質をかんたんにつくれるようにした人。",
  data: [
    ["生まれ", "1921年7月15日、アメリカのテキサス州フォートワース"],
    ["亡くなった日", "2006年5月14日、アメリカのニュージャージー州クレスキル"],
    ["受賞", "1984年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "ロックフェラー大学（アメリカのニューヨーク）"],
    ["学び", "1939年 モンテベロ高校 卒業、パサデナ短期大学、カリフォルニア大学ロサンゼルス校（化学、1949年 大学院を修了）"],
    ["しごと", "1949年からロックフェラー医学研究所（のちのロックフェラー大学）、1984年 同じ大学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "タンパク質やペプチドは、アミノ酸がくさりのようにつながってできている。人の手でも1つずつつなげてつくれるが、1回ごとにまじりものを取りのぞくのが大変だった。1回の成功の割合が90%だと、100回つなぐと、のこるのはわずか0.003%になってしまう。",
      fig: "spps-problem",
    },
    {
      title: "どう考えたか",
      body: "1959年にアイデアを得て、1960年代のはじめ、メリフィールドは、のびていくくさりを固体のつぶにつないでおく方法を考えた。こうすると、1つつなぐごとに、まじりものを洗い流せる。",
      fig: "spps-solid",
    },
    {
      title: "どう確かめられたか",
      body: "この方法は機械で自動でできるようになり、ペプチドやタンパク質の化学を大きくかえた。ノーベル財団の発表は、新しいくすりや遺伝子の技術の研究に役立ち、DNA の材料づくりにも使われていると書いている。",
      fig: "spps-use",
    },
  ],
  stories: [
    {
      title: "自分で望遠鏡をつくる",
      body: "高校で化学に興味をもった。天文クラブに入り、鏡をみがいて小さな反射望遠鏡をつくった。",
    },
    {
      title: "理科コンテストで学んだこと",
      body: "高校3年のとき、理科のコンテストで2位になり、科学のやり方について大切なことを学んだという。",
    },
    {
      title: "研究の必要から生まれたアイデア",
      body: "ロックフェラー研究所で、ペプチドの研究をしているうちに、ペプチドをつくる方法が必要になった。1959年に固体の上でつくるアイデアを思いついた。",
    },
  ],
  impact: {
    lead: "固体の上でつくる方法は、ペプチドやタンパク質の化学をかえました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "固体の上での合成",
        value: "1960年代のはじめ",
        note: "のびていくくさりを固体につなぎ、1回ごとにまじりものを洗い流せるようにした。",
        source: {
          label: "NobelPrize.org「Bruce Merrifield – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1984/merrifield/facts/",
        },
      },
      {
        label: "自動でつくる機械",
        value: "受賞のころには市販",
        note: "ノーベル財団の発表は、ペプチドを自動でつくる機械が売られるようになったと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1984年10月17日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1984/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（化学・アミノ酸とタンパク質）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1984年10月17日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1984/press-release/",
    },
    {
      label: "NobelPrize.org「Bruce Merrifield – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1984/merrifield/facts/",
    },
    {
      label: "NobelPrize.org「Bruce Merrifield – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1984/merrifield/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
