import type { NobelLaureate } from "../types";

// クリスティアーネ・ニュスライン＝フォルハルト（1995年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1995年 生理学・医学賞の press release、クリスティアーネ・ニュスライン＝フォルハルトの facts、biographical）で確かめた（2026-12-13）。戦争、核実験、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// 生まれた場所は facts の見出し（マクデブルク）と本文（ハイロートスベルゲ）でちがうので、見出しのほうを書いた。

export const NUSSLEINVOLHARD: NobelLaureate = {
  id: "nussleinvolhard",
  group: "world",
  name: "クリスティアーネ・ニュスライン＝フォルハルト",
  reading: "くりすてぃあーね・にゅすらいん＝ふぉるはると",
  nameEn: "Christiane Nüsslein-Volhard",
  year: 1995,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning the genetic control of early embryonic development",
  motivationJa:
    "体ができはじめるころのしくみを、遺伝子がどうコントロールしているかについての発見に対して（エドワード・ルイス、エリック・ヴィーシャウスと3人で受賞）",
  living: true,
  hitokoto:
    "ヴィーシャウスといっしょに、ショウジョウバエの体の節をつくる15の遺伝子を見つけた人。12歳で生物学者になると決めていた。",
  data: [
    ["生まれ", "1942年10月20日、ドイツのマクデブルク"],
    ["受賞", "1995年 ノーベル生理学・医学賞（ルイス、ヴィーシャウスと3分の1ずつ）"],
    ["受賞のときの所属", "マックス・プランク発生生物学研究所（ドイツのテュービンゲン）"],
    ["学び", "フランクフルト大学（生物学）、1964年からテュービンゲン大学（1969年 生化学の学位、1973年 博士）"],
    ["しごと", "1975年 スイスのバーゼル、1978〜80年 ハイデルベルクのヨーロッパ分子生物学研究所、1985年からマックス・プランク発生生物学研究所の部長"],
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
      title: "12歳で生物学者に",
      body: "12歳までに生物学者になると決めていた。動物をかい、本でたくさんのことを学んだ。",
    },
    {
      title: "動物のことば",
      body: "1962年ごろ、高校の卒業のお祝いで「動物のことばについて」というスピーチをした。",
    },
    {
      title: "テュービンゲンの小さな部屋",
      body: "1964年、新しい生化学のコースのためにテュービンゲンにうつり、冷たい水しか出ない小さな部屋でくらした。",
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
          label: "NobelPrize.org「Christiane Nüsslein-Volhard – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1995/nusslein-volhard/facts/",
        },
      },
      {
        label: "1980年の論文",
        value: "科学雑誌で発表",
        note: "ノーベル財団の発表は、1980年の秋に結果が発表されたと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1995年10月9日）」",
          url: "https://www.nobelprize.org/prizes/medicine/1995/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "エリック・ヴィーシャウス（同じ年に受賞・共同研究）", href: "/learn/nobel/wieschaus" },
    { label: "エドワード・ルイス（同じ年に受賞）", href: "/learn/nobel/eblewis" },
    { label: "高校理科（生物・発生と遺伝子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1995年10月9日）」",
      url: "https://www.nobelprize.org/prizes/medicine/1995/press-release/",
    },
    {
      label: "NobelPrize.org「Christiane Nüsslein-Volhard – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1995/nusslein-volhard/facts/",
    },
    {
      label: "NobelPrize.org「Christiane Nüsslein-Volhard – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1995/nusslein-volhard/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
