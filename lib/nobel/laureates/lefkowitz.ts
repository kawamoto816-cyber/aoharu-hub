import type { NobelLaureate } from "../types";

// ロバート・レフコウィッツ（2012年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2012年 化学賞の press release、ロバート・レフコウィッツの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const LEFKOWITZ: NobelLaureate = {
  id: "lefkowitz",
  group: "world",
  name: "ロバート・レフコウィッツ",
  reading: "ろばーと・れふこうぃっつ",
  nameEn: "Robert J. Lefkowitz",
  year: 2012,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for studies of G-protein-coupled receptors",
  motivationJa:
    "G たんぱく質共役受容体の研究に対して（ブライアン・コビルカと2分の1ずつ）",
  living: true,
  hitokoto:
    "目印をつけた物質で、アドレナリンを受けとる受容体を見つけたアメリカの医学者。子どものころは図書館の本を読みふけった。",
  data: [
    ["生まれ", "1943年4月15日、アメリカのニューヨーク"],
    ["受賞", "2012年 ノーベル化学賞（コビルカと2分の1ずつ）"],
    ["受賞のときの所属", "ハワード・ヒューズ医学研究所、デューク大学医療センター（アメリカ）"],
    ["学び", "1956〜59年 ブロンクス科学高校、1962年 コロンビア大学、1966年 同大学で医学の学位"],
    ["しごと", "1968〜70年 アメリカ国立衛生研究所、1970〜73年 マサチューセッツ総合病院、1973年からデューク大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "体の細胞は、表面の「受容体」で、ホルモンなどの合図を受けとる。たとえばアドレナリンは心臓を速く動かすが、その合図を受けとる受容体は長いあいだ見つかっていなかった。",
      fig: "gpcr-question",
    },
    {
      title: "どう考えたか",
      body: "1968年から、レフコウィッツは目印をつけた物質を使って、アドレナリンの受容体を見つけた。1980年代、コビルカはその遺伝子をとり出し、にたつくりの受容体がたくさんある大きな仲間（G たんぱく質共役受容体）だとわかった。2011年には、はたらいている受容体の立体の像も写しとられた。",
      fig: "gpcr-found",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、この受容体をつくる遺伝子が約1000あり、くすりの約半分がこの受容体を通してはたらくと書いている。",
      fig: "gpcr-drugs",
    },
  ],
  stories: [
    {
      title: "図書館の6さつ",
      body: "図書館で一度に借りられるいちばん多い6さつを借り、1日じゅう読んでいたいほど本が大すきだった。",
    },
    {
      title: "おもちゃの顕微鏡",
      body: "おもちゃの顕微鏡で、髪の毛や虫の体を見た。",
    },
    {
      title: "ヤンキースのファン",
      body: "野球のヤンキースの大ファンで、1950年代はじめの打順や背番号をいまも言える。",
    },
  ],
  impact: {
    lead: "細胞の受容体の研究は、くすりのはたらきを理解する土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "受容体をさがす",
        value: "1968年から",
        note: "目印をつけた物質で、アドレナリンの受容体を見つけた。",
        source: {
          label: "NobelPrize.org「Press release（2012年10月10日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2012/press-release/",
        },
      },
      {
        label: "くすりの約半分",
        value: "現在",
        note: "くすりの約半分が、この受容体を通してはたらく。",
        source: {
          label: "NobelPrize.org「Press release（2012年10月10日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2012/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ブライアン・コビルカ（同じ年に受賞）", href: "/learn/nobel/kobilka" },
    { label: "アール・サザランド（ホルモンのはたらき）", href: "/learn/nobel/sutherland" },
    { label: "中学理科（刺激と反応）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2012年10月10日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2012/press-release/",
    },
    {
      label: "NobelPrize.org「Robert J. Lefkowitz – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2012/lefkowitz/facts/",
    },
    {
      label: "NobelPrize.org「Robert J. Lefkowitz – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2012/lefkowitz/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
