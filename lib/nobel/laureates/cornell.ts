import type { NobelLaureate } from "../types";

// エリック・コーネル（2001年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2001年 物理学賞の press release、エリック・コーネルの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const CORNELL: NobelLaureate = {
  id: "cornell",
  group: "world",
  name: "エリック・コーネル",
  reading: "えりっく・こーねる",
  nameEn: "Eric A. Cornell",
  year: 2001,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for the achievement of Bose-Einstein condensation in dilute gases of alkali atoms, and for early fundamental studies of the properties of the condensates",
  motivationJa:
    "アルカリ原子のうすい気体でボース＝アインシュタイン凝縮を実現し、その性質を早くから調べたことに対して（カール・ワイマン、ヴォルフガング・ケターレと3人で受賞）",
  living: true,
  hitokoto:
    "ルビジウムの原子をとても冷やして、ボース＝アインシュタイン凝縮を初めてつくった物理学者。子どものころは大きな模型ロケットを飛ばした。",
  data: [
    ["生まれ", "1961年12月19日、アメリカのカリフォルニア州パロアルト"],
    ["受賞", "2001年 ノーベル物理学賞（ワイマン、ケターレと3分の1ずつ）"],
    ["受賞のときの所属", "コロラド大学 JILA（アメリカのボルダー）"],
    ["学び", "1990年 マサチューセッツ工科大学で博士"],
    ["しごと", "1990年からJILAでワイマンと研究、1992年からJILAとアメリカ国立標準技術研究所"],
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
      title: "屋根の上のロケット",
      body: "大きな模型ロケットをつくって飛ばしたら、学校の屋根に落ちた。はずかしくて、とってほしいとたのめなかった。",
    },
    {
      title: "つくえの中の本",
      body: "授業中、つくえの中で本を開き、こっそりページをめくって読んでいた。",
    },
    {
      title: "ことばパズルのプログラム",
      body: "高校1年で、プログラミングを自分で学び、数学クラブの会報のために、ことばのパズルをつくるプログラムを書いた。",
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
    { label: "カール・ワイマン（同じ年に受賞）", href: "/learn/nobel/wieman" },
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
      label: "NobelPrize.org「Eric A. Cornell – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2001/cornell/facts/",
    },
    {
      label: "NobelPrize.org「Eric A. Cornell – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2001/cornell/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
