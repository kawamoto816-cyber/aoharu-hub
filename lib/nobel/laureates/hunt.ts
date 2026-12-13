import type { NobelLaureate } from "../types";

// ティム・ハント（2001年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2001年 生理学・医学賞の press release、ティム・ハントの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const HUNT: NobelLaureate = {
  id: "hunt",
  group: "world",
  name: "ティム・ハント",
  reading: "てぃむ・はんと",
  nameEn: "R. Timothy Hunt",
  year: 2001,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries of key regulators of the cell cycle",
  motivationJa:
    "細胞周期を進める大切なしくみを発見したことに対して（リーランド・ハートウェル、ポール・ナースと3人で受賞）",
  living: true,
  hitokoto:
    "細胞周期のギアの役をする「サイクリン」を見つけたイギリスの科学者。学校の花だんに何も育たず、想像の庭を書いたことがある。",
  data: [
    ["生まれ", "1943年2月19日、イギリスのネストン"],
    ["受賞", "2001年 ノーベル生理学・医学賞（ハートウェル、ナースと3分の1ずつ）"],
    ["受賞のときの所属", "イギリス王立がん研究基金（ロンドン）"],
    ["学び", "1961年からケンブリッジ大学クレア・カレッジ（自然科学）、1968年 博士"],
    ["しごと", "1964年からケンブリッジ大学で研究、ニューヨークでも研究、のちにイギリス王立がん研究基金"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "生き物の細胞は、大きくなり、DNA をコピーし、2つに分かれる、という順番（細胞周期）をくり返してふえる。でも、その順番を何が進めているのかはわかっていなかった。",
      fig: "cycle-phases",
    },
    {
      title: "どう考えたか",
      body: "1970年ごろ、ハートウェルは酵母で細胞周期を決める遺伝子を見つけ、「チェックポイント（点検の場所）」という考えを出した。1970年代なかばにナースは CDK という分子をつくる遺伝子を見つけ、1980年代はじめにハントはサイクリンを見つけた。ノーベル財団の発表は、CDK をエンジン、サイクリンをギアにたとえている。",
      fig: "cycle-engine",
    },
    {
      title: "どう確かめられたか",
      body: "1987年、ナースは人にも同じはたらきの遺伝子があることを見つけた。ノーベル財団の発表は、この発見が、がんで染色体のまちがいが起こるしくみの理解や、がんの診断、新しい治療の研究につながると書いている。",
      fig: "cycle-cancer",
    },
  ],
  stories: [
    {
      title: "想像の庭",
      body: "学校の花だんの自分の区画に何も育たず、観察ノートには想像の庭のことを書いた。",
    },
    {
      title: "理科の授業",
      body: "毎週の理科の授業で、生物はわかりやすい教科だと感じた。",
    },
    {
      title: "工場見学",
      body: "工場見学で、髪の毛1本の重さもはかれる天びんを見た。",
    },
  ],
  impact: {
    lead: "細胞周期のしくみの発見は、がんの研究を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "サイクリン",
        value: "1980年代はじめ",
        note: "細胞周期のギアの役をするたんぱく質を見つけた。",
        source: {
          label: "NobelPrize.org「Press release（2001年10月8日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2001/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "リーランド・ハートウェル（同じ年に受賞）", href: "/learn/nobel/hartwell" },
    { label: "ポール・ナース（同じ年に受賞）", href: "/learn/nobel/nurse" },
    { label: "中学理科（細胞分裂と生物の成長）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2001年10月8日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2001/press-release/",
    },
    {
      label: "NobelPrize.org「R. Timothy Hunt – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2001/hunt/facts/",
    },
    {
      label: "NobelPrize.org「R. Timothy Hunt – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2001/hunt/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
