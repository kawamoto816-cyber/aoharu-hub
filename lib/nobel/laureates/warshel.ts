import type { NobelLaureate } from "../types";

// アリー・ウォーシェル（2013年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2013年 化学賞の press release、アリー・ウォーシェルの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const WARSHEL: NobelLaureate = {
  id: "warshel",
  group: "world",
  name: "アリー・ウォーシェル",
  reading: "ありー・うぉーしぇる",
  nameEn: "Arieh Warshel",
  year: 2013,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the development of multiscale models for complex chemical systems",
  motivationJa:
    "複雑な化学のしくみを計算する「マルチスケール」のモデルを開発したことに対して（マーティン・カープラス、マイケル・レヴィットと3人で受賞）",
  living: true,
  hitokoto:
    "古典物理と量子物理を組み合わせて、酵素のはたらきを計算する方法をつくったイスラエル生まれの化学者。",
  data: [
    ["生まれ", "1940年11月20日、キブツ・スデ・ナフム（いまのイスラエル）"],
    ["受賞", "2013年 ノーベル化学賞（カープラス、レヴィットと3分の1ずつ）"],
    ["受賞のときの所属", "南カリフォルニア大学（アメリカ）"],
    ["学び", "1962年からテクニオン、1969年 ワイツマン科学研究所で博士"],
    ["しごと", "1970年からハーバード大学、ワイツマン科学研究所、ケンブリッジのMRC分子生物学研究所、1976年から南カリフォルニア大学"],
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
      title: "土曜日のかけっこ",
      body: "子どものころ、土曜日には1キロメートルを走るかけっこがあった。いつもうしろのほうにいたが、たいていいちばんにゴールした。",
    },
    {
      title: "ゴーレムという計算機",
      body: "研究所のコンピュータは、伝説の土の人形にちなんで「ゴーレム」とよばれ、当時としてはとても精密に計算できた。",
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
    { label: "マイケル・レヴィット（同じ年に受賞）", href: "/learn/nobel/mlevitt" },
    { label: "ウォルター・コーン、ジョン・ポープル（量子化学の計算）", href: "/learn/nobel/wkohn" },
    { label: "高校理科（化学・原子と分子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2013年10月9日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2013/press-release/",
    },
    {
      label: "NobelPrize.org「Arieh Warshel – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2013/warshel/facts/",
    },
    {
      label: "NobelPrize.org「Arieh Warshel – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2013/warshel/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
