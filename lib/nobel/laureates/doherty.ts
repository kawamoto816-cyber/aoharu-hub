import type { NobelLaureate } from "../types";

// ピーター・ドハーティ（1996年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1996年 生理学・医学賞の press release、ピーター・ドハーティの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const DOHERTY: NobelLaureate = {
  id: "doherty",
  group: "world",
  name: "ピーター・ドハーティ",
  reading: "ぴーたー・どはーてぃ",
  nameEn: "Peter C. Doherty",
  year: 1996,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries concerning the specificity of the cell mediated immune defence",
  motivationJa:
    "細胞による免疫が、相手を見分けるしくみについての発見に対して（ロルフ・ツィンカーナーゲルと2分の1ずつ）",
  living: true,
  hitokoto:
    "もとは獣医さん。免疫の細胞がウイルスに感染した細胞を見分けるしくみを、ツィンカーナーゲルといっしょに見つけた。",
  data: [
    ["生まれ", "1940年10月15日、オーストラリアのブリスベン"],
    ["受賞", "1996年 ノーベル生理学・医学賞（ツィンカーナーゲルと2分の1ずつ）"],
    ["受賞のときの所属", "セント・ジュード小児研究病院（アメリカのメンフィス）"],
    ["学び", "ブリスベンの公立学校、クイーンズランド大学（獣医学）、エディンバラ大学医学部の大学院"],
    ["しごと", "オーストラリアの獣医官、1967年からエディンバラの研究所、1971年からキャンベラのジョン・カーティン医学研究所、1975年 アメリカのウィスター研究所、のちにセント・ジュード小児研究病院"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ウイルスに感染した細胞は、免疫の細胞（キラーT細胞）にこわされる。でも、T細胞がどうやって、感染した細胞を見分けているのかはわかっていなかった。",
      fig: "tcell-question",
    },
    {
      title: "どう考えたか",
      body: "1973〜75年、オーストラリアのキャンベラで、ドハーティとツィンカーナーゲルはネズミを調べた。キラーT細胞は、ウイルスの目じるしと、その体の細胞の目じるし（組織適合抗原）の両方を見分けたときだけ、感染した細胞をこわすことを見つけた。",
      fig: "tcell-both",
    },
    {
      title: "どう確かめられたか",
      body: "「自分」と「よそもの」の両方を同時に見分けるというこの発見は、免疫のしくみの理解を大きく進めた。ノーベル財団の発表は、よりよいワクチンづくりや、リウマチや糖尿病などの病気の理解にも役立つと書いている。",
      fig: "tcell-use",
    },
  ],
  stories: [
    {
      title: "手づくりのカヌー",
      body: "10代のころ、カヌーや写真の引きのばし機、暗室を自分でつくった。大工仕事もおぼえた。",
    },
    {
      title: "牛やヒツジの牧場で",
      body: "獣医学の学生のころ、長い休みには牛やヒツジの牧場ではたらき、大きな動物の世話を楽しんだ。",
    },
    {
      title: "本とスポーツ",
      body: "日にやけやすかったので、本をたくさん読んだ。テニスやオーストラリアン・フットボールもした。",
    },
  ],
  impact: {
    lead: "T細胞が相手を見分けるしくみがわかり、ワクチンや病気の研究が進みました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "2つの目じるしを見分ける",
        value: "1973年",
        note: "キラーT細胞が、ウイルスと自分の細胞の目じるしの両方を見分けることを示した。",
        source: {
          label: "NobelPrize.org「Peter C. Doherty – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1996/doherty/facts/",
        },
      },
      {
        label: "ワクチンづくりへ",
        value: "これからの使いみち",
        note: "ノーベル財団の発表は、よりよいワクチンづくりに役立つと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1996年）」",
          url: "https://www.nobelprize.org/prizes/medicine/1996/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ロルフ・ツィンカーナーゲル（同じ年に受賞・共同研究）", href: "/learn/nobel/zinkernagel" },
    { label: "ジャン・ドーセ（組織適合抗原 HLA）", href: "/learn/nobel/dausset" },
    { label: "高校理科（生物・免疫）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1996年）」",
      url: "https://www.nobelprize.org/prizes/medicine/1996/press-release/",
    },
    {
      label: "NobelPrize.org「Peter C. Doherty – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1996/doherty/facts/",
    },
    {
      label: "NobelPrize.org「Peter C. Doherty – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1996/doherty/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
