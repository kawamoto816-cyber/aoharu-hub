import type { NobelLaureate } from "../types";

// ルイ・ド・ブロイ（1929年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1929年の summary）で確かめた（2026-12-05）。
// 電子の波長の式（ド・ブロイ波長）は読んだページにないので書かない。G・P・トムソンの名前も読んだページにないので書かない。
// 戦争中の話は「軍の無線の部隊にいた」だけにする。亡くなった場所は facts だけなので書かない。

export const BROGLIE: NobelLaureate = {
  id: "broglie",
  group: "world",
  name: "ルイ・ド・ブロイ",
  reading: "るい・ど・ぶろい",
  nameEn: "Louis-Victor Pierre Raymond de Broglie",
  year: 1929,
  field: "physics",
  share: 1,
  motivationEn: "for his discovery of the wave nature of electrons",
  motivationJa: "電子が波の性質をもつことの発見に対して（単独受賞）",
  living: false,
  hitokoto:
    "電子のような小さなつぶも「波」としてあらわせる、と考えた人。はじめは歴史を学んでいたが、物理学にうつり、新しい物理学の土台をつくった。",
  photo: {
    src: "/media/nobel/broglie.jpg",
    width: 280,
    height: 396,
    alt: "男性の白黒の肖像写真",
    caption: "ルイ・ド・ブロイ（1929年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Louis_de_Broglie.jpg",
    },
  },
  data: [
    ["生まれ", "1892年8月15日、フランスのディエップ"],
    ["亡くなった日", "1987年3月19日"],
    ["受賞", "1929年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "ソルボンヌ（パリ大学）、アンリ・ポアンカレ研究所"],
    ["学び", "1910年 歴史の学位、1913年 理学の学位、1924年 パリ大学で博士"],
    [
      "しごと",
      "1932年 パリ大学の理論物理学の教授、1933年 フランス科学アカデミーの会員",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "光は、波としても、つぶとしても見ることができるとわかってきた。では、電子のような「つぶ」は、波としてもふるまうのだろうか。",
      fig: "broglie-question",
    },
    {
      title: "どう考えたか",
      body: "ド・ブロイは1924年、電子のようなつぶは、つぶとしてだけでなく、波としてもあらわせるという考えを博士論文で示した。あまりに新しい考えだったので、はじめはおどろきをもって受けとめられた。",
      fig: "broglie-wave",
    },
    {
      title: "どう確かめられたか",
      body: "1927年、デヴィッソンとガーマーが、電子の流れを結晶にあてると、波のように広がる（回折する）ことを見つけた。ド・ブロイの考えは完全に確かめられ、「波動力学」とよばれる新しい物理学の土台になった。",
      fig: "broglie-crystal",
    },
  ],
  stories: [
    {
      title: "歴史から物理へ",
      body: "はじめは文学や歴史を学び、1910年に歴史の学位をとった。その後、物理学にうつり、1913年に理学の学位をとった。兄のモーリスたちの実験研究にも心ひかれた。",
    },
    {
      title: "エッフェル塔の無線",
      body: "1914〜1918年は軍の無線の部隊にいて、エッフェル塔で過ごした。あいた時間には、技術の問題を研究していた。",
    },
    {
      title: "物理をみんなに",
      body: "25さつ以上の本を書いた。1952年には、新しい物理学をふつうの人にわかりやすく説明した仕事で、ユネスコのカリンガ賞を受けた。",
    },
  ],
  impact: {
    lead: "電子が波でもあるという考えは、量子力学（原子の世界の物理学）の発展にとても大きな意味をもちました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "博士論文",
        value: "1924年",
        note: "『量子論の研究』。電子を波としてあらわす考えを示した。",
        source: {
          label: "NobelPrize.org「Louis de Broglie – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1929/broglie/biographical/",
        },
      },
      {
        label: "電子の回折の発見",
        value: "1927年",
        note: "デヴィッソンとガーマーの実験で、考えが確かめられた。",
        source: {
          label: "NobelPrize.org「Louis de Broglie – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1929/broglie/biographical/",
        },
      },
    ],
    moneyNote:
      "物質波の考えの経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（物理・粒子と波動）", href: "/learn/ko-rika" },
    { label: "アインシュタイン（光の量子）", href: "/learn/nobel/einstein" },
    { label: "コンプトン（光のつぶ）", href: "/learn/nobel/compton" },
    { label: "ハイゼンベルク（量子力学）", href: "/learn/nobel/heisenberg" },
    {
      label: "シュレーディンガー（波動方程式）",
      href: "/learn/nobel/schrodinger",
    },
    { label: "デヴィッソン（電子の回折）", href: "/learn/nobel/davisson" },
    { label: "シュテルン（原子の波）", href: "/learn/nobel/stern" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1929」",
      url: "https://www.nobelprize.org/prizes/physics/1929/summary/",
    },
    {
      label: "NobelPrize.org「Louis de Broglie – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1929/broglie/facts/",
    },
    {
      label: "NobelPrize.org「Louis de Broglie – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1929/broglie/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
