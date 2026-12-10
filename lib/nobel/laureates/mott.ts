import type { NobelLaureate } from "../types";

// ネヴィル・モット（1977年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1977年 物理学賞のモットの facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts のことばだけ。戦争、家族のことは書かない。

export const MOTT: NobelLaureate = {
  id: "mott",
  group: "world",
  name: "ネヴィル・モット",
  reading: "ねう゛ぃる・もっと",
  nameEn: "Sir Nevill F. Mott",
  year: 1977,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for their fundamental theoretical investigations of the electronic structure of magnetic and disordered systems",
  motivationJa:
    "磁石の性質をもつ物質や、原子の並びがばらばらな物質の中の、電子のふるまいを理論で深く研究したことに対して（フィリップ・アンダーソン、ジョン・ヴァン・ヴレックと3人で受賞）",
  living: false,
  hitokoto:
    "電子どうしのはたらき合いで、ある結晶が、電気を通すものと通さないものの間で切りかわるしくみを説明した人。",
  data: [
    ["生まれ", "1905年9月30日、イギリスのリーズ"],
    ["亡くなった日", "1996年8月8日、イギリスのミルトン・キーンズ"],
    [
      "受賞",
      "1977年 ノーベル物理学賞（アンダーソン、ヴァン・ヴレックと3分の1ずつ）",
    ],
    ["受賞のときの所属", "ケンブリッジ大学（イギリス）"],
    ["学び", "クリフトン・カレッジ、ケンブリッジ大学（数学と理論物理学）"],
    [
      "しごと",
      "1933年 ブリストル大学の理論物理学の教授、1954〜71年 ケンブリッジ大学のキャベンディッシュ教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "物質が電気や磁石の性質をどうもつかは、電子が原子核や、ほかの電子に対してどう動くかで決まる。では、電気を通すか通さないかは、どう決まるのだろうか。",
      fig: "mott-electrons",
    },
    {
      title: "どう考えたか",
      body: "1949年、モットは、電子どうしのはたらき合いによって、ある結晶が、電気を通すもの（導体）と通さないもの（絶縁体）のあいだで切りかわることを説明した。",
      fig: "mott-switch",
    },
    {
      title: "どう確かめられたか",
      body: "モットは、原子の並びがきちんとしていない、ばらばらな固体を理解するための考え方も出した。",
      fig: "mott-disorder",
    },
  ],
  stories: [
    {
      title: "世界の研究者のもとで",
      body: "ケンブリッジのファウラー、コペンハーゲンのニールス・ボーア、ゲッティンゲンのマックス・ボルンのもとで研究した。",
    },
    {
      title: "ブラッグ、ラザフォードとともに",
      body: "マンチェスター大学ではブラッグのもとで講師をつとめ、ケンブリッジではラザフォードの研究所で研究した。",
    },
    {
      title: "物理学の国際団体の会長",
      body: "1951年から57年まで、国際純粋・応用物理学連合（IUPAP）の会長をつとめた。",
    },
  ],
  impact: {
    lead: "電子どうしのはたらき合いの研究は、物質が電気を通すかどうかの理解を深めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "導体と絶縁体の切りかわり",
        value: "1949年",
        note: "電子どうしのはたらき合いで、結晶が電気を通すか通さないかが切りかわることを説明した。",
        source: {
          label: "NobelPrize.org「Sir Nevill F. Mott – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1977/mott/facts/",
        },
      },
      {
        label: "キャベンディッシュ教授",
        value: "1954〜1971年",
        note: "ケンブリッジ大学のキャベンディッシュ教授をつとめた。",
        source: {
          label: "NobelPrize.org「Sir Nevill F. Mott – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1977/mott/biographical/",
        },
      },
    ],
    moneyNote:
      "物性物理の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "フィリップ・アンダーソン（同じ年に受賞）",
      href: "/learn/nobel/panderson",
    },
    {
      label: "ジョン・ヴァン・ヴレック（同じ年に受賞）",
      href: "/learn/nobel/vanvleck",
    },
    {
      label: "ニールス・ボーア（コペンハーゲンで研究）",
      href: "/learn/nobel/bohr",
    },
    {
      label: "マックス・ボルン（ゲッティンゲンで研究）",
      href: "/learn/nobel/born",
    },
    {
      label: "ブラッグ父子（マンチェスターで講師）",
      href: "/learn/nobel/bragg",
    },
    {
      label: "アーネスト・ラザフォード（ケンブリッジの研究所）",
      href: "/learn/nobel/rutherford",
    },
    { label: "高校理科（物理・電気）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1977」",
      url: "https://www.nobelprize.org/prizes/physics/1977/summary/",
    },
    {
      label: "NobelPrize.org「Sir Nevill F. Mott – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1977/mott/facts/",
    },
    {
      label: "NobelPrize.org「Sir Nevill F. Mott – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1977/mott/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
