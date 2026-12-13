import type { NobelLaureate } from "../types";

// ジョン・サルストン（2002年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2002年 生理学・医学賞の press release、ジョン・サルストンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const SULSTON: NobelLaureate = {
  id: "sulston",
  group: "world",
  name: "ジョン・サルストン",
  reading: "じょん・さるすとん",
  nameEn: "John E. Sulston",
  year: 2002,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning genetic regulation of organ development and programmed cell death",
  motivationJa:
    "器官ができるしくみと、プログラム細胞死の遺伝子による調節を発見したことに対して（シドニー・ブレナー、ロバート・ホロビッツと3人で受賞）",
  living: false,
  hitokoto:
    "顕微鏡で線虫の細胞が分かれていく道すじをすべてたどったイギリスの科学者。大学では劇の照明も担当した。",
  data: [
    ["生まれ", "1942年3月27日、イギリスのケンブリッジ"],
    ["亡くなった日", "2018年3月6日、イギリスのケンブリッジシャー州ステープルフォード"],
    ["受賞", "2002年 ノーベル生理学・医学賞（ブレナー、ホロビッツと3分の1ずつ）"],
    ["受賞のときの所属", "ウェルカム・トラスト・サンガー研究所（イギリスのケンブリッジ）"],
    ["学び", "1960年からケンブリッジ大学ペンブルック・カレッジ（自然科学）"],
    ["しごと", "ソーク研究所、1969年からMRC分子生物学研究所でブレナーと研究、1992年からサンガー・センター（2000年まで所長）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "わたしたちの体では、1日に1兆個をこえる細胞がつくられ、同じくらいの数の細胞が、決められたしくみで死んでいく（プログラム細胞死）。でも、それを決める遺伝子はわかっていなかった。",
      fig: "worm-cells",
    },
    {
      title: "どう考えたか",
      body: "ブレナーは、体がすきとおった長さ約1ミリの線虫（C. エレガンス）を研究に使うことを考え、1974年に遺伝子の変異をつくる方法を示した。1976年、サルストンは、線虫の細胞が分かれていく道すじをすべてたどった。線虫では1090個の細胞がつくられ、ちょうど131個がプログラム細胞死でとりのぞかれる。",
      fig: "worm-lineage",
    },
    {
      title: "どう確かめられたか",
      body: "1986年、ホロビッツは、細胞死を決める最初の「死の遺伝子」を見つけた。人にも同じような遺伝子がある。ノーベル財団の発表は、この発見が多くの病気のしくみに新しい光を当て、がんの治療などの研究にもつながると書いている。",
      fig: "death-genes",
    },
  ],
  stories: [
    {
      title: "劇の照明",
      body: "大学では、劇場の照明の仕事にとりくんだ。",
    },
    {
      title: "ひとりで山歩き",
      body: "実験の道具をいじるのがすきで、ひとりで丘や山を歩く楽しさも知った。",
    },
  ],
  impact: {
    lead: "線虫を使った研究は、体ができるしくみと細胞死の理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "細胞の系譜",
        value: "1976年",
        note: "線虫の細胞が分かれていく道すじをたどった。",
        source: {
          label: "NobelPrize.org「Press release（2002年10月7日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2002/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "シドニー・ブレナー（同じ年に受賞）", href: "/learn/nobel/brenner" },
    { label: "ロバート・ホロビッツ（同じ年に受賞）", href: "/learn/nobel/horvitz" },
    { label: "中学理科（細胞分裂と生物の成長）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2002年10月7日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2002/press-release/",
    },
    {
      label: "NobelPrize.org「John E. Sulston – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2002/sulston/facts/",
    },
    {
      label: "NobelPrize.org「John E. Sulston – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2002/sulston/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
