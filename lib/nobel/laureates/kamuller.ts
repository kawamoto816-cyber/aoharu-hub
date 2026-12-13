import type { NobelLaureate } from "../types";

// アレックス・ミュラー（1987年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1987年 物理学賞の press release、ミュラーの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const KAMULLER: NobelLaureate = {
  id: "kamuller",
  group: "world",
  name: "アレックス・ミュラー",
  reading: "あれっくす・みゅらー",
  nameEn: "K. Alexander Müller",
  year: 1987,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for their important break-through in the discovery of superconductivity in ceramic materials",
  motivationJa:
    "焼きもの（セラミックス）で超伝導を発見するという、大切な突破口を開いたことに対して（ゲオルク・ベドノルツと2分の1ずつ）",
  living: false,
  hitokoto:
    "ベドノルツといっしょに、焼きものの超伝導を見つけたスイスの物理学者。子どものころはラジオづくりとスキーが大すき。",
  data: [
    ["生まれ", "1927年4月20日、スイスのバーゼル"],
    ["亡くなった日", "2023年1月9日、スイスのチューリッヒ"],
    ["受賞", "1987年 ノーベル物理学賞（ベドノルツと2分の1ずつ）"],
    ["受賞のときの所属", "IBM チューリッヒ研究所（スイスのリュシュリコン）"],
    ["学び", "スイスのシーアスの学校、スイス連邦工科大学（ETH）で物理学と数学（1958年 博士）"],
    ["しごと", "1958年からジュネーブのバテル研究所、1963年から IBM チューリッヒ研究所（1982年 IBM フェロー）、1970年からチューリッヒ大学の教授"],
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
      title: "ラジオとスキー",
      body: "学校のころはスキーなどのスポーツに夢中で、ひまなときはラジオをつくり、電気技術者になりたかった。化学の先生にすすめられて物理学に進んだ。",
    },
    {
      title: "おどろきの授業",
      body: "スイス連邦工科大学で、シェラー先生の物理の授業の実験に心をうばわれた。パウリの授業も受けた。",
    },
    {
      title: "ある物質との出会い",
      body: "1956年ごろ、新しくつくられた酸化物（チタン酸ストロンチウム）を調べるようすすめられ、それが研究の大きなテーマになった。",
    },
  ],
  impact: {
    lead: "焼きものの超伝導の発見は、世界中で研究の大きな波を生みました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "焼きものの超伝導",
        value: "1986年",
        note: "ベドノルツとともに、銅の酸化物の焼きものの超伝導を見つけた。",
        source: {
          label: "NobelPrize.org「K. Alex Müller – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1987/muller/facts/",
        },
      },
      {
        label: "IBM フェロー",
        value: "1982年",
        note: "IBM チューリッヒ研究所で物理のグループをひきい、IBM フェローになった。",
        source: {
          label: "NobelPrize.org「K. Alex Müller – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1987/muller/biographical/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ゲオルク・ベドノルツ（同じ年に受賞・共同研究）", href: "/learn/nobel/bednorz" },
    { label: "ヴォルフガング・パウリ（大学の先生）", href: "/learn/nobel/pauli" },
    { label: "カメルリング・オネス（超伝導の発見）", href: "/learn/nobel/onnes" },
    { label: "中学理科（電流と抵抗）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1987年10月14日）」",
      url: "https://www.nobelprize.org/prizes/physics/1987/press-release/",
    },
    {
      label: "NobelPrize.org「K. Alex Müller – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1987/muller/facts/",
    },
    {
      label: "NobelPrize.org「K. Alex Müller – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1987/muller/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
