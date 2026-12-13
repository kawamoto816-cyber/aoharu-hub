import type { NobelLaureate } from "../types";

// ジョージ・スネル（1980年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1980年 生理学・医学賞の summary、press release、スネルの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const SNELL: NobelLaureate = {
  id: "snell",
  group: "world",
  name: "ジョージ・スネル",
  reading: "じょーじ・すねる",
  nameEn: "George D. Snell",
  year: 1980,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning genetically determined structures on the cell surface that regulate immunological reactions",
  motivationJa:
    "細胞の表面にある、遺伝子で決まり、免疫の反応をととのえるしくみを発見したことに対して（ジャン・ドーセ、バルフ・ベナセラフと3人で受賞）",
  living: false,
  hitokoto:
    "よく似たネズミを使って、移植した細胞が体から追い出されるのは、細胞の表面の「目じるし」のせいだと示した人。",
  data: [
    ["生まれ", "1903年12月19日、アメリカのマサチューセッツ州ブラッドフォード"],
    ["亡くなった日", "1996年6月6日、アメリカのメイン州バーハーバー"],
    ["受賞", "1980年 ノーベル生理学・医学賞（ドーセ、ベナセラフと3分の1ずつ）"],
    ["受賞のときの所属", "ジャクソン研究所（アメリカのメイン州バーハーバー）"],
    [
      "学び",
      "1922年 ダートマス大学に入学、ハーバード大学の大学院（キャッスルのもとでネズミの遺伝の研究）",
    ],
    [
      "しごと",
      "テキサス大学でマラーのもとで研究、1935年からジャクソン研究所",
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
      body: "スネルは、遺伝のしくみがとてもよく似たネズミを使って、移植を調べた。1951年、拒絶をきめているのは、染色体の決まった場所にある遺伝子のなかまだと示した。",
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
      title: "天文学と物理の本",
      body: "子どものころ、すきな科目は理科と数学だった。天文学や物理学の本を読んでいた。",
    },
    {
      title: "遺伝学の授業で道が決まる",
      body: "ダートマス大学で、ジェロールド先生の遺伝学の授業を受け、それが研究者の道を選ぶきっかけになった。",
    },
    {
      title: "スキーとテニス",
      body: "ダートマス大学でスキーをおぼえた。いちばんすきなスポーツは、スキーとテニスだった。",
    },
  ],
  impact: {
    lead: "細胞の表面の目じるしがわかったことで、移植で型を合わせる考え方が生まれました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "拒絶をきめる遺伝子",
        value: "1951年",
        note: "移植した細胞の拒絶が、染色体の決まった場所にある遺伝子のなかまできまることを示した。",
        source: {
          label: "NobelPrize.org「George D. Snell – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1980/snell/facts/",
        },
      },
      {
        label: "ジャクソン研究所",
        value: "1935年から",
        note: "職員が7人だったころのジャクソン研究所に入り、そこで研究をつづけた。",
        source: {
          label: "NobelPrize.org「George D. Snell – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1980/snell/biographical/",
        },
      },
    ],
    moneyNote:
      "移植と免疫の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ドハーティ、ツィンカーナーゲル（T細胞が見分けるしくみ）", href: "/learn/nobel/doherty" },
    { label: "ジャン・ドーセ（同じ年に受賞）", href: "/learn/nobel/dausset" },
    { label: "バルフ・ベナセラフ（同じ年に受賞）", href: "/learn/nobel/benacerraf" },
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
      label: "NobelPrize.org「George D. Snell – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1980/snell/facts/",
    },
    {
      label: "NobelPrize.org「George D. Snell – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1980/snell/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
