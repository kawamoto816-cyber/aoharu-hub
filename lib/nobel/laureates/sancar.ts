import type { NobelLaureate } from "../types";

// アジズ・サンジャル（2015年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2015年 化学賞の press release、アジズ・サンジャルの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const SANCAR: NobelLaureate = {
  id: "sancar",
  group: "world",
  name: "アジズ・サンジャル",
  reading: "あじず・さんじゃる",
  nameEn: "Aziz Sancar",
  year: 2015,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for mechanistic studies of DNA repair",
  motivationJa:
    "DNA の修復のしくみの研究に対して（トマス・リンダール、ポール・モドリッチと3人で受賞）",
  living: true,
  hitokoto:
    "紫外線で傷ついた DNA を直すしくみを明らかにしたトルコ生まれの科学者。高校ではサッカーのゴールキーパーだった。",
  data: [
    ["生まれ", "1946年9月8日、トルコのサブル"],
    ["受賞", "2015年 ノーベル化学賞（リンダール、モドリッチと3分の1ずつ）"],
    ["受賞のときの所属", "ノースカロライナ大学チャペルヒル校（アメリカ）"],
    ["学び", "1963年からイスタンブール大学医学部、1977年 テキサス大学ダラス校で博士"],
    ["しごと", "1969〜71年 医師として働く、1977年からイェール大学、1982年からノースカロライナ大学"],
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
      title: "子ヤギを追いかける",
      body: "子どものころ、子ヤギの世話をした。子ヤギは自分より速く走るので、にげた子ヤギをさがして何時間もすごした。",
    },
    {
      title: "ゴールキーパー",
      body: "高校のサッカーチームのゴールキーパーで、大事なシュートを止めて、仲間にかたぐるまされたこともある。",
    },
    {
      title: "アーモンドの花",
      body: "アーモンドの木が花ざかりの果樹園を見て、天国はこんな所にちがいないと思った。",
    },
  ],
  impact: {
    lead: "DNA を直すしくみの解明は、生命を守るしくみの理解を深めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "紫外線の傷を直す",
        value: "1983年",
        note: "紫外線で傷ついた DNA を直すしくみを明らかにした。",
        source: {
          label: "NobelPrize.org「Aziz Sancar – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/2015/sancar/facts/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "トマス・リンダール（同じ年に受賞）", href: "/learn/nobel/lindahl" },
    { label: "ポール・モドリッチ（同じ年に受賞）", href: "/learn/nobel/modrich" },
    { label: "アーサー・コーンバーグ（DNA をつくる酵素）", href: "/learn/nobel/kornberg" },
    { label: "中学理科（遺伝の規則性と遺伝子）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2015年10月7日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2015/press-release/",
    },
    {
      label: "NobelPrize.org「Aziz Sancar – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2015/sancar/facts/",
    },
    {
      label: "NobelPrize.org「Aziz Sancar – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2015/sancar/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
