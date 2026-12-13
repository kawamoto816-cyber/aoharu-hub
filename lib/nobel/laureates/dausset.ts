import type { NobelLaureate } from "../types";

// ジャン・ドーセ（1980年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1980年 生理学・医学賞の summary、press release、ドーセの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const DAUSSET: NobelLaureate = {
  id: "dausset",
  group: "world",
  name: "ジャン・ドーセ",
  reading: "じゃん・どーせ",
  nameEn: "Jean Dausset",
  year: 1980,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning genetically determined structures on the cell surface that regulate immunological reactions",
  motivationJa:
    "細胞の表面にある、遺伝子で決まり、免疫の反応をととのえるしくみを発見したことに対して（ジョージ・スネル、バルフ・ベナセラフと3人で受賞）",
  living: false,
  hitokoto:
    "人の細胞にも表面の「目じるし」があることを示し、それが HLA とよばれるようになった。移植で型を合わせるもとになった。",
  data: [
    ["生まれ", "1916年10月19日、フランスのトゥールーズ"],
    ["亡くなった日", "2009年6月6日、スペインのマヨルカ島パルマ"],
    ["受賞", "1980年 ノーベル生理学・医学賞（スネル、ベナセラフと3分の1ずつ）"],
    ["受賞のときの所属", "パリ大学 免疫血液学研究室（フランス）"],
    ["学び", "パリのリセ・ミシュレ（数学のバカロレア）、パリで医学"],
    [
      "しごと",
      "1948年 アメリカのボストン小児病院で研修、1958年 パリ大学医学部の血液学の助教授、1963年 教授、1968年 INSERM の移植免疫遺伝学の研究部門の長、1977年 コレージュ・ド・フランスの教授",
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
      body: "ネズミでは、スネルが細胞の目じるしを見つけていた。ドーセは人の血を調べ、1958年に人の白血球の目じるしを初めて見つけた。1965年には、目じるしの型のしくみ（のちの HLA）をしめした。",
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
      title: "ビアリッツからパリへ",
      body: "おさないころはフランスのビアリッツですごし、11歳のときにパリにうつった。",
    },
    {
      title: "数学のバカロレア",
      body: "パリのリセ・ミシュレで学び、数学のバカロレア（大学に入るための資格）をとった。",
    },
    {
      title: "現代の美術がすき",
      body: "科学のほかに、現代の美術を大切にしていた。",
    },
  ],
  impact: {
    lead: "HLA がわかったことで、移植の前に型を調べるようになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "人の白血球の目じるし",
        value: "1958年",
        note: "人の白血球の目じるしを初めて見つけた（のちに HLA-A2 とよばれる）。",
        source: {
          label: "NobelPrize.org「Jean Dausset – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1980/dausset/biographical/",
        },
      },
      {
        label: "腎臓の移植",
        value: "型を調べる",
        note: "ノーベル財団の発表は、提供する人と受ける人の型を調べると、腎臓の移植がうまくいく見こみが高くなると書いている。",
        source: {
          label: "NobelPrize.org「Press release（1980年10月10日）」",
          url: "https://www.nobelprize.org/prizes/medicine/1980/press-release/",
        },
      },
    ],
    moneyNote:
      "移植と免疫の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "マレー、トーマス（臓器や骨髄の移植）", href: "/learn/nobel/jmurray" },
    { label: "ジョージ・スネル（同じ年に受賞）", href: "/learn/nobel/snell" },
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
      label: "NobelPrize.org「Jean Dausset – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1980/dausset/facts/",
    },
    {
      label: "NobelPrize.org「Jean Dausset – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1980/dausset/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
