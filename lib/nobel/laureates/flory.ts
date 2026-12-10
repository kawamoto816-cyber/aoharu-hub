import type { NobelLaureate } from "../types";

// ポール・フローリー（1974年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1974年 化学賞の facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts のことばだけ。戦争中のしごとの理由、家族のことは書かない。

export const FLORY: NobelLaureate = {
  id: "flory",
  group: "world",
  name: "ポール・フローリー",
  reading: "ぽーる・ふろーりー",
  nameEn: "Paul J. Flory",
  year: 1974,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his fundamental achievements, both theoretical and experimental, in the physical chemistry of the macromolecules",
  motivationJa:
    "高分子（とても大きな分子）の物理化学で、理論と実験の両方から基本となる成果をあげたことに対して（単独受賞）",
  living: false,
  hitokoto:
    "プラスチックなどをつくる、長いくさりのような大きな分子（高分子）が、液体にとけたときにどんな形になるかを明らかにした化学者。",
  data: [
    ["生まれ", "1910年6月19日、アメリカのイリノイ州スターリング"],
    ["亡くなった日", "1985年9月8日、アメリカのカリフォルニア州ビッグサー"],
    ["受賞", "1974年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "スタンフォード大学（アメリカ）"],
    [
      "学び",
      "1931年 マンチェスター大学（インディアナ州）卒業、1934年 オハイオ州立大学で博士",
    ],
    [
      "しごと",
      "1934年 デュポン社の研究所、1937年 シンシナティ大学、1943〜48年 グッドイヤー社の研究所、1948年 コーネル大学の教授、1961年 スタンフォード大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "プラスチックは、高分子でできている。高分子は、小さな分子がいくつもつながった、長いくさりのような、とても大きな分子だ。では、高分子を液体にとかすと、くさりはどんな形になるのだろうか。",
      fig: "flory-chain",
    },
    {
      title: "どう考えたか",
      body: "1930年代のなかば、フローリーは、液体にとけた高分子は、高分子のつぶと液体のあいだにはたらく力のために、少しのびて広がることを見つけた。温度を下げると、高分子はちぢむ。",
      fig: "flory-stretch",
    },
    {
      title: "どう確かめられたか",
      body: "フローリーは、その力がちょうどつりあう温度があることを示した。その温度では、高分子の長さは、とけていないときと同じくらいになる。また、高分子がとけた液体の性質をまとめて表す定数も決めた。",
      fig: "flory-balance",
    },
  ],
  stories: [
    {
      title: "化学への入口",
      body: "マンチェスター大学で、化学のホール先生に出会い、化学に興味をもった。オハイオ州立大学では、光と化学の研究で博士になった。",
    },
    {
      title: "ナイロンを生んだ研究所で",
      body: "博士になったあと、デュポン社の研究所で、ナイロンを発明したカロザースのもとで高分子の研究を始めた。",
    },
    {
      title: "会社から大学へ",
      body: "会社の研究所で長く研究したあと、1948年にコーネル大学にまねかれた。まねいたのは、のちのノーベル賞学者デバイだった。1961年からはスタンフォード大学で教えた。",
    },
  ],
  impact: {
    lead: "高分子が液体の中でどうふるまうかの理解は、プラスチックなどの高分子の科学の土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "高分子の研究",
        value: "1930年代なかばから",
        note: "液体にとけた高分子が、力のつりあう温度でとけていないときと同じくらいの長さになることを示した。",
        source: {
          label: "NobelPrize.org「Paul J. Flory – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1974/flory/facts/",
        },
      },
      {
        label: "スタンフォード大学",
        value: "1961年から",
        note: "化学の教授として研究と教育をつづけた。",
        source: {
          label: "NobelPrize.org「Paul J. Flory – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1974/flory/biographical/",
        },
      },
    ],
    moneyNote:
      "高分子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "ヘルマン・シュタウディンガー（高分子という考え）",
      href: "/learn/nobel/staudinger",
    },
    {
      label: "カール・ツィーグラー（高分子をつくる触媒）",
      href: "/learn/nobel/ziegler",
    },
    {
      label: "ピーター・デバイ（コーネル大学にまねいた）",
      href: "/learn/nobel/debye",
    },
    { label: "中学理科（物質のすがた）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・高分子化合物）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Paul J. Flory – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1974/flory/facts/",
    },
    {
      label: "NobelPrize.org「Paul J. Flory – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1974/flory/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
