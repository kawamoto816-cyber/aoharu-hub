import type { NobelLaureate } from "../types";

// オリバー・スミシーズ（2007年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2007年 生理学・医学賞の press release、オリバー・スミシーズの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const SMITHIES: NobelLaureate = {
  id: "smithies",
  group: "world",
  name: "オリバー・スミシーズ",
  reading: "おりばー・すみしーず",
  nameEn: "Oliver Smithies",
  year: 2007,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries of principles for introducing specific gene modifications in mice by the use of embryonic stem cells",
  motivationJa:
    "胚性幹細胞を使って、マウスのねらった遺伝子を変えるしくみを発見したことに対して（マリオ・カペッキ、マーティン・エバンズと3人で受賞）",
  living: false,
  hitokoto:
    "ねらった遺伝子を変える方法を、カペッキとは別に示したイギリス生まれの科学者。子どものころ「発明家」になりたかった。飛行機のパイロットでもあった。",
  data: [
    ["生まれ", "1925年6月23日、イギリスのハリファックス"],
    ["亡くなった日", "2017年1月10日、アメリカのノースカロライナ州チャペルヒル"],
    ["受賞", "2007年 ノーベル生理学・医学賞（カペッキ、エバンズと3分の1ずつ）"],
    ["受賞のときの所属", "ノースカロライナ大学チャペルヒル校（アメリカ）"],
    ["学び", "オックスフォード大学ベリオール・カレッジ、1951年 同大学で生化学の博士"],
    ["しごと", "ウィスコンシン大学、カナダのトロント、1960年からウィスコンシン大学、その後ノースカロライナ大学チャペルヒル校"],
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
      title: "発明家になりたい",
      body: "子どものころ、発明家が出てくるマンガを読んで「発明家になりたい」と思った。まだ「科学者」ということばを知らなかった。",
    },
    {
      title: "空を飛ぶ",
      body: "グライダーや飛行機の操縦をおぼえ、4000時間以上も飛んだ。",
    },
    {
      title: "合唱",
      body: "子どものころから合唱で歌い、大学でも合唱団に入った。",
    },
  ],
  impact: {
    lead: "遺伝子をねらって変えたマウスは、医学の研究に欠かせない道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "遺伝子をねらって変える",
        value: "1980年代",
        note: "病気の原因の遺伝子をねらって変えられることを示した。",
        source: {
          label: "NobelPrize.org「Oliver Smithies – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/2007/smithies/facts/",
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
    { label: "マーティン・エバンズ（同じ年に受賞）", href: "/learn/nobel/mjevans" },
    { label: "中学理科（遺伝の規則性と遺伝子）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2007年10月8日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2007/press-release/",
    },
    {
      label: "NobelPrize.org「Oliver Smithies – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2007/smithies/facts/",
    },
    {
      label: "NobelPrize.org「Oliver Smithies – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2007/smithies/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
