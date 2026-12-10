import type { NobelLaureate } from "../types";

// ゲオルク・ウィッティヒ（1979年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1979年 化学賞のウィッティヒの facts、biographical）で確かめた（2026-12-11）。研究の説明は facts のことばだけ。戦争、家族のことは書かない。

export const WITTIG: NobelLaureate = {
  id: "wittig",
  group: "world",
  name: "ゲオルク・ウィッティヒ",
  reading: "げおるく・うぃってぃひ",
  nameEn: "Georg Wittig",
  year: 1979,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for their development of the use of boron- and phosphorus-containing compounds, respectively, into important reagents in organic synthesis",
  motivationJa:
    "リンをふくむ化合物を、有機化合物をつくるための大切な試薬にしたことに対して（ハーバート・ブラウンと2分の1ずつ。ブラウンはホウ素をふくむ化合物）",
  living: false,
  hitokoto:
    "リンと炭素の化合物を使って、炭素どうしの二重結合をもつ化合物をつくる反応（ウィッティヒ反応）を見つけた化学者。ビタミンAもこの反応でつくれる。",
  data: [
    ["生まれ", "1897年6月16日、ドイツのベルリン"],
    ["亡くなった日", "1987年8月26日、西ドイツのハイデルベルク"],
    ["受賞", "1979年 ノーベル化学賞（ブラウンと2分の1ずつ）"],
    ["受賞のときの所属", "ハイデルベルク大学（ドイツ）"],
    ["学び", "マールブルク大学で化学を学び、博士になる"],
    [
      "しごと",
      "1932年 ブラウンシュヴァイク工科大学、1937年 フライブルク大学、1944年 テュービンゲン大学、のちにハイデルベルク大学（1967年から名誉教授）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "化学反応で、分子は新しい化合物になる。だから、自然にはない化合物も、実験室でつくることができる。では、ほしい炭素の化合物を、うまくつくるにはどうすればよいのだろうか。",
      fig: "synth-question",
    },
    {
      title: "どう考えたか",
      body: "1953年、ウィッティヒは、リンと炭素の化合物を、ほかの炭素の化合物と反応させると、炭素どうしの二重結合を少なくとも1つもつ化合物ができることを見つけた。",
      fig: "wittig-double",
    },
    {
      title: "どう確かめられたか",
      body: "この方法で、生き物の体ではたらく物質をつくることができる。たとえば、ビタミンAも、この反応で人の手でつくれる。",
      fig: "wittig-vitamin",
    },
  ],
  stories: [
    {
      title: "立体化学の教科書",
      body: "1930年に、分子の形の向きをあつかう立体化学の教科書を書いた。",
    },
    {
      title: "アルカリ金属の反応",
      body: "ナトリウムやリチウムなどのアルカリ金属が関わる有機化合物の反応を、主な研究にした。",
    },
    {
      title: "ハイデルベルクへ",
      body: "いくつもの大学で教えたあと、ハイデルベルク大学の教授になり、1967年から名誉教授になった。",
    },
  ],
  impact: {
    lead: "ウィッティヒ反応は、炭素どうしの二重結合をつくる方法として、有機合成を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ウィッティヒ反応",
        value: "1953年",
        note: "リンと炭素の化合物で、炭素どうしの二重結合をもつ化合物をつくる反応を見つけた。",
        source: {
          label: "NobelPrize.org「Georg Wittig – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1979/wittig/facts/",
        },
      },
      {
        label: "ハイデルベルク大学",
        value: "1967年から名誉教授",
        note: "ハイデルベルク大学の教授をつとめた。",
        source: {
          label: "NobelPrize.org「Georg Wittig – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1979/wittig/biographical/",
        },
      },
    ],
    moneyNote:
      "有機合成の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "ハーバート・ブラウン（同じ年に受賞）",
      href: "/learn/nobel/hcbrown",
    },
    {
      label:
        "ヘルマン・シュタウディンガー（フライブルクの教授のあとつぎに声がかかった）",
      href: "/learn/nobel/staudinger",
    },
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1979」",
      url: "https://www.nobelprize.org/prizes/chemistry/1979/summary/",
    },
    {
      label: "NobelPrize.org「Georg Wittig – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1979/wittig/facts/",
    },
    {
      label: "NobelPrize.org「Georg Wittig – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1979/wittig/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
