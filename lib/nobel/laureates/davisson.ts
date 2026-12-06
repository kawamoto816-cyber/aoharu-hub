import type { NobelLaureate } from "../types";

// クリントン・デヴィッソン（1937年 物理学賞、G・P・トムソンと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1937年の summary）で確かめた（2026-12-05）。
// 戦争中の仕事は書かない。ニッケルの結晶の実験の数字（電圧など）は読んだページにないので書かない。

export const DAVISSON: NobelLaureate = {
  id: "davisson",
  group: "world",
  name: "クリントン・デヴィッソン",
  reading: "くりんとん・でゔぃっそん",
  nameEn: "Clinton Joseph Davisson",
  year: 1937,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for their experimental discovery of the diffraction of electrons by crystals",
  motivationJa:
    "結晶による電子の回折を実験で発見したことに対して（G・P・トムソンと半分ずつ）",
  living: false,
  hitokoto:
    "電子の流れをニッケルの結晶にあてると、波のような「回折」のもようがあらわれることを見つけた人。電子が波としてもふるまうことを、実験で示した。",
  photo: {
    src: "/media/nobel/davisson.jpg",
    width: 280,
    height: 396,
    alt: "めがねの男性の白黒の肖像写真",
    caption: "クリントン・デヴィッソン（1937年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Clinton_Davisson.jpg",
    },
  },
  data: [
    ["生まれ", "1881年10月22日、アメリカのイリノイ州ブルーミントン"],
    ["亡くなった日", "1958年2月1日、アメリカのバージニア州シャーロッツビル"],
    ["受賞", "1937年 ノーベル物理学賞（G・P・トムソンと半分ずつ）"],
    ["受賞のときの所属", "ベル電話研究所（ニューヨーク）"],
    ["学び", "シカゴ大学（1908年 学位）、プリンストン大学（1911年 博士）"],
    [
      "しごと",
      "カーネギー工科大学の講師、のちにベル電話研究所で29年間研究（1946年に退職）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "20世紀のはじめ、エネルギーは決まった量ずつしか伝わらない、という考えから量子物理学が生まれた。では、電子のようなつぶは、波としてもふるまうのだろうか。",
      fig: "davisson-question",
    },
    {
      title: "どう考えたか",
      body: "デヴィッソンは1919年から、電子の回折の発見につながる一連の研究を始めた。はじめはカンズマンと、1924年からはジャーマーといっしょに研究を続けた。",
      fig: "davisson-beam",
    },
    {
      title: "どう確かめられたか",
      body: "1927年、電子の流れをニッケルの結晶にあてると、波が広がるときのような「回折」のもようがあらわれた。電子が波として説明できることを示したのだ。同じころ、G・P・トムソンも別に同じことを示した。",
      fig: "davisson-pattern",
    },
  ],
  stories: [
    {
      title: "ミリカンにみとめられて",
      body: "シカゴ大学で学んでいたとき、ミリカンに強く影響を受けた。お金が足りず大学をはなれたときも、ミリカンのすいせんで大学の助手の仕事につき、学び続けた。",
    },
    {
      title: "先生の家族と結婚",
      body: "プリンストン大学では、O・W・リチャードソンのもとで研究した。1911年、リチャードソンの姉妹のシャーロットと結婚した。",
    },
    {
      title: "会社の研究所で",
      body: "受賞したとき、デヴィッソンは大学ではなく、ベル電話研究所という会社の研究所で研究していた。",
    },
  ],
  impact: {
    lead: "電子の回折の発見は、電子が波としても説明できることを実験で示しました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "電子の回折の発見",
        value: "1927年",
        note: "ニッケルの結晶に電子の流れをあてて見つけた。",
        source: {
          label: "NobelPrize.org「Clinton Davisson – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1937/davisson/facts/",
        },
      },
      {
        label: "ベル電話研究所での研究",
        value: "29年間",
        note: "1946年に退職するまで研究を続けた。",
        source: {
          label: "NobelPrize.org「Clinton Davisson – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1937/davisson/biographical/",
        },
      },
    ],
    moneyNote:
      "電子の回折の発見の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（物理・粒子と波動）", href: "/learn/ko-rika" },
    { label: "ド・ブロイ（電子の波）", href: "/learn/nobel/broglie" },
    { label: "リチャードソン（先生）", href: "/learn/nobel/richardson" },
    { label: "J・J・トムソン（電子の発見）", href: "/learn/nobel/jjthomson" },
    { label: "G・P・トムソン（同じ年の受賞）", href: "/learn/nobel/gpthomson" },
    {
      label: "ショックレー（ベル研究所でトランジスタ）",
      href: "/learn/nobel/shockley",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1937」",
      url: "https://www.nobelprize.org/prizes/physics/1937/summary/",
    },
    {
      label: "NobelPrize.org「Clinton Davisson – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1937/davisson/facts/",
    },
    {
      label: "NobelPrize.org「Clinton Davisson – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1937/davisson/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
