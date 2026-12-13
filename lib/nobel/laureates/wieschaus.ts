import type { NobelLaureate } from "../types";

// エリック・ヴィーシャウス（1995年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1995年 生理学・医学賞の press release、エリック・ヴィーシャウスの facts、biographical）で確かめた（2026-12-13）。戦争、核実験、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const WIESCHAUS: NobelLaureate = {
  id: "wieschaus",
  group: "world",
  name: "エリック・ヴィーシャウス",
  reading: "えりっく・ゔぃーしゃうす",
  nameEn: "Eric F. Wieschaus",
  year: 1995,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning the genetic control of early embryonic development",
  motivationJa:
    "体ができはじめるころのしくみを、遺伝子がどうコントロールしているかについての発見に対して（エドワード・ルイス、クリスティアーネ・ニュスライン＝フォルハルトと3人で受賞）",
  living: true,
  hitokoto:
    "ニュスライン＝フォルハルトといっしょに、ショウジョウバエの体の節をつくる遺伝子を見つけた人。子どものころは画家になりたかった。",
  data: [
    ["生まれ", "1947年6月8日、アメリカのインディアナ州サウスベンド"],
    ["受賞", "1995年 ノーベル生理学・医学賞（ルイス、ニュスライン＝フォルハルトと3分の1ずつ）"],
    ["受賞のときの所属", "プリンストン大学（アメリカ）"],
    ["学び", "アラバマ州バーミングハムの学校、ノートルダム大学（生物学）、イェール大学の大学院"],
    ["しごと", "スイスのバーゼルとチューリッヒ、1978年からハイデルベルクのヨーロッパ分子生物学研究所、1981年からプリンストン大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1つの受精卵が分かれてふえ、少しずつ心臓や神経などちがう細胞になって、体ができていく。そのしくみは遺伝子が決めていると考えられていたが、どの遺伝子がどうはたらくのかはわかっていなかった。",
      fig: "fly-question",
    },
    {
      title: "どう考えたか",
      body: "1980年ごろ、ニュスライン＝フォルハルトとヴィーシャウスは、ショウジョウバエの遺伝子をたくさんかえて、体の節（体節）のでき方がおかしくなるハエをさがした。そして、体節をつくる15の遺伝子を見つけ、3つのグループに分けた。",
      fig: "fly-segment",
    },
    {
      title: "どう確かめられたか",
      body: "ショウジョウバエでわかったこのしくみは、人をふくむほかの動物にもあてはまる。ノーベル財団の発表は、生まれつきの体の形の異常を理解するのに役立つと書いている。",
      fig: "fly-use",
    },
  ],
  stories: [
    {
      title: "森と小川の生きもの",
      body: "1953年、6歳でアラバマ州にうつり、家の近くの森を探検して、カエルやカメ、ザリガニをつかまえた。",
    },
    {
      title: "画家になりたかった",
      body: "ピアノをひき、本を読んだが、いちばん時間をつかったのは絵をかくことで、画家になるのが夢だった。",
    },
    {
      title: "夏の理科の教室",
      body: "高校の夏休みの理科の教室で、初めて動物の解剖をし、自分の居場所を見つけたと感じた。大学ではハエのえさをつくる仕事で、ショウジョウバエに出会った。",
    },
  ],
  impact: {
    lead: "体づくりの遺伝子の発見は、動物の体ができるしくみの理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "体節をつくる15の遺伝子",
        value: "1980年ごろ",
        note: "ショウジョウバエの体の節をつくる遺伝子を見つけ、3つのグループに分けた。",
        source: {
          label: "NobelPrize.org「Eric F. Wieschaus – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1995/wieschaus/facts/",
        },
      },
      {
        label: "プリンストン大学",
        value: "1981年から",
        note: "プリンストン大学で、遺伝と発生の授業も受けもった。",
        source: {
          label: "NobelPrize.org「Eric F. Wieschaus – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1995/wieschaus/biographical/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "クリスティアーネ・ニュスライン＝フォルハルト（同じ年に受賞・共同研究）", href: "/learn/nobel/nussleinvolhard" },
    { label: "エドワード・ルイス（同じ年に受賞）", href: "/learn/nobel/eblewis" },
    { label: "高校理科（生物・発生と遺伝子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1995年10月9日）」",
      url: "https://www.nobelprize.org/prizes/medicine/1995/press-release/",
    },
    {
      label: "NobelPrize.org「Eric F. Wieschaus – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1995/wieschaus/facts/",
    },
    {
      label: "NobelPrize.org「Eric F. Wieschaus – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1995/wieschaus/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
