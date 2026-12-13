import type { NobelLaureate } from "../types";

// マーティン・エバンズ（2007年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2007年 生理学・医学賞の press release、マーティン・エバンズの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const MJEVANS: NobelLaureate = {
  id: "mjevans",
  group: "world",
  name: "マーティン・エバンズ",
  reading: "まーてぃん・えばんず",
  nameEn: "Martin J. Evans",
  year: 2007,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries of principles for introducing specific gene modifications in mice by the use of embryonic stem cells",
  motivationJa:
    "胚性幹細胞を使って、マウスのねらった遺伝子を変えるしくみを発見したことに対して（マリオ・カペッキ、オリバー・スミシーズと3人で受賞）",
  living: true,
  hitokoto:
    "マウスの初期の胚から、胚性幹細胞（ES 細胞）をとり出して育てたイギリスの科学者。子どものころは野生のランをさがし歩いた。",
  data: [
    ["生まれ", "1941年1月1日、イギリスのストラウド"],
    ["受賞", "2007年 ノーベル生理学・医学賞（カペッキ、スミシーズと3分の1ずつ）"],
    ["受賞のときの所属", "カーディフ大学（イギリス）"],
    ["学び", "ケンブリッジ大学クライスツ・カレッジ、1969年 ロンドン大学ユニバーシティ・カレッジで博士"],
    ["しごと", "ロンドン大学ユニバーシティ・カレッジ、ケンブリッジ大学、1999年からカーディフ大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "遺伝子のはたらきを知るには、その遺伝子を止めたり変えたりした生き物を調べるのがよい。でも、ほ乳類のねらった遺伝子だけを変えることはできなかった。",
      fig: "ko-question",
    },
    {
      title: "どう考えたか",
      body: "カペッキとスミシーズは、入れた DNA が細胞の中の同じ配列と入れかわるしくみ（相同組換え）で、ねらった遺伝子を変えられることを示した。エバンズは1981年、マウスの初期の胚から胚性幹細胞（ES 細胞）をとり出して育てた。1986年までにこれらを組み合わせ、1989年に遺伝子をねらって変えたマウスが初めて報告された。",
      fig: "ko-method",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、1万をこえるマウスの遺伝子がこの方法で調べられ、心臓・血管や神経の病気、糖尿病、がんなど、人の病気のモデルとなるマウスが500種類以上つくられたと書いている。",
      fig: "ko-use",
    },
  ],
  stories: [
    {
      title: "野生のラン",
      body: "8歳ごろから押し花をつくり、ケント州にある野生のランをすべて見つけられるようになった。",
    },
    {
      title: "星の色",
      body: "先生に「今夜、星をよく見てごらん。みんな同じ色ではないよ」と言われた。",
    },
    {
      title: "古い科学の本と水そう",
      body: "古い科学の本が大すきで、家で水そうを育てていた。",
    },
  ],
  impact: {
    lead: "遺伝子をねらって変えたマウスは、医学の研究に欠かせない道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ES 細胞",
        value: "1981年",
        note: "マウスの初期の胚から胚性幹細胞をとり出して育てた。",
        source: {
          label: "NobelPrize.org「Martin J. Evans – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/2007/evans/facts/",
        },
      },
      {
        label: "遺伝子を変えたマウス",
        value: "1989年",
        note: "遺伝子をねらって変えたマウスが初めて報告された。",
        source: {
          label: "NobelPrize.org「Press release（2007年10月8日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2007/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "マリオ・カペッキ（同じ年に受賞）", href: "/learn/nobel/capecchi" },
    { label: "オリバー・スミシーズ（同じ年に受賞）", href: "/learn/nobel/smithies" },
    { label: "中学理科（遺伝の規則性と遺伝子）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2007年10月8日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2007/press-release/",
    },
    {
      label: "NobelPrize.org「Martin J. Evans – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2007/evans/facts/",
    },
    {
      label: "NobelPrize.org「Martin J. Evans – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2007/evans/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
