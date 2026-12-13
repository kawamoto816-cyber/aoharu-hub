import type { NobelLaureate } from "../types";

// トマス・リンダール（2015年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2015年 化学賞の press release、トマス・リンダールの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const LINDAHL: NobelLaureate = {
  id: "lindahl",
  group: "world",
  name: "トマス・リンダール",
  reading: "とます・りんだーる",
  nameEn: "Tomas Lindahl",
  year: 2015,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for mechanistic studies of DNA repair",
  motivationJa:
    "DNA の修復のしくみの研究に対して（ポール・モドリッチ、アジズ・サンジャルと3人で受賞）",
  living: true,
  hitokoto:
    "DNA が思ったよりこわれやすく、それを直すしくみがあることを示したスウェーデン生まれの科学者。10代のころは自転車で野生のランをさがした。",
  data: [
    ["生まれ", "1938年1月28日、スウェーデンのストックホルム"],
    ["受賞", "2015年 ノーベル化学賞（モドリッチ、サンジャルと3分の1ずつ）"],
    ["受賞のときの所属", "フランシス・クリック研究所、クレア・ホール研究所（イギリス）"],
    ["学び", "1967年 カロリンスカ研究所で博士"],
    ["しごと", "プリンストン大学、ロックフェラー大学、1978〜82年 ヨーテボリ大学の教授、1981年からイギリスのクレア・ホール研究所"],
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
      title: "野生のランをさがして",
      body: "10代の夏、ゴットランド島を自転車でまわり、めずらしい野生のランをさがした。",
    },
    {
      title: "ピアノとクラリネット",
      body: "ピアノとクラリネットでジャズやクラシックを楽しんだ。練習は足りなかったが、ベートーベンのソナタはたいてい弾けたという。",
    },
    {
      title: "長いきょりを走る",
      body: "スポーツはとくいではなかったが、長いきょりを走るのが好きだった。",
    },
  ],
  impact: {
    lead: "DNA を直すしくみの解明は、生命を守るしくみの理解を深めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "DNA のこわれやすさ",
        value: "1970年代のはじめ",
        note: "DNA が思っていたよりずっとこわれやすいことを示した。",
        source: {
          label: "NobelPrize.org「Press release（2015年10月7日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2015/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ポール・モドリッチ（同じ年に受賞）", href: "/learn/nobel/modrich" },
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
      label: "NobelPrize.org「Tomas Lindahl – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2015/lindahl/facts/",
    },
    {
      label: "NobelPrize.org「Tomas Lindahl – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2015/lindahl/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
