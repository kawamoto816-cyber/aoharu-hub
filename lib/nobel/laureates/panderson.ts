import type { NobelLaureate } from "../types";

// フィリップ・アンダーソン（1977年 物理学賞）。「世界の受賞者」。id は panderson（ほかのアンダーソンと区別するため）。
// 事実は nobelprize.org（1977年 物理学賞のアンダーソンの facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts のことばだけ。戦争、家族のことは書かない。

export const PANDERSON: NobelLaureate = {
  id: "panderson",
  group: "world",
  name: "フィリップ・アンダーソン",
  reading: "ふぃりっぷ・あんだーそん",
  nameEn: "Philip W. Anderson",
  year: 1977,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for their fundamental theoretical investigations of the electronic structure of magnetic and disordered systems",
  motivationJa:
    "磁石の性質をもつ物質や、原子の並びがばらばらな物質の中の、電子のふるまいを理論で深く研究したことに対して（ネヴィル・モット、ジョン・ヴァン・ヴレックと3人で受賞）",
  living: false,
  hitokoto:
    "原子の並びがばらばらな物質の中で、電子が自由に動けるときと、1か所にとどまってしまうときを理論で示した人。",
  data: [
    ["生まれ", "1923年12月13日、アメリカのインディアナ州インディアナポリス"],
    ["亡くなった日", "2020年3月29日、アメリカのニュージャージー州プリンストン"],
    ["受賞", "1977年 ノーベル物理学賞（モット、ヴァン・ヴレックと3分の1ずつ）"],
    ["受賞のときの所属", "ベル電話研究所（アメリカ）"],
    ["学び", "ハーバード大学（はじめは数学、のちに物理学）、1945〜49年 大学院"],
    [
      "しごと",
      "ベル研究所、1967年からケンブリッジ大学の客員教授、1975年からプリンストン大学",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "結晶の固体でも、原子の並びがばらばらなことがある。まぜる量がまちまちな合金や、ガラスがそうだ。そのような物質の中で、電子はどのように動くのだろうか。",
      fig: "panderson-disorder",
    },
    {
      title: "どう考えたか",
      body: "1958年、アンダーソンは、ばらばらな物質の中で、電子が自由に動けるのはどんなときか、そして1か所にしばりつけられてしまうのはどんなときかを示した。",
      fig: "panderson-local",
    },
    {
      title: "どう確かめられたか",
      body: "この研究などで、ばらばらな物質の中でおこる電気の現象の理解が深まった。",
      fig: "panderson-elec",
    },
  ],
  stories: [
    {
      title: "土曜日のハイキング",
      body: "子どものころ、家族ぐるみの友だちのグループといっしょに、ハイキングやカヌー、キャンプを楽しんだ。本もたくさん読んだ。",
    },
    {
      title: "数学から物理へ",
      body: "ハーバード大学では、はじめは数学を学ぶつもりだったが、物理学に進んだ。",
    },
    {
      title: "日本との縁",
      body: "1953年、京都での会議の時期に、フルブライトの講師として日本をたずね、日本の研究者と交流した。",
    },
  ],
  impact: {
    lead: "ばらばらな物質の中の電子の研究は、物質の電気の性質の理解を深めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ばらばらな物質の電子",
        value: "1958年",
        note: "電子が自由に動けるときと、1か所にとどまるときを示した。",
        source: {
          label: "NobelPrize.org「Philip W. Anderson – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1977/anderson/facts/",
        },
      },
      {
        label: "ベル研究所",
        value: "1984年まで",
        note: "ベル研究所で研究し、のちにプリンストン大学の教授になった。",
        source: {
          label: "NobelPrize.org「Philip W. Anderson – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1977/anderson/biographical/",
        },
      },
    ],
    moneyNote:
      "物性物理の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ネヴィル・モット（同じ年に受賞）", href: "/learn/nobel/mott" },
    {
      label: "ジョン・ヴァン・ヴレック（同じ年に受賞）",
      href: "/learn/nobel/vanvleck",
    },
    {
      label: "ジュリアン・シュウィンガー（大学院で授業を受けた）",
      href: "/learn/nobel/schwinger",
    },
    {
      label: "ウィリアム・ショックレー（ベル研究所で教わった）",
      href: "/learn/nobel/shockley",
    },
    { label: "高校理科（物理・電気）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1977」",
      url: "https://www.nobelprize.org/prizes/physics/1977/summary/",
    },
    {
      label: "NobelPrize.org「Philip W. Anderson – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1977/anderson/facts/",
    },
    {
      label: "NobelPrize.org「Philip W. Anderson – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1977/anderson/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
