import type { NobelLaureate } from "../types";

// ヴァル・フィッチ（1980年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1980年 物理学賞のフィッチの facts、biographical）で確かめた（2026-12-11）。研究の説明は facts のことばだけ。戦争、家族のことは書かない。

export const FITCH: NobelLaureate = {
  id: "fitch",
  group: "world",
  name: "ヴァル・フィッチ",
  reading: "う゛ぁる・ふぃっち",
  nameEn: "Val L. Fitch",
  year: 1980,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for the discovery of violations of fundamental symmetry principles in the decay of neutral K-mesons",
  motivationJa:
    "中性K中間子がこわれるときに、基本的な対称性がやぶれていることを発見したことに対して（ジェームズ・クローニンと2分の1ずつ）",
  living: false,
  hitokoto:
    "ネブラスカの牧場で生まれ、物質と反物質を入れかえたときの対称性がやぶれていることを、クローニンといっしょに見つけた物理学者。",
  data: [
    [
      "生まれ",
      "1923年3月10日、アメリカのネブラスカ州メリマン（チェリー郡の牧場）",
    ],
    ["亡くなった日", "2015年2月5日、アメリカのニュージャージー州プリンストン"],
    ["受賞", "1980年 ノーベル物理学賞（クローニンと2分の1ずつ）"],
    ["受賞のときの所属", "プリンストン大学（アメリカ）"],
    [
      "学び",
      "マギル大学（カナダ）、コロンビア大学で博士（レインウォーターのもと）",
    ],
    [
      "しごと",
      "プリンストン大学で約20年、K中間子を研究。1976年から物理学科の長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "物理学者は長いあいだ、自然には「対称性」があると考えてきた。左右を入れかえ、物質と反物質を入れかえた「鏡の世界」でも、物理の法則は変わらないはずだと考えられていた。左右の対称性がやぶれることは、すでにわかっていた。",
      fig: "cp-mirror",
    },
    {
      title: "どう考えたか",
      body: "1964年、クローニンとフィッチは、中性K中間子という粒子がこわれるようすを調べ、物質と反物質の対称性がやぶれていることを見つけた。",
      fig: "cp-kaon",
    },
    {
      title: "どう確かめられたか",
      body: "この実験は、時間を逆にしても同じになる、という対称性も成り立たないことを示した。時間を逆にして進めた反応は、前に進めた反応とまったく同じではない。",
      fig: "cp-time",
    },
  ],
  stories: [
    {
      title: "牧場の思い出",
      body: "ネブラスカの牧場で生まれた。牧場の思い出は、牛の世話よりも、風車に油をさしたり、さくを直したりしたことだという。",
    },
    {
      title: "レインウォーターのもとで",
      body: "コロンビア大学では、のちのノーベル賞学者ジェームズ・レインウォーターのもとで博士の研究をした。",
    },
    {
      title: "20年のK中間子研究",
      body: "プリンストン大学で、およそ20年にわたってK中間子を研究した。",
    },
  ],
  impact: {
    lead: "対称性がやぶれていることの発見は、自然の基本的なしくみの理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "対称性のやぶれの発見",
        value: "1964年",
        note: "中性K中間子がこわれるようすから、物質と反物質の対称性がやぶれていることを見つけた。",
        source: {
          label: "NobelPrize.org「Val L. Fitch – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1980/fitch/facts/",
        },
      },
      {
        label: "プリンストン大学の物理学科の長",
        value: "1976年から",
        note: "プリンストン大学で物理学科の長をつとめた。",
        source: {
          label: "NobelPrize.org「Val L. Fitch – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1980/fitch/biographical/",
        },
      },
    ],
    moneyNote:
      "素粒子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "ジェームズ・クローニン（同じ年に受賞・共同研究）",
      href: "/learn/nobel/cronin",
    },
    {
      label: "ジェームズ・レインウォーター（博士の研究の先生）",
      href: "/learn/nobel/rainwater",
    },
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1980」",
      url: "https://www.nobelprize.org/prizes/physics/1980/summary/",
    },
    {
      label: "NobelPrize.org「Val L. Fitch – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1980/fitch/facts/",
    },
    {
      label: "NobelPrize.org「Val L. Fitch – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1980/fitch/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
