import type { NobelLaureate } from "../types";

// リチャード・テイラー（1990年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1990年 物理学賞の press release、リチャード・テイラーの facts、biographical）で確かめた（2026-12-13）。戦争、軍備、家族のことは書かない。

export const RETAYLOR: NobelLaureate = {
  id: "retaylor",
  group: "world",
  name: "リチャード・テイラー",
  reading: "りちゃーど・ていらー",
  nameEn: "Richard E. Taylor",
  year: 1990,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for their pioneering investigations concerning deep inelastic scattering of electrons on protons and bound neutrons, which have been of essential importance for the development of the quark model in particle physics",
  motivationJa:
    "電子を陽子や中性子にぶつける先駆的な実験で、クォーク模型の発展にとても大切な役割を果たしたことに対して（ジェローム・フリードマン、ヘンリー・ケンドールと3人で受賞）",
  living: false,
  hitokoto:
    "カナダの小さな町で育ち、スタンフォードの長い加速器で、陽子の中のクォークのしるしを見つけた1人。",
  data: [
    ["生まれ", "1929年11月2日、カナダのアルバータ州メディシンハット"],
    ["亡くなった日", "2018年2月22日、アメリカのカリフォルニア州スタンフォード"],
    ["受賞", "1990年 ノーベル物理学賞（フリードマン、ケンドールと3分の1ずつ）"],
    ["受賞のときの所属", "スタンフォード大学（アメリカ）"],
    ["学び", "アルバータ大学（数学と物理学、修士）、スタンフォード大学の大学院（博士）"],
    ["しごと", "1958〜61年ごろ フランスのパリの研究グループ、1961年ごろからスタンフォード線形加速器センター（1968年 教授）"],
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
      title: "草原の小さな町",
      body: "カナダの草原の小さな町メディシンハットで育った。",
    },
    {
      title: "数学が得意",
      body: "高校ではとびぬけた生徒ではなかったが、すばらしい先生たちのおかげで、数学と理科はよくできた。",
    },
    {
      title: "物理はとても楽しい",
      body: "スタンフォード大学の大学院で、物理学を学ぶことがとても楽しいと感じた。まわりについていくために、いっしょうけんめい勉強した。",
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
        label: "スタンフォード線形加速器センター",
        value: "1961年ごろから",
        note: "加速器の実験の場所を設計し、電子をぶつける実験のグループで研究した。",
        source: {
          label: "NobelPrize.org「Richard E. Taylor – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1990/taylor/biographical/",
        },
      },
    ],
    moneyNote:
      "素粒子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ヘンリー・ケンドール（同じ年に受賞・共同研究）", href: "/learn/nobel/hwkendall" },
    { label: "マレー・ゲルマン（クォークの考え）", href: "/learn/nobel/gellmann" },
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1990年10月17日）」",
      url: "https://www.nobelprize.org/prizes/physics/1990/press-release/",
    },
    {
      label: "NobelPrize.org「Richard E. Taylor – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1990/taylor/facts/",
    },
    {
      label: "NobelPrize.org「Richard E. Taylor – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1990/taylor/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
