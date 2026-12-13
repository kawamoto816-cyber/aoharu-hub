import type { NobelLaureate } from "../types";

// ポール・モドリッチ（2015年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2015年 化学賞の press release、ポール・モドリッチの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const MODRICH: NobelLaureate = {
  id: "modrich",
  group: "world",
  name: "ポール・モドリッチ",
  reading: "ぽーる・もどりっち",
  nameEn: "Paul Modrich",
  year: 2015,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for mechanistic studies of DNA repair",
  motivationJa:
    "DNA の修復のしくみの研究に対して（トマス・リンダール、アジズ・サンジャルと3人で受賞）",
  living: true,
  hitokoto:
    "DNA をコピーするときのまちがいを直すしくみを明らかにしたアメリカの科学者。研究室でトラの子があずけられたこともある。",
  data: [
    ["生まれ", "1946年6月13日、アメリカのニューメキシコ州ラトン"],
    ["受賞", "2015年 ノーベル化学賞（リンダール、サンジャルと3分の1ずつ）"],
    ["受賞のときの所属", "ハワード・ヒューズ医学研究所、デューク大学医学部（アメリカ）"],
    ["学び", "1964年 マサチューセッツ工科大学に入学、1973年 スタンフォード大学で博士"],
    ["しごと", "1976年からデューク大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "わたしたちの DNA は、毎日、紫外線や体の中の化学反応などで傷ついている。1970年代のはじめ、リンダールは、DNA は思っていたよりずっとこわれやすく、そのままでは生き物がいられないほどだと示した。",
      fig: "dna-damage",
    },
    {
      title: "どう考えたか",
      body: "3人は、細胞が DNA の傷を見張って直すしくみを、分子のレベルで明らかにした。リンダールはこわれた部品を取りかえるしくみ、サンジャルは紫外線による傷を直すしくみ、モドリッチは DNA をコピーするときのまちがいを直すしくみを調べた。",
      fig: "dna-repair",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、コピーのまちがいを直すしくみが、まちがいを約1000分の1にへらしていると書いている。この知識は、新しいがんの治療の開発などに使われうるという。",
      fig: "dna-use",
    },
  ],
  stories: [
    {
      title: "ロッキー山脈の研究所",
      body: "17歳のとき、ロッキー山脈の高い所にある研究所の夏のプログラムに参加し、木の年齢を調べたり、氷河の水をあつめたりした。",
    },
    {
      title: "全国の科学コンテスト",
      body: "高校の科学コンテストの研究で全国大会に出て、ほめられる賞をもらった。",
    },
    {
      title: "研究室のトラの子",
      body: "1979年、生まれたばかりのベンガルトラの子を6か月あずかり、トラの子は研究室の人気者になった。",
    },
  ],
  impact: {
    lead: "DNA を直すしくみの解明は、生命を守るしくみの理解を深めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "まちがいを直すしくみ",
        value: "1989年",
        note: "DNA をコピーするときのまちがいを直すしくみを明らかにした。",
        source: {
          label: "NobelPrize.org「Paul Modrich – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/2015/modrich/facts/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "トマス・リンダール（同じ年に受賞）", href: "/learn/nobel/lindahl" },
    { label: "アジズ・サンジャル（同じ年に受賞）", href: "/learn/nobel/sancar" },
    { label: "アーサー・コーンバーグ（DNA をつくる酵素）", href: "/learn/nobel/kornberg" },
    { label: "中学理科（遺伝の規則性と遺伝子）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2015年10月7日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2015/press-release/",
    },
    {
      label: "NobelPrize.org「Paul Modrich – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2015/modrich/facts/",
    },
    {
      label: "NobelPrize.org「Paul Modrich – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2015/modrich/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
