import type { NobelLaureate } from "../types";

// リュック・モンタニエ（2008年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（リュック・モンタニエの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// 2008年の生理学・医学賞の残り2分の1（ハラルド・ツア・ハウゼン）は、資料のページが読めなかったため保留している。

export const MONTAGNIER: NobelLaureate = {
  id: "montagnier",
  group: "world",
  name: "リュック・モンタニエ",
  reading: "りゅっく・もんたにえ",
  nameEn: "Luc Montagnier",
  year: 2008,
  field: "medicine",
  share: 1 / 4,
  motivationEn:
    "for their discovery of human immunodeficiency virus",
  motivationJa:
    "ヒト免疫不全ウイルス（HIV）の発見に対して（フランソワーズ・バレシヌシと4分の1ずつ）",
  living: false,
  hitokoto:
    "バレシヌシとともに HIV を見つけたフランスの科学者。若いころは、光の方へ向きを変える池の藻を、顕微鏡とカメラで記録した。",
  data: [
    ["生まれ", "1932年8月18日、フランスのシャブリ"],
    ["亡くなった日", "2022年2月8日、フランスのパリ"],
    ["受賞", "2008年 ノーベル生理学・医学賞（バレシヌシと4分の1ずつ）"],
    ["受賞のときの所属", "世界エイズ研究予防財団（フランスのパリ）"],
    ["学び", "ポワティエ大学とパリで医学と科学"],
    ["しごと", "ソルボンヌ（パリ大学）、イギリスで研究、キュリー研究所、1972年からパスツール研究所"],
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
      title: "光を追う藻",
      body: "池の藻が、光に向かって葉緑体の向きを変えるようすを、顕微鏡とカメラで少しずつ写して記録した。",
    },
    {
      title: "原子の本",
      body: "高校のころ、原子の物理をやさしく紹介する本に夢中になった。",
    },
    {
      title: "先生のおかげ",
      body: "植物学の先生に、DNA の二重らせんやウイルスのつくりなど、新しい生物学を教わった。",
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
          label: "NobelPrize.org「Luc Montagnier – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/2008/montagnier/facts/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "フランソワーズ・バレシヌシ（同じ年に受賞）", href: "/learn/nobel/barresinoussi" },
    { label: "ハワード・テミン（レトロウイルスの研究）", href: "/learn/nobel/temin" },
    { label: "デビッド・ボルティモア（レトロウイルスの研究）", href: "/learn/nobel/baltimore" },
    { label: "中学理科（生物のからだと細胞）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Luc Montagnier – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2008/montagnier/facts/",
    },
    {
      label: "NobelPrize.org「Luc Montagnier – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2008/montagnier/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
