import type { NobelLaureate } from "../types";

// マイケル・レヴィット（2013年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2013年 化学賞の press release、マイケル・レヴィットの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const MLEVITT: NobelLaureate = {
  id: "mlevitt",
  group: "world",
  name: "マイケル・レヴィット",
  reading: "まいける・れう゛ぃっと",
  nameEn: "Michael Levitt",
  year: 2013,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the development of multiscale models for complex chemical systems",
  motivationJa:
    "複雑な化学のしくみを計算する「マルチスケール」のモデルを開発したことに対して（マーティン・カープラス、アリー・ウォーシェルと3人で受賞）",
  living: true,
  hitokoto:
    "ウォーシェルとともに、たんぱく質のような大きな分子をコンピュータで計算した南アフリカ生まれの科学者。",
  data: [
    ["生まれ", "1947年5月9日、南アフリカのプレトリア"],
    ["受賞", "2013年 ノーベル化学賞（カープラス、ウォーシェルと3分の1ずつ）"],
    ["受賞のときの所属", "スタンフォード大学医学部（アメリカ）"],
    ["学び", "1964〜67年 ロンドン大学キングス・カレッジ、1971年 ケンブリッジ大学で博士"],
    ["しごと", "ワイツマン科学研究所、ケンブリッジのMRC分子生物学研究所、ソーク研究所、1987年からスタンフォード大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "むかしの化学者は、プラスチックの玉と棒で分子の模型をつくった。いまはコンピュータで分子を調べる。でも、すべてを量子の計算でやると、小さな分子しかあつかえなかった。",
      fig: "multi-model",
    },
    {
      title: "どう考えたか",
      body: "1970年代、カープラス、レヴィット、ウォーシェルは、分子の大きくゆっくり動く部分はニュートンの古典物理で、結合が変わる大事な部分だけを量子物理で計算する方法をつくった。",
      fig: "multi-split",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、この方法が、くすりが目当てのたんぱく質にどうくっつくか、排気ガスをきれいにする触媒、緑の葉の光合成などの計算に使われていると書いている。",
      fig: "multi-use",
    },
  ],
  stories: [
    {
      title: "初めての雪",
      body: "1964年、ロンドンでテレビの冬季オリンピックを見た。それまでテレビも雪も見たことがなかった。",
    },
    {
      title: "チェスができる機械",
      body: "1960年に、コンピュータがチェスもできると聞いて感心した。",
    },
    {
      title: "宇宙船の中のように",
      body: "ウォーシェルと冗談で「無重力の宇宙船の中なら計算がうまくいく」と話したことから、分子を宇宙船の中にあるように計算する方法が生まれた。",
    },
  ],
  impact: {
    lead: "コンピュータで分子を計算する方法は、化学の実験と同じくらい大切な道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "マルチスケールのモデル",
        value: "1970年代",
        note: "古典物理と量子物理を組み合わせて分子を計算する方法をつくった。",
        source: {
          label: "NobelPrize.org「Press release（2013年10月9日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2013/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "マーティン・カープラス（同じ年に受賞）", href: "/learn/nobel/karplus" },
    { label: "アリー・ウォーシェル（同じ年に受賞）", href: "/learn/nobel/warshel" },
    { label: "ウォルター・コーン、ジョン・ポープル（量子化学の計算）", href: "/learn/nobel/wkohn" },
    { label: "高校理科（化学・原子と分子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2013年10月9日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2013/press-release/",
    },
    {
      label: "NobelPrize.org「Michael Levitt – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2013/levitt/facts/",
    },
    {
      label: "NobelPrize.org「Michael Levitt – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2013/levitt/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
