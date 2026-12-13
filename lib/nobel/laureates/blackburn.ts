import type { NobelLaureate } from "../types";

// エリザベス・ブラックバーン（2009年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2009年 生理学・医学賞の press release、エリザベス・ブラックバーンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// いっしょに受賞したキャロル・グライダーは、facts のページが読めなかったため、ページの作成を保留している。

export const BLACKBURN: NobelLaureate = {
  id: "blackburn",
  group: "world",
  name: "エリザベス・ブラックバーン",
  reading: "えりざべす・ぶらっくばーん",
  nameEn: "Elizabeth H. Blackburn",
  year: 2009,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for the discovery of how chromosomes are protected by telomeres and the enzyme telomerase",
  motivationJa:
    "染色体がテロメアと酵素テロメラーゼによって守られるしくみの発見に対して（キャロル・グライダー、ジャック・ショスタクと3人で受賞）",
  living: true,
  hitokoto:
    "染色体のはしを守る「テロメア」の DNA を見つけたオーストラリア生まれの科学者。子どものころはアリやクラゲを手にとって観察した。",
  data: [
    ["生まれ", "1948年11月26日、オーストラリアのタスマニア州ホバート"],
    ["受賞", "2009年 ノーベル生理学・医学賞（グライダー、ショスタクと3分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア大学サンフランシスコ校（アメリカ）"],
    ["学び", "メルボルン大学（生化学）、1975年 ケンブリッジ大学で博士"],
    ["しごと", "1975〜77年 イェール大学、1979年からカリフォルニア大学バークレー校（1986年 教授）、1990年からカリフォルニア大学サンフランシスコ校"],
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
      title: "アリとクラゲ",
      body: "子どものころ、庭のアリや、海辺のクラゲを手にとって観察した。",
    },
    {
      title: "ガラスびんのオタマジャクシ",
      body: "家でオタマジャクシをガラスびんで育てた。",
    },
  ],
  impact: {
    lead: "テロメアの発見は、細胞の老化やがんの研究を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "テロメアの DNA",
        value: "1980年",
        note: "染色体のはしのテロメアの DNA を見つけた。",
        source: {
          label: "NobelPrize.org「Press release（2009年10月5日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2009/press-release/",
        },
      },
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
    { label: "ジャック・ショスタク（同じ年に受賞）", href: "/learn/nobel/szostak" },
    { label: "バーバラ・マクリントック（染色体の研究）", href: "/learn/nobel/mcclintock" },
    { label: "中学理科（細胞分裂と生物の成長）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2009年10月5日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2009/press-release/",
    },
    {
      label: "NobelPrize.org「Elizabeth H. Blackburn – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2009/blackburn/facts/",
    },
    {
      label: "NobelPrize.org「Elizabeth H. Blackburn – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2009/blackburn/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
