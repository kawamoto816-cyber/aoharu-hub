import type { NobelLaureate } from "../types";

// マーティン・カープラス（2013年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2013年 化学賞の press release、マーティン・カープラスの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const KARPLUS: NobelLaureate = {
  id: "karplus",
  group: "world",
  name: "マーティン・カープラス",
  reading: "まーてぃん・かーぷらす",
  nameEn: "Martin Karplus",
  year: 2013,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the development of multiscale models for complex chemical systems",
  motivationJa:
    "複雑な化学のしくみを計算する「マルチスケール」のモデルを開発したことに対して（マイケル・レヴィット、アリー・ウォーシェルと3人で受賞）",
  living: false,
  hitokoto:
    "コンピュータで複雑な分子のうごきを計算する方法をつくった化学者。10代のころは顕微鏡で小さな生き物にむちゅうになった。",
  data: [
    ["生まれ", "1930年3月15日、オーストリアのウィーン"],
    ["亡くなった日", "2024年12月28日、アメリカのマサチューセッツ州ケンブリッジ"],
    ["受賞", "2013年 ノーベル化学賞（レヴィット、ウォーシェルと3分の1ずつ）"],
    ["受賞のときの所属", "ストラスブール大学（フランス）、ハーバード大学（アメリカ）"],
    ["学び", "ハーバード大学、1953年 カリフォルニア工科大学で博士"],
    ["しごと", "1953〜55年 オックスフォード大学、1955年からイリノイ大学、1960年からコロンビア大学、のちにハーバード大学"],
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
      title: "顕微鏡の小さな生き物",
      body: "10代のころ、顕微鏡でワムシという小さな生き物を見て夢中になり、ごはんの時間にもはなれなかった。",
    },
    {
      title: "野鳥観察",
      body: "図書館の無料の講演をきっかけに野鳥観察に参加し、羽の目印で鳥を見分けられるようになった。",
    },
    {
      title: "マニキュアで直す",
      body: "イリノイ大学の計算機は紙テープを読みこむので、まちがえた穴はマニキュアでふさいで直した。",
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
    { label: "マイケル・レヴィット（同じ年に受賞）", href: "/learn/nobel/mlevitt" },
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
      label: "NobelPrize.org「Martin Karplus – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2013/karplus/facts/",
    },
    {
      label: "NobelPrize.org「Martin Karplus – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2013/karplus/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
