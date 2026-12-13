import type { NobelLaureate } from "../types";

// マリオ・カペッキ（2007年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2007年 生理学・医学賞の press release、マリオ・カペッキの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const CAPECCHI: NobelLaureate = {
  id: "capecchi",
  group: "world",
  name: "マリオ・カペッキ",
  reading: "まりお・かぺっき",
  nameEn: "Mario R. Capecchi",
  year: 2007,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries of principles for introducing specific gene modifications in mice by the use of embryonic stem cells",
  motivationJa:
    "胚性幹細胞を使って、マウスのねらった遺伝子を変えるしくみを発見したことに対して（マーティン・エバンズ、オリバー・スミシーズと3人で受賞）",
  living: true,
  hitokoto:
    "ねらった遺伝子を入れかえる方法で、遺伝子を変えたマウスをつくる道をひらいたイタリア生まれの科学者。新しい国の小学校では大きな絵をかいてクラスにとけこんだ。",
  data: [
    ["生まれ", "1937年10月6日、イタリアのヴェローナ"],
    ["受賞", "2007年 ノーベル生理学・医学賞（エバンズ、スミシーズと3分の1ずつ）"],
    ["受賞のときの所属", "ユタ大学、ハワード・ヒューズ医学研究所（アメリカ）"],
    ["学び", "アンティオーク大学、1967年 ハーバード大学で生物物理学の博士"],
    ["しごと", "ハーバード大学医学部、その後ユタ大学"],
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
      title: "大きな絵",
      body: "小学3年で新しい国の学校に入り、オランダを学ぶクラスのために、チューリップや風車の大きな壁画をかいた。ことばがなくてもみんなとつながれた。",
    },
    {
      title: "レスリング",
      body: "高校では、フットボールやサッカー、野球、レスリングの選手で、とくにレスリングがとくいだった。",
    },
    {
      title: "3か月ごとに新しい町",
      body: "大学では、3か月ごとに町をかえて研究所で働くプログラムに参加した。",
    },
  ],
  impact: {
    lead: "遺伝子をねらって変えたマウスは、医学の研究に欠かせない道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ねらった遺伝子を変える",
        value: "1980年代",
        note: "入れた DNA が細胞の中の同じ配列と入れかわることを示した。",
        source: {
          label: "NobelPrize.org「Mario R. Capecchi – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/2007/capecchi/facts/",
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
    { label: "マーティン・エバンズ（同じ年に受賞）", href: "/learn/nobel/mjevans" },
    { label: "オリバー・スミシーズ（同じ年に受賞）", href: "/learn/nobel/smithies" },
    { label: "中学理科（遺伝の規則性と遺伝子）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2007年10月8日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2007/press-release/",
    },
    {
      label: "NobelPrize.org「Mario R. Capecchi – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2007/capecchi/facts/",
    },
    {
      label: "NobelPrize.org「Mario R. Capecchi – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2007/capecchi/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
