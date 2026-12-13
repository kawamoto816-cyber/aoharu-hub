import type { NobelLaureate } from "../types";

// デイビッド・ジュリアス（2021年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2021年 生理学・医学賞の press release、デイビッド・ジュリアスの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const DJULIUS: NobelLaureate = {
  id: "djulius",
  group: "world",
  name: "デイビッド・ジュリアス",
  reading: "でいびっど・じゅりあす",
  nameEn: "David Julius",
  year: 2021,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries of receptors for temperature and touch",
  motivationJa:
    "温度とふれた感じを受けとる受容体の発見に対して（アーデム・パタプティアンと2分の1ずつ）",
  living: true,
  hitokoto:
    "トウガラシのからさのもとを使って、熱を感じとる受容体を見つけたアメリカの科学者。高校の物理の先生が野球のボールで物理を教えてくれた。",
  data: [
    ["生まれ", "1955年11月4日、アメリカのニューヨーク"],
    ["受賞", "2021年 ノーベル生理学・医学賞（パタプティアンと2分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア大学サンフランシスコ校（アメリカ）"],
    ["学び", "1984年 カリフォルニア大学バークレー校で博士"],
    ["しごと", "1984年からコロンビア大学で研究、1989年からカリフォルニア大学サンフランシスコ校"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "わたしたちは、あたたかさ、つめたさ、ふれられた感じをすぐに感じとる。でも、神経がどうやって熱や圧力を電気の信号に変えているのかはわかっていなかった。",
      fig: "sense-question",
    },
    {
      title: "どう考えたか",
      body: "1990年代のおわり、ジュリアスは、トウガラシのからさのもと（カプサイシン）を使って、熱を感じとる受容体（TRPV1）を見つけた。2002年ごろには、つめたさを感じる受容体（TRPM8）も見つかった。パタプティアンは、押されると反応する細胞を使い、2010年に圧力を感じとる受容体（PIEZO1、PIEZO2）を発表した。",
      fig: "sense-receptor",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、この発見が、体の位置や動きを感じるしくみ、血圧や呼吸の調整などの理解につながり、長くつづく痛みなどの治療の研究が進められていると書いている。",
      fig: "sense-use",
    },
  ],
  stories: [
    {
      title: "野球のボールで物理",
      body: "高校の物理の先生は、野球のボールが飛ぶ道すじをグラフにして物理を教えてくれた。これが科学の道を考えるきっかけになった。",
    },
    {
      title: "午後はバスケットボール",
      body: "高校は昼ごろに授業が終わったので、バスケットボールをしたり、ニューヨークの町を探検したりした。",
    },
    {
      title: "大リーガーの友だち",
      body: "高校の友だちは、のちに大リーグの選手とコーチになった。",
    },
  ],
  impact: {
    lead: "温度と圧力のセンサーの発見は、感覚のしくみの理解を深めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "熱の受容体",
        value: "1990年代のおわり",
        note: "カプサイシンを使って、熱を感じとる受容体を見つけた。",
        source: {
          label: "NobelPrize.org「Press release（2021年10月4日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2021/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "アーデム・パタプティアン（同じ年に受賞）", href: "/learn/nobel/patapoutian" },
    { label: "アクセルとバック（においのしくみ）", href: "/learn/nobel/axel" },
    { label: "中学理科（刺激と反応）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2021年10月4日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2021/press-release/",
    },
    {
      label: "NobelPrize.org「David Julius – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2021/julius/facts/",
    },
    {
      label: "NobelPrize.org「David Julius – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2021/julius/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
