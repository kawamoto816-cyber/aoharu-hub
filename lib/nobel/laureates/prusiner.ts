import type { NobelLaureate } from "../types";

// スタンリー・プルシナー（1997年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1997年 生理学・医学賞の press release、スタンリー・プルシナーの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const PRUSINER: NobelLaureate = {
  id: "prusiner",
  group: "world",
  name: "スタンリー・プルシナー",
  reading: "すたんりー・ぷるしなー",
  nameEn: "Stanley B. Prusiner",
  year: 1997,
  field: "medicine",
  share: 1,
  motivationEn:
    "for his discovery of Prions - a new biological principle of infection",
  motivationJa:
    "病気をうつす新しいしくみ「プリオン」の発見に対して（単独受賞）",
  living: true,
  hitokoto:
    "ウイルスでも細菌でもなく、形のかわったたんぱく質が病気をうつすことを見つけ、「プリオン」と名づけた医学者。",
  data: [
    ["生まれ", "1942年5月28日、アメリカのアイオワ州デモイン"],
    ["受賞", "1997年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "カリフォルニア大学サンフランシスコ校 医学部（アメリカ）"],
    ["学び", "1968年 ペンシルベニア大学で医学の学位"],
    ["しごと", "1968年からアメリカ国立衛生研究所、1972年からカリフォルニア大学サンフランシスコ校"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "脳の細胞がこわれていく、人や動物のある病気は、うつることがある。でも、何がうつしているのかはわかっていなかった。",
      fig: "prion-question",
    },
    {
      title: "どう考えたか",
      body: "1982年、プルシナーは、病気の動物の脳から、うつすもとをとり出した。それは DNA も RNA ももたない、たんぱく質だった。「プリオン」と名づけた。",
      fig: "prion-protein",
    },
    {
      title: "どう確かめられたか",
      body: "プリオンのたんぱく質は、健康な人や動物にもある。形がかわったプリオンは、ふつうのプリオンの形もかえてしまい、それが広がって病気になる。",
      fig: "prion-fold",
    },
  ],
  stories: [
    {
      title: "ラテン語を5年",
      body: "高校でラテン語を5年学び、それがのちに科学の論文を書くのに役立った。",
    },
    {
      title: "ボート部",
      body: "大学ではボート部に入った。",
    },
    {
      title: "1人の患者さんから",
      body: "1972年、医師として出会った1人の患者さんが、プリオンの研究のきっかけになった。",
    },
  ],
  impact: {
    lead: "プリオンの発見は、病気がうつる新しいしくみを明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "プリオンの発見",
        value: "1982年",
        note: "病気の動物の脳から、うつすもとのたんぱく質をとり出し、プリオンと名づけた。",
        source: {
          label: "NobelPrize.org「Stanley B. Prusiner – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1997/prusiner/facts/",
        },
      },
      {
        label: "プリオンの遺伝子",
        value: "1984年",
        note: "プリオンのたんぱく質をつくる遺伝子が見つかった。",
        source: {
          label: "NobelPrize.org「Press release（1997年10月6日）」",
          url: "https://www.nobelprize.org/prizes/medicine/1997/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（体のつくりとはたらき）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・たんぱく質）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1997年10月6日）」",
      url: "https://www.nobelprize.org/prizes/medicine/1997/press-release/",
    },
    {
      label: "NobelPrize.org「Stanley B. Prusiner – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1997/prusiner/facts/",
    },
    {
      label: "NobelPrize.org「Stanley B. Prusiner – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1997/prusiner/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
