import type { NobelLaureate } from "../types";

// ヴォルフガング・パウリ（1945年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1945年の summary）で確かめた（2026-12-05）。
// 戦争・政治のことは書かない。相対性理論の解説を書いた年齢の数字はページにないので「学生のころ」と書く。
// 写真は ETH チューリッヒ図書館の肖像（ベッティーナ・カッツェンシュタイン撮影、CC BY-SA 3.0）。

export const PAULI: NobelLaureate = {
  id: "pauli",
  group: "world",
  name: "ヴォルフガング・パウリ",
  reading: "ゔぉるふがんぐ・ぱうり",
  nameEn: "Wolfgang Pauli",
  year: 1945,
  field: "physics",
  share: 1,
  motivationEn:
    "for the discovery of the Exclusion Principle, also called the Pauli Principle",
  motivationJa:
    "「パウリの原理」ともよばれる「排他原理」を発見したことに対して（単独受賞）",
  living: false,
  hitokoto:
    "1つの原子の中で、2つの電子がまったく同じ状態になることはできない、という「排他原理」を見つけた人。ニュートリノという粒子があることも最初に考えた。",
  photo: {
    src: "/media/nobel/pauli.jpg",
    width: 405,
    height: 585,
    alt: "男性の白黒の肖像写真。右下に撮影者のサインがある",
    caption: "ヴォルフガング・パウリ",
    credit: {
      via: "Wikimedia Commons（ETHチューリッヒ図書館）",
      author: "Bettina Katzenstein",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Wolfgang_Pauli_ETH-Bib_Portr_01042_(cropped).jpg",
    },
  },
  data: [
    ["生まれ", "1900年4月25日、オーストリアのウィーン"],
    ["亡くなった日", "1958年12月15日、スイスのチューリッヒ"],
    ["受賞", "1945年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "プリンストン大学（アメリカ）"],
    ["学び", "ミュンヘン大学（ゾンマーフェルトのもと、1921年 博士）"],
    [
      "しごと",
      "ゲッティンゲンでボルンの助手、コペンハーゲンでボーアのもとで研究、1923〜1928年 ハンブルク大学の講師、のちにチューリッヒ連邦工科大学の理論物理学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ボーアの原子のモデルでは、電子は原子核のまわりの決まった軌道を回っている。では、たくさんの電子は、どのように軌道に入っているのだろうか。",
      fig: "pauli-question",
    },
    {
      title: "どう考えたか",
      body: "1925年、パウリは電子の状態をあらわす新しい2つの数を考え入れた。そして、「1つの原子の中で、2つの電子が、まったく同じ組の数（量子数）をもつことはない」という原理を考えた。",
      fig: "pauli-seats",
    },
    {
      title: "どう確かめられたか",
      body: "この排他原理は、当時わかっていた原子のしくみをきれいにまとめた。のちに、原子核の中の陽子や中性子にも同じ原理があてはまることがわかった。",
      fig: "pauli-nucleus",
    },
  ],
  stories: [
    {
      title: "学生で相対性理論の解説",
      body: "十代を終えたばかりのまだ学生のころ、数学の百科事典に相対性理論の解説を書いた（1920年）。",
    },
    {
      title: "見えない粒子ニュートリノ",
      body: "電気をもたず、放射性の原子がこわれるときにエネルギーを運びさる粒子、ニュートリノがあることを最初に考えた。",
    },
    {
      title: "名だたる先生たち",
      body: "ミュンヘンでゾンマーフェルトに学び、ゲッティンゲンでボルンの助手をつとめ、コペンハーゲンでボーアのもとで研究した。",
    },
  ],
  impact: {
    lead: "排他原理は、原子や原子核のしくみを理解する土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "排他原理を考えた年",
        value: "1925年",
        note: "2つの電子が同じ組の量子数をもつことはない、という原理。",
        source: {
          label: "NobelPrize.org「Wolfgang Pauli – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1945/pauli/facts/",
        },
      },
      {
        label: "原子核にもあてはまる",
        value: "陽子・中性子",
        note: "のちに、原子核の中の陽子や中性子にもあてはまることがわかった。",
        source: {
          label: "NobelPrize.org「Wolfgang Pauli – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1945/pauli/facts/",
        },
      },
    ],
    moneyNote:
      "排他原理の発見の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "フレデリック・ライネス（ニュートリノをとらえた）", href: "/learn/nobel/reines" },
    { label: "高校理科（化学・原子の構造）", href: "/learn/ko-rika" },
    { label: "ボーア（原子のモデル）", href: "/learn/nobel/bohr" },
    { label: "ハイゼンベルク（量子力学）", href: "/learn/nobel/heisenberg" },
    { label: "クーン（同じ学校の同級生）", href: "/learn/nobel/kuhn" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1945」",
      url: "https://www.nobelprize.org/prizes/physics/1945/summary/",
    },
    {
      label: "NobelPrize.org「Wolfgang Pauli – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1945/pauli/facts/",
    },
    {
      label: "NobelPrize.org「Wolfgang Pauli – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1945/pauli/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
