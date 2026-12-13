import type { NobelLaureate } from "../types";

// カール・ワイマン（2001年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2001年 物理学賞の press release、カール・ワイマンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const WIEMAN: NobelLaureate = {
  id: "wieman",
  group: "world",
  name: "カール・ワイマン",
  reading: "かーる・わいまん",
  nameEn: "Carl E. Wieman",
  year: 2001,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for the achievement of Bose-Einstein condensation in dilute gases of alkali atoms, and for early fundamental studies of the properties of the condensates",
  motivationJa:
    "アルカリ原子のうすい気体でボース＝アインシュタイン凝縮を実現し、その性質を早くから調べたことに対して（エリック・コーネル、ヴォルフガング・ケターレと3人で受賞）",
  living: true,
  hitokoto:
    "コーネルとともに、ルビジウムの原子でボース＝アインシュタイン凝縮をつくった物理学者。子どものころは図書館の本を山ほど読んだ。",
  data: [
    ["生まれ", "1951年3月26日、アメリカのオレゴン州コーバリス"],
    ["受賞", "2001年 ノーベル物理学賞（コーネル、ケターレと3分の1ずつ）"],
    ["受賞のときの所属", "コロラド大学 JILA（アメリカのボルダー）"],
    ["学び", "マサチューセッツ工科大学、1977年 スタンフォード大学で博士"],
    ["しごと", "ミシガン大学、1984年からコロラド大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1924年、ボースの考えをもとに、アインシュタインは、原子をとても低い温度まで冷やすと、新しい物質の状態ができると予想した。でも、それを実際につくることは、70年以上できなかった。",
      fig: "bec-cold",
    },
    {
      title: "どう考えたか",
      body: "1995年、コーネルとワイマンはルビジウムの原子で、ケターレはナトリウムの原子で、この状態（ボース＝アインシュタイン凝縮）をつくった。原子たちはいちばん低いエネルギーの状態に集まり、レーザーの光のように、みんなで足なみをそろえてふるまった。",
      fig: "bec-together",
    },
    {
      title: "どう確かめられたか",
      body: "ケターレは、2つの凝縮を重ねて、波のような「干渉のしま模様」ができることを示し、原子がそろってふるまっていることを確かめた。ノーベル財団の発表は、精密な測定やナノテクノロジーなどへの応用が期待されると書いている。",
      fig: "bec-wave",
    },
  ],
  stories: [
    {
      title: "図書館の本の山",
      body: "図書館の人が、1週間5さつまでのきまりよりずっと多く本を借りさせてくれて、その山を読みつくした。",
    },
    {
      title: "チェスからテニスへ",
      body: "子どものチェスで強かったが、16歳でチェスをやめてテニスに打ちこんだ。",
    },
    {
      title: "友だちと工作",
      body: "友だちといっしょに、自分たちで考えたものをつくった。",
    },
  ],
  impact: {
    lead: "ボース＝アインシュタイン凝縮の実現は、原子の新しい研究の道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ボース＝アインシュタイン凝縮",
        value: "1995年",
        note: "原子をとても冷やして、予想されていた新しい物質の状態をつくった。",
        source: {
          label: "NobelPrize.org「Press release（2001年10月9日）」",
          url: "https://www.nobelprize.org/prizes/physics/2001/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "エリック・コーネル（同じ年に受賞）", href: "/learn/nobel/cornell" },
    { label: "ヴォルフガング・ケターレ（同じ年に受賞）", href: "/learn/nobel/ketterle" },
    { label: "アルベルト・アインシュタイン（1924年の予想）", href: "/learn/nobel/einstein" },
    { label: "スティーブン・チュー（レーザーで原子を冷やす）", href: "/learn/nobel/schu" },
    { label: "高校理科（物理・原子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2001年10月9日）」",
      url: "https://www.nobelprize.org/prizes/physics/2001/press-release/",
    },
    {
      label: "NobelPrize.org「Carl E. Wieman – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2001/wieman/facts/",
    },
    {
      label: "NobelPrize.org「Carl E. Wieman – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2001/wieman/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
