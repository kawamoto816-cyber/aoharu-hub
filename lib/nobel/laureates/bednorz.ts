import type { NobelLaureate } from "../types";

// ゲオルク・ベドノルツ（1987年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1987年 物理学賞の press release、ベドノルツの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const BEDNORZ: NobelLaureate = {
  id: "bednorz",
  group: "world",
  name: "ゲオルク・ベドノルツ",
  reading: "げおるく・べどのるつ",
  nameEn: "J. Georg Bednorz",
  year: 1987,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for their important break-through in the discovery of superconductivity in ceramic materials",
  motivationJa:
    "焼きもの（セラミックス）で超伝導を発見するという、大切な突破口を開いたことに対して（アレックス・ミュラーと2分の1ずつ）",
  living: true,
  hitokoto:
    "ミュラーといっしょに、焼きもの（セラミックス）がそれまでより高い温度で超伝導になることを見つけた人。",
  data: [
    ["生まれ", "1950年5月16日、西ドイツのノイエンキルヒェン（いまのドイツ）"],
    ["受賞", "1987年 ノーベル物理学賞（ミュラーと2分の1ずつ）"],
    ["受賞のときの所属", "IBM チューリッヒ研究所（スイスのリュシュリコン）"],
    ["学び", "1968年からミュンスター大学で化学、のちに結晶学。1977年からスイス連邦工科大学（ETH）で博士の研究"],
    ["しごと", "1972年に IBM チューリッヒ研究所で夏の研修、1982年から IBM、1983年からミュラーと共同研究"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "とても冷やすと電気の抵抗がゼロになる「超伝導」は、1911年から知られていた。でも、液体ヘリウム（マイナス269度）で冷やす必要があり、1973年からは、超伝導になる温度の記録がのびていなかった。",
      fig: "sc-history",
    },
    {
      title: "どう考えたか",
      body: "1986年、ベドノルツとミュラーは、銅の酸化物にランタンとバリウムをまぜた焼きもの（セラミックス）が、それまでの記録より12度も高い温度で超伝導になることを見つけた。",
      fig: "sc-ceramic",
    },
    {
      title: "どう確かめられたか",
      body: "この発見で、世界の何百もの研究室が、にた物質の研究を始めた。1987年のはじめには、絶対零度より90度以上高い温度で超伝導になる物質が見つかり、安い液体窒素で冷やせるようになった。ノーベル財団の発表は、強い磁石や電子の部品などへの使いみちをあげている。",
      fig: "sc-rush",
    },
  ],
  stories: [
    {
      title: "バイオリンとトランペット",
      body: "13歳ごろ、バイオリンを始め、そのあと学校のオーケストラでトランペットをふいた。",
    },
    {
      title: "自分で実験できる化学",
      body: "物理よりも化学で科学に興味をもった。化学なら、自分で実験ができたからだ。",
    },
    {
      title: "夏の研修が道を決めた",
      body: "1972年の夏、IBM チューリッヒ研究所で3か月の研修をした。これが将来の道を決めたという。",
    },
  ],
  impact: {
    lead: "焼きものの超伝導の発見は、世界中で研究の大きな波を生みました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "焼きものの超伝導",
        value: "1986年",
        note: "銅の酸化物の焼きものが、それまでより高い温度で超伝導になることを見つけた。",
        source: {
          label: "NobelPrize.org「J. Georg Bednorz – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1987/bednorz/facts/",
        },
      },
      {
        label: "液体窒素で冷やせる",
        value: "1987年のはじめ",
        note: "ノーベル財団の発表は、にた物質で、絶対零度より90度以上高い温度の超伝導が見つかったと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1987年10月14日）」",
          url: "https://www.nobelprize.org/prizes/physics/1987/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "アレックス・ミュラー（同じ年に受賞・共同研究）", href: "/learn/nobel/kamuller" },
    { label: "カメルリング・オネス（超伝導の発見）", href: "/learn/nobel/onnes" },
    { label: "ジョン・バーディーン（超伝導の理論）", href: "/learn/nobel/bardeen" },
    { label: "中学理科（電流と抵抗）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1987年10月14日）」",
      url: "https://www.nobelprize.org/prizes/physics/1987/press-release/",
    },
    {
      label: "NobelPrize.org「J. Georg Bednorz – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1987/bednorz/facts/",
    },
    {
      label: "NobelPrize.org「J. Georg Bednorz – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1987/bednorz/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
