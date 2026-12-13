import type { NobelLaureate } from "../types";

// ヘンリー・ケンドール（1990年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1990年 物理学賞の press release、ヘンリー・ケンドールの facts、biographical）で確かめた（2026-12-13）。戦争、軍備、家族のことは書かない。

export const HWKENDALL: NobelLaureate = {
  id: "hwkendall",
  group: "world",
  name: "ヘンリー・ケンドール",
  reading: "へんりー・けんどーる",
  nameEn: "Henry W. Kendall",
  year: 1990,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for their pioneering investigations concerning deep inelastic scattering of electrons on protons and bound neutrons, which have been of essential importance for the development of the quark model in particle physics",
  motivationJa:
    "電子を陽子や中性子にぶつける先駆的な実験で、クォーク模型の発展にとても大切な役割を果たしたことに対して（ジェローム・フリードマン、リチャード・テイラーと3人で受賞）",
  living: false,
  hitokoto:
    "電子を陽子にぶつける実験で、陽子の中にクォークがあることを示した1人。海にもぐったり山に登ったりするのも大すき。",
  data: [
    ["生まれ", "1926年12月9日、アメリカのマサチューセッツ州ボストン"],
    ["亡くなった日", "1999年2月15日、アメリカのフロリダ州ワクラスプリングス州立公園"],
    ["受賞", "1990年 ノーベル物理学賞（フリードマン、テイラーと3分の1ずつ）"],
    ["受賞のときの所属", "マサチューセッツ工科大学（アメリカのケンブリッジ）"],
    ["学び", "1946年からアマースト大学（数学）、1950年からマサチューセッツ工科大学の大学院（博士）"],
    ["しごと", "スタンフォード大学のホフスタッターのグループで約5年、1961年ごろからマサチューセッツ工科大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子の中心にある陽子や中性子は、それ以上分けられない粒子なのだろうか。1960年代のはじめ、陽子や中性子はもっと小さな「クォーク」でできているという考えが出されていたが、たしかめられていなかった。",
      fig: "dis-question",
    },
    {
      title: "どう考えたか",
      body: "1960年代の終わりから70年代のはじめ、3人は、アメリカのスタンフォードにある長さ約3キロメートルの加速器で、速い電子を陽子や中性子にぶつけた。すると、電子が思っていたよりずっと多く、大きな角度ではね返された。",
      fig: "dis-scatter",
    },
    {
      title: "どう確かめられたか",
      body: "これは、陽子や中性子の中に、もっと小さなつぶがあるしるしだった。クォークがあることを示す初めての証拠になった。ノーベル財団の発表は、わたしたちの体もふくめ、物質の99%以上がクォークとそれをつなぐグルーオンでできていると書いている。",
      fig: "dis-quark",
    },
  ],
  stories: [
    {
      title: "せん水の会社と本",
      body: "大学の夏休みに、友だちと小さなせん水とひきあげの仕事をし、あさい海のせん水と水中写真の本を2冊書いた。",
    },
    {
      title: "山登り",
      body: "スタンフォードにいたころ、岩登りや山登りを始め、南アメリカのアンデス山脈の登山にもさそわれた。",
    },
    {
      title: "写真をもって世界へ",
      body: "のちに、ヒマラヤや北極への旅にもでかけ、写真をとった。",
    },
  ],
  impact: {
    lead: "陽子の中を見る実験は、物質のもとになる粒子の理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "クォークの初めての証拠",
        value: "1960年代の終わり〜70年代のはじめ",
        note: "電子を陽子や中性子にぶつけて、中に小さな粒子があることを示した。",
        source: {
          label: "NobelPrize.org「Press release（1990年10月17日）」",
          url: "https://www.nobelprize.org/prizes/physics/1990/press-release/",
        },
      },
      {
        label: "電子をぶつける実験",
        value: "約3キロメートルの加速器",
        note: "スタンフォードの長い加速器で、電子を陽子にぶつける実験をおこなった。",
        source: {
          label: "NobelPrize.org「Henry W. Kendall – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1990/kendall/facts/",
        },
      },
    ],
    moneyNote:
      "素粒子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "リチャード・テイラー（同じ年に受賞・共同研究）", href: "/learn/nobel/retaylor" },
    { label: "ロバート・ホフスタッター（スタンフォードで研究した）", href: "/learn/nobel/hofstadter" },
    { label: "マレー・ゲルマン（クォークの考え）", href: "/learn/nobel/gellmann" },
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1990年10月17日）」",
      url: "https://www.nobelprize.org/prizes/physics/1990/press-release/",
    },
    {
      label: "NobelPrize.org「Henry W. Kendall – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1990/kendall/facts/",
    },
    {
      label: "NobelPrize.org「Henry W. Kendall – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1990/kendall/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
