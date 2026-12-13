import type { NobelLaureate } from "../types";

// ジョセフ・マレー（1990年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1990年 生理学・医学賞の press release、ジョセフ・マレーの facts、biographical）で確かめた（2026-12-13）。戦争、軍備、家族のことは書かない。

export const JMURRAY: NobelLaureate = {
  id: "jmurray",
  group: "world",
  name: "ジョセフ・マレー",
  reading: "じょせふ・まれー",
  nameEn: "Joseph E. Murray",
  year: 1990,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries concerning organ and cell transplantation in the treatment of human disease",
  motivationJa:
    "病気の治療のための、臓器や細胞の移植についての発見に対して（E・ドナル・トーマスと2分の1ずつ）",
  living: false,
  hitokoto:
    "1954年に、ふたごのあいだで初めて腎臓の移植に成功し、臓器移植の道をひらいた外科医。",
  data: [
    ["生まれ", "1919年4月1日、アメリカのマサチューセッツ州ミルフォード"],
    ["亡くなった日", "2012年11月26日、アメリカのマサチューセッツ州ボストン"],
    ["受賞", "1990年 ノーベル生理学・医学賞（トーマスと2分の1ずつ）"],
    ["受賞のときの所属", "ブリガム・アンド・ウィメンズ病院（アメリカのボストン）"],
    ["学び", "ホーリー・クロス大学（ラテン語、ギリシャ語、哲学、英語）、ハーバード大学医学部"],
    ["しごと", "ボストンのピーター・ベント・ブリガム病院の外科医"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "腎臓などの臓器がはたらかなくなると、ふつうにくらすことはできない。でも、ほかの人の臓器を移しても、体の免疫が「よそもの」として追い出してしまうため、移植はむずかしいと考えられていた。",
      fig: "tx-reject",
    },
    {
      title: "どう考えたか",
      body: "1954年、マレーは、遺伝子がまったく同じふたごのあいだで、初めて腎臓の移植に成功した。そのあと、免疫のはたらきをおさえるくすりを使って、拒絶をふせぐ方法を進め、亡くなった人からの腎臓の移植にも道をひらいた。",
      fig: "tx-kidney",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、腎臓の移植が受賞のころには約80%うまくいくようになり、骨髄の移植で白血病などの病気が治せるようになったと書いている。",
      fig: "tx-use",
    },
  ],
  stories: [
    {
      title: "ずっと外科医になりたかった",
      body: "おぼえているかぎり昔から、外科医になりたいと思っていた。",
    },
    {
      title: "周期表にわくわく",
      body: "高校2年の化学の授業で、元素の周期表にわくわくし、自然科学を学びたいと思った。",
    },
    {
      title: "文学も学んだ大学",
      body: "大学では、ラテン語やギリシャ語、哲学、英語を中心に学んだ。",
    },
  ],
  impact: {
    lead: "臓器や骨髄の移植は、たくさんの人の命を救う治療になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ふたごの腎臓の移植",
        value: "1954年",
        note: "遺伝子が同じふたごのあいだで、初めて腎臓の移植に成功した。",
        source: {
          label: "NobelPrize.org「Joseph E. Murray – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1990/murray/facts/",
        },
      },
      {
        label: "腎臓の移植の成功",
        value: "約80%",
        note: "ノーベル財団の発表は、受賞のころには腎臓の移植の約80%がうまくいっていると書いている。",
        source: {
          label: "NobelPrize.org「Press release（1990年）」",
          url: "https://www.nobelprize.org/prizes/medicine/1990/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "E・ドナル・トーマス（同じ年に受賞）", href: "/learn/nobel/edthomas" },
    { label: "ジャン・ドーセ（移植の型 HLA）", href: "/learn/nobel/dausset" },
    { label: "中学理科（体のつくりとはたらき）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1990年）」",
      url: "https://www.nobelprize.org/prizes/medicine/1990/press-release/",
    },
    {
      label: "NobelPrize.org「Joseph E. Murray – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1990/murray/facts/",
    },
    {
      label: "NobelPrize.org「Joseph E. Murray – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1990/murray/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
