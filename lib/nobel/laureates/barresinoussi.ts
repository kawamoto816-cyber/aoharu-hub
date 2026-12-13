import type { NobelLaureate } from "../types";

// フランソワーズ・バレシヌシ（2008年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（フランソワーズ・バレシヌシの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// 2008年の生理学・医学賞の残り2分の1（ハラルド・ツア・ハウゼン）は、資料のページが読めなかったため保留している。

export const BARRESINOUSSI: NobelLaureate = {
  id: "barresinoussi",
  group: "world",
  name: "フランソワーズ・バレシヌシ",
  reading: "ふらんそわーず・ばれしぬし",
  nameEn: "Françoise Barré-Sinoussi",
  year: 2008,
  field: "medicine",
  share: 1 / 4,
  motivationEn:
    "for their discovery of human immunodeficiency virus",
  motivationJa:
    "ヒト免疫不全ウイルス（HIV）の発見に対して（リュック・モンタニエと4分の1ずつ）",
  living: true,
  hitokoto:
    "モンタニエとともに、エイズの原因となるウイルス HIV を見つけたフランスの科学者。子どものころは小さな虫を何時間でもながめていた。",
  data: [
    ["生まれ", "1947年7月30日、フランスのパリ"],
    ["受賞", "2008年 ノーベル生理学・医学賞（モンタニエと4分の1ずつ）"],
    ["受賞のときの所属", "パスツール研究所（フランスのパリ）"],
    ["学び", "1966年 バカロレア、パリ大学（自然科学）、パリ大学で博士"],
    ["しごと", "パスツール研究所、アメリカ国立衛生研究所、1992年からパスツール研究所のレトロウイルスの研究部門の長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1980年代のはじめ、免疫がはたらかなくなる新しい病気（エイズ）が問題になっていた。リンパ節がはれた患者さんもいたが、原因はわかっていなかった。",
      fig: "hiv-question",
    },
    {
      title: "どう考えたか",
      body: "1983年、バレシヌシとモンタニエは、患者さんから新しいレトロウイルスを見つけた。レトロウイルスは、自分の遺伝子を細胞の DNA に組みこむウイルスだ。このウイルスは、のちに HIV（ヒト免疫不全ウイルス）と名づけられた。",
      fig: "hiv-found",
    },
    {
      title: "どう確かめられたか",
      body: "HIV は、免疫の細胞であるリンパ球をおそい、エイズの原因になることがわかった。ノーベル財団は、この発見がエイズの治療を大きく進めるうえで欠かせなかったと書いている。",
      fig: "hiv-treat",
    },
  ],
  stories: [
    {
      title: "小さな虫",
      body: "子どものころ、休みに田舎で動物や植物を観察した。小さな虫でも、何時間も見ていられた。",
    },
    {
      title: "研究室のボランティア",
      body: "大学生のとき、いくつもの研究室にことわられたあと、ボランティアで研究室に入り、研究に夢中になった。",
    },
    {
      title: "細胞をたす工夫",
      body: "実験で細胞が死にかけたとき、新しい細胞をたして育てつづけ、ウイルスをふやすことができた。",
    },
  ],
  impact: {
    lead: "HIV の発見は、エイズの治療を進める大切な一歩になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "HIV の発見",
        value: "1983年",
        note: "患者さんから新しいレトロウイルスを見つけた。",
        source: {
          label: "NobelPrize.org「Françoise Barré-Sinoussi – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/2008/barre-sinoussi/facts/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "リュック・モンタニエ（同じ年に受賞）", href: "/learn/nobel/montagnier" },
    { label: "ハワード・テミン（レトロウイルスの研究）", href: "/learn/nobel/temin" },
    { label: "デビッド・ボルティモア（レトロウイルスの研究）", href: "/learn/nobel/baltimore" },
    { label: "中学理科（生物のからだと細胞）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Françoise Barré-Sinoussi – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2008/barre-sinoussi/facts/",
    },
    {
      label: "NobelPrize.org「Françoise Barré-Sinoussi – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2008/barre-sinoussi/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
