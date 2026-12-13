import type { NobelLaureate } from "../types";

// ジャック・ショスタク（2009年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2009年 生理学・医学賞の press release、ジャック・ショスタクの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// いっしょに受賞したキャロル・グライダーは、facts のページが読めなかったため、ページの作成を保留している。

export const SZOSTAK: NobelLaureate = {
  id: "szostak",
  group: "world",
  name: "ジャック・ショスタク",
  reading: "じゃっく・しょすたく",
  nameEn: "Jack W. Szostak",
  year: 2009,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for the discovery of how chromosomes are protected by telomeres and the enzyme telomerase",
  motivationJa:
    "染色体がテロメアと酵素テロメラーゼによって守られるしくみの発見に対して（エリザベス・ブラックバーン、キャロル・グライダーと3人で受賞）",
  living: true,
  hitokoto:
    "ブラックバーンとともに、テロメアが染色体を守ることを酵母で示した科学者。15歳で大学に入学した。",
  data: [
    ["生まれ", "1952年11月9日、イギリスのロンドン"],
    ["受賞", "2009年 ノーベル生理学・医学賞（ブラックバーン、グライダーと3分の1ずつ）"],
    ["受賞のときの所属", "ハーバード大学医学部、マサチューセッツ総合病院、ハワード・ヒューズ医学研究所（アメリカのボストン）"],
    ["学び", "1968年 15歳でマギル大学に入学、1977年 コーネル大学で博士"],
    ["しごと", "シドニー・ファーバーがん研究所、1979年からハーバード大学医学部、1984年からマサチューセッツ総合病院"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "染色体の DNA は、細胞が分かれるたびにコピーされる。でも、そのたびに染色体のはしが少しずつ短くなるはずで、染色体がどう守られているのかはなぞだった。",
      fig: "telo-question",
    },
    {
      title: "どう考えたか",
      body: "1980年、ブラックバーンは染色体のはしの「テロメア」の DNA を見つけ、1982年、ショスタクとともに、テロメアが染色体を守ることを酵母で示した。1984年のクリスマス、グライダーは、テロメアの DNA をつくる酵素「テロメラーゼ」を見つけた。",
      fig: "telo-cap",
    },
    {
      title: "どう確かめられたか",
      body: "テロメアが短くなると、細胞は老化する。がん細胞では、テロメラーゼが強くはたらいていることが多い。ノーベル財団の発表は、この発見ががんや一部の遺伝する病気の新しい治療の考え方につながると書いている。",
      fig: "telo-use",
    },
  ],
  stories: [
    {
      title: "5年生の2次方程式",
      body: "小学5年で2次方程式を習い、目がひらかれる思いがした。",
    },
    {
      title: "地下室の水耕栽培",
      body: "宇宙飛行士が自分で食べ物を育てる話にひかれ、友だちと地下室で小さな水耕栽培の畑をつくった。",
    },
    {
      title: "緑の藻の研究",
      body: "大学で友だちと緑の藻を研究し、藻がホルモンのような物質を出している証拠を見つけた。",
    },
  ],
  impact: {
    lead: "テロメアの発見は、細胞の老化やがんの研究を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "テロメアの役わり",
        value: "1982年",
        note: "テロメアが染色体を守ることを酵母で示した。",
        source: {
          label: "NobelPrize.org「Press release（2009年10月5日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2009/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "エリザベス・ブラックバーン（同じ年に受賞）", href: "/learn/nobel/blackburn" },
    { label: "バーバラ・マクリントック（染色体の研究）", href: "/learn/nobel/mcclintock" },
    { label: "中学理科（細胞分裂と生物の成長）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2009年10月5日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2009/press-release/",
    },
    {
      label: "NobelPrize.org「Jack W. Szostak – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2009/szostak/facts/",
    },
    {
      label: "NobelPrize.org「Jack W. Szostak – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2009/szostak/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
