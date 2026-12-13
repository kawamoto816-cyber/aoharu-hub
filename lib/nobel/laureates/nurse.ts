import type { NobelLaureate } from "../types";

// ポール・ナース（2001年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2001年 生理学・医学賞の press release、ポール・ナースの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const NURSE: NobelLaureate = {
  id: "nurse",
  group: "world",
  name: "ポール・ナース",
  reading: "ぽーる・なーす",
  nameEn: "Paul M. Nurse",
  year: 2001,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries of key regulators of the cell cycle",
  motivationJa:
    "細胞周期を進める大切なしくみを発見したことに対して（リーランド・ハートウェル、ティム・ハントと3人で受賞）",
  living: true,
  hitokoto:
    "酵母で細胞周期のエンジンにあたる CDK の遺伝子を見つけ、人にも同じ遺伝子があることを示したイギリスの科学者。星を見るのが趣味。",
  data: [
    ["生まれ", "1949年1月25日、イギリスのノリッジ"],
    ["受賞", "2001年 ノーベル生理学・医学賞（ハートウェル、ハントと3分の1ずつ）"],
    ["受賞のときの所属", "イギリス王立がん研究基金（ロンドン）"],
    ["学び", "1967年からバーミンガム大学（生物学）、イースト・アングリア大学で博士"],
    ["しごと", "エディンバラ大学、サセックス大学、1984年からイギリス王立がん研究基金、1988年からオックスフォード大学、1993年からふたたびイギリス王立がん研究基金"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "生き物の細胞は、大きくなり、DNA をコピーし、2つに分かれる、という順番（細胞周期）をくり返してふえる。でも、その順番を何が進めているのかはわかっていなかった。",
      fig: "cycle-phases",
    },
    {
      title: "どう考えたか",
      body: "1970年ごろ、ハートウェルは酵母で細胞周期を決める遺伝子を見つけ、「チェックポイント（点検の場所）」という考えを出した。1970年代なかばにナースは CDK という分子をつくる遺伝子を見つけ、1980年代はじめにハントはサイクリンを見つけた。ノーベル財団の発表は、CDK をエンジン、サイクリンをギアにたとえている。",
      fig: "cycle-engine",
    },
    {
      title: "どう確かめられたか",
      body: "1987年、ナースは人にも同じはたらきの遺伝子があることを見つけた。ノーベル財団の発表は、この発見が、がんで染色体のまちがいが起こるしくみの理解や、がんの診断、新しい治療の研究につながると書いている。",
      fig: "cycle-cancer",
    },
  ],
  stories: [
    {
      title: "日かげの葉っぱ",
      body: "学校へ歩くとちゅう、日かげの葉が日なたの葉より大きいのはなぜだろうと考えた。",
    },
    {
      title: "空をわたる人工衛星",
      body: "ロンドンの空をわたる人工衛星を見て、天文学がすきになった。いまも望遠鏡で星を見ている。",
    },
    {
      title: "グライダー",
      body: "のちに、グライダーで空を飛ぶことも始めた。",
    },
  ],
  impact: {
    lead: "細胞周期のしくみの発見は、がんの研究を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "CDK の遺伝子",
        value: "1970年代なかば",
        note: "酵母で細胞周期のエンジンにあたる CDK の遺伝子を見つけた。",
        source: {
          label: "NobelPrize.org「Press release（2001年10月8日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2001/press-release/",
        },
      },
      {
        label: "人の CDK",
        value: "1987年",
        note: "人にも同じはたらきの遺伝子があることを見つけた。",
        source: {
          label: "NobelPrize.org「Press release（2001年10月8日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2001/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "リーランド・ハートウェル（同じ年に受賞）", href: "/learn/nobel/hartwell" },
    { label: "ティム・ハント（同じ年に受賞）", href: "/learn/nobel/hunt" },
    { label: "中学理科（細胞分裂と生物の成長）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2001年10月8日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2001/press-release/",
    },
    {
      label: "NobelPrize.org「Paul M. Nurse – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2001/nurse/facts/",
    },
    {
      label: "NobelPrize.org「Paul M. Nurse – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2001/nurse/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
