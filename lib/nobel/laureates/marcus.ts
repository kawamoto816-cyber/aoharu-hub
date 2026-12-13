import type { NobelLaureate } from "../types";

// ルドルフ・マーカス（1992年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1992年 化学賞の press release、ルドルフ・マーカスの facts、biographical）で確かめた（2026-12-13）。戦争、迫害、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const MARCUS: NobelLaureate = {
  id: "marcus",
  group: "world",
  name: "ルドルフ・マーカス",
  reading: "るどるふ・まーかす",
  nameEn: "Rudolph A. Marcus",
  year: 1992,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his contributions to the theory of electron transfer reactions in chemical systems",
  motivationJa:
    "化学反応で電子がうつる反応の理論への貢献に対して（単独受賞）",
  living: true,
  hitokoto:
    "液体の中で、電子が分子から分子へとびうつる速さを計算できる理論をつくった化学者。",
  data: [
    ["生まれ", "1923年7月21日、カナダのモントリオール"],
    ["受賞", "1992年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "カリフォルニア工科大学（アメリカのパサデナ）"],
    ["学び", "モントリオールのバロン・ビング高校、マギル大学（化学、1946年 博士）"],
    ["しごと", "1949年 ノースカロライナ大学、1950年代 ブルックリン工科大学、1964年 イリノイ大学、1978年からカリフォルニア工科大学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "分子から分子へ電子がうつる反応は、金属のさびや光合成など、いろいろなところでおきている。でも、液体の中で電子がうつる速さを、どう計算すればよいのかわかっていなかった。",
      fig: "et-question",
    },
    {
      title: "どう考えたか",
      body: "1956年から65年にかけて、マーカスは、電子がうつるには、まわりの分子や液体の形やエネルギーが少しかわる必要がある、と考えた。そのエネルギーのかわり方から、反応の速さを計算できる理論をつくった。",
      fig: "et-theory",
    },
    {
      title: "どう確かめられたか",
      body: "理論は、反応をおし進める力が大きすぎると、かえって反応がおそくなる（逆転領域）ことも予言した。はじめは疑われたが、1980年代の終わりに確かめられた。ノーベル財団の発表は、光合成やさび、電気を通すプラスチックの理解などに役立つと書いている。",
      fig: "et-inverted",
    },
  ],
  stories: [
    {
      title: "化学の実験セット",
      body: "高校のはじめのころ、家で化学の実験セットを使い、数学のつぎに化学に心をひかれた。",
    },
    {
      title: "チャンスをくれた先生",
      body: "1949年、ノースカロライナ大学のライス先生のもとで、反応の速さの理論の研究を始めた。",
    },
    {
      title: "天文学の図書館",
      body: "イリノイ大学にいたころ、ひまがあると天文学の図書館で、星や惑星の動きの学問を学んだ。",
    },
  ],
  impact: {
    lead: "マーカスの理論は、電子がうつる反応を考える基本になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "電子がうつる反応の理論",
        value: "1956〜1965年",
        note: "液体の中で電子がうつる速さを計算できる理論をつくった。",
        source: {
          label: "NobelPrize.org「Rudolph A. Marcus – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1992/marcus/facts/",
        },
      },
      {
        label: "逆転領域",
        value: "1980年代の終わりに確認",
        note: "押す力が大きすぎると反応がおそくなるという予言が、実験で確かめられた。",
        source: {
          label: "NobelPrize.org「Press release（1992年10月14日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1992/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ヘンリー・タウビー（電子がうつる反応のしくみ）", href: "/learn/nobel/taube" },
    { label: "高校理科（化学・酸化還元）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1992年10月14日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1992/press-release/",
    },
    {
      label: "NobelPrize.org「Rudolph A. Marcus – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1992/marcus/facts/",
    },
    {
      label: "NobelPrize.org「Rudolph A. Marcus – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1992/marcus/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
