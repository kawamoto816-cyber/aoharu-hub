import type { NobelLaureate } from "../types";

// ジュール・ホフマン（2011年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2011年 生理学・医学賞の press release、ジュール・ホフマンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// biographical に本人の文章がないため、エピソードは press release と facts に書かれている研究のできごとからえらんだ。

export const JHOFFMANN: NobelLaureate = {
  id: "jhoffmann",
  group: "world",
  name: "ジュール・ホフマン",
  reading: "じゅーる・ほふまん",
  nameEn: "Jules A. Hoffmann",
  year: 2011,
  field: "medicine",
  share: 1 / 4,
  motivationEn:
    "for their discoveries concerning the activation of innate immunity",
  motivationJa:
    "自然免疫のスイッチが入るしくみについての発見に対して（ブルース・ボイトラーと4分の1ずつ。残りの2分の1はスタインマン）",
  living: true,
  hitokoto:
    "ショウジョウバエで、病原体から身を守る自然免疫のしくみを明らかにしたルクセンブルク生まれの科学者。",
  data: [
    ["生まれ", "1941年8月2日、ルクセンブルクのエヒタナハ"],
    ["受賞", "2011年 ノーベル生理学・医学賞（ボイトラーと4分の1ずつ）"],
    ["受賞のときの所属", "ストラスブール大学（フランス）"],
    ["学び", "ストラスブール大学（生物学）、1969年 博士"],
    ["しごと", "ドイツのマールブルク大学、1974〜2009年 ストラスブールで研究室を率いる"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "体には2つの守りがある。はじめに病原体と戦う「自然免疫」と、病原体を覚えてねらいうちする「獲得免疫」だ。自然免疫がどうやって病原体に気づくのか、2つの守りがどうつながるのかは、なぞだった。",
      fig: "imm-two",
    },
    {
      title: "どう考えたか",
      body: "1996年、ホフマンはショウジョウバエで、Toll という遺伝子がないと細菌やカビから身を守れないことを見つけた。1998年、ボイトラーはマウスで、よくにた受容体（Toll 様受容体）が細菌の成分を感じとるセンサーであることを示した。1973年、スタインマンは、獲得免疫のスイッチを入れる「樹状細胞」を見つけていた。",
      fig: "imm-sensor",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、この発見が、よりよいワクチン、がんとたたかう免疫の力を高める方法、感染症や炎症の病気の予防や治療などにつながると書いている。",
      fig: "imm-use",
    },
  ],
  stories: [
    {
      title: "ハエで見つけた",
      body: "1996年、ショウジョウバエで、Toll という遺伝子が体を守るのに欠かせないことを見つけた。",
    },
    {
      title: "35年の研究室",
      body: "1974年から2009年まで、ストラスブールで研究室を率いた。",
    },
  ],
  impact: {
    lead: "免疫のスイッチの発見は、ワクチンや治療の研究を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "Toll 遺伝子",
        value: "1996年",
        note: "ショウジョウバエで、Toll 遺伝子が自然免疫に欠かせないことを見つけた。",
        source: {
          label: "NobelPrize.org「Press release（2011年10月3日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2011/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ブルース・ボイトラー（同じ年に受賞）", href: "/learn/nobel/beutler" },
    { label: "ラルフ・スタインマン（同じ年に受賞）", href: "/learn/nobel/steinman" },
    { label: "ロルフ・ツィンカーナーゲル（免疫の研究）", href: "/learn/nobel/zinkernagel" },
    { label: "中学理科（体を守るしくみ）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2011年10月3日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2011/press-release/",
    },
    {
      label: "NobelPrize.org「Jules A. Hoffmann – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2011/hoffmann/facts/",
    },
    {
      label: "NobelPrize.org「Jules A. Hoffmann – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2011/hoffmann/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
