import type { NobelLaureate } from "../types";

// バルフ・ベナセラフ（1980年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1980年 生理学・医学賞の summary、press release、ベナセラフの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const BENACERRAF: NobelLaureate = {
  id: "benacerraf",
  group: "world",
  name: "バルフ・ベナセラフ",
  reading: "ばるふ・べなせらふ",
  nameEn: "Baruj Benacerraf",
  year: 1980,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning genetically determined structures on the cell surface that regulate immunological reactions",
  motivationJa:
    "細胞の表面にある、遺伝子で決まり、免疫の反応をととのえるしくみを発見したことに対して（ジョージ・スネル、ジャン・ドーセと3人で受賞）",
  living: false,
  hitokoto:
    "免疫の反応の強さが、細胞の目じるしの遺伝子の近くにある遺伝子で決まることを、モルモットの研究で示した人。",
  data: [
    ["生まれ", "1920年10月29日、ベネズエラのカラカス"],
    ["亡くなった日", "2011年8月2日、アメリカのマサチューセッツ州ボストン"],
    ["受賞", "1980年 ノーベル生理学・医学賞（スネル、ドーセと3分の1ずつ）"],
    ["受賞のときの所属", "ハーバード大学医学部（アメリカのボストン）"],
    [
      "学び",
      "1942年 コロンビア大学 卒業、1942年からバージニア医科大学で医学",
    ],
    [
      "しごと",
      "1948年 コロンビア大学のカバットの研究室、1949年からパリのブルセ病院、1956年 ニューヨーク大学医学部、1968年 アメリカ国立アレルギー・感染症研究所、1970年 ハーバード大学医学部の病理学の長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "移植した皮ふや臓器は、ほかの人のものだと、体から追い出されてしまう（拒絶される）ことがある。どうして自分の細胞とよその細胞を見分けられるのか、くわしいことはわかっていなかった。",
      fig: "mhc-reject",
    },
    {
      title: "どう考えたか",
      body: "1960年代、ベナセラフはモルモットを調べ、同じものを体に入れても、免疫がよくはたらくものと、はたらかないものがあることに気づいた。それを決めているのは、細胞の目じるしの遺伝子の近くにある遺伝子（Ir 遺伝子）だと示した。",
      fig: "mhc-tag",
    },
    {
      title: "どう確かめられたか",
      body: "細胞の表面には、遺伝子で決まる「目じるし」（組織適合抗原）がある。人では HLA とよばれる。腎臓の移植では、提供する人と受ける人の型を調べると、うまくいく見こみが高くなる。",
      fig: "mhc-match",
    },
  ],
  stories: [
    {
      title: "ぜんそくから生まれた興味",
      body: "子どものころぜんそくがあり、アレルギーの反応にふかい興味をもつようになった。",
    },
    {
      title: "パリで学ぶ",
      body: "5歳のときにパリにうつり、小学校と中学・高校はフランス語で学んだ。",
    },
    {
      title: "実験でたしかめることの大切さ",
      body: "1948年からカバットの研究室で研究を始めた。数でたしかめることを重んじる先生のもとで、実験で証明することの大切さを学んだ。",
    },
  ],
  impact: {
    lead: "免疫の反応の強さを遺伝子が決めることがわかり、免疫のしくみの理解が進みました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "Ir 遺伝子",
        value: "1960年代",
        note: "モルモットの研究で、免疫の反応が特定の染色体の決まった場所の遺伝子で決まることを示した。",
        source: {
          label: "NobelPrize.org「Baruj Benacerraf – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1980/benacerraf/facts/",
        },
      },
      {
        label: "ハーバード大学医学部",
        value: "1970年から",
        note: "ハーバード大学医学部で病理学の長をつとめた。",
        source: {
          label: "NobelPrize.org「Baruj Benacerraf – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1980/benacerraf/biographical/",
        },
      },
    ],
    moneyNote:
      "移植と免疫の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジョージ・スネル（同じ年に受賞）", href: "/learn/nobel/snell" },
    { label: "ジャン・ドーセ（同じ年に受賞）", href: "/learn/nobel/dausset" },
    { label: "高校理科（生物・免疫）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1980」",
      url: "https://www.nobelprize.org/prizes/medicine/1980/summary/",
    },
    {
      label: "NobelPrize.org「Press release（1980年10月10日）」",
      url: "https://www.nobelprize.org/prizes/medicine/1980/press-release/",
    },
    {
      label: "NobelPrize.org「Baruj Benacerraf – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1980/benacerraf/facts/",
    },
    {
      label: "NobelPrize.org「Baruj Benacerraf – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1980/benacerraf/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
