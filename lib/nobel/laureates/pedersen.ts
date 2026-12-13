import type { NobelLaureate } from "../types";

// チャールズ・ペダーセン（1987年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1987年 化学賞の press release、ペダーセンの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// biographical では初めてのクラウンエーテルは1960年の実験から、facts と press release では発見は1967年（論文の年）なので、両方を書き分けた。

export const PEDERSEN: NobelLaureate = {
  id: "pedersen",
  group: "world",
  name: "チャールズ・ペダーセン",
  reading: "ちゃーるず・ぺだーせん",
  nameEn: "Charles J. Pedersen",
  year: 1987,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for their development and use of molecules with structure-specific interactions of high selectivity",
  motivationJa:
    "相手の形を見分けて、決まったものとだけむすびつく分子をつくり、使ったことに対して（ドナルド・クラム、ジャン＝マリー・レーンと3人で受賞）",
  living: false,
  hitokoto:
    "王冠のような形の分子「クラウンエーテル」を見つけた化学者。子どものころは長崎や横浜の学校でも学んだ。",
  data: [
    ["生まれ", "1904年10月3日、釜山（いまの韓国）"],
    ["亡くなった日", "1989年10月26日、アメリカのニュージャージー州セーラム"],
    ["受賞", "1987年 ノーベル化学賞（クラム、レーンと3分の1ずつ）"],
    ["受賞のときの所属", "デュポン社（アメリカのデラウェア州ウィルミントン）"],
    ["学び", "長崎の学校、横浜のセント・ジョセフ・カレッジ、アメリカのデイトン大学（化学工学）、マサチューセッツ工科大学で修士"],
    ["しごと", "1927年からデュポン社で研究、1969年に退職（42年間）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "分子の中には、ほかの分子やイオンを「見分けて」、決まったものとだけむすびつくものがある。そのような分子を人の手でつくれれば、ほしいものだけをつかまえることができる。",
      fig: "hg-recognize",
    },
    {
      title: "どう考えたか",
      body: "1960年の実験で、思いがけず少しの白い結晶ができた。それが初めてのクラウンエーテルだった。1967年、ペダーセンは、王冠のような輪の形の分子「クラウンエーテル」が、輪のまん中に金属のイオンをかかえこむことを発表した。輪の穴の大きさで、かかえるイオンがえらばれる。",
      fig: "hg-crown",
    },
    {
      title: "どう確かめられたか",
      body: "このように相手を見分ける分子の化学は「ホスト・ゲスト化学」や「超分子化学」とよばれる。ノーベル財団の発表は、まじりものからカドミウムや鉛などをとりのぞくこと、イオンをはかるセンサー、酵素のはたらきをまねる分子づくりなどに役立つと書いている。",
      fig: "hg-use",
    },
  ],
  stories: [
    {
      title: "長崎と横浜で学ぶ",
      body: "8歳ごろから長崎の学校で、10歳ごろから横浜のセント・ジョセフ・カレッジで学んだ。横浜で初めて化学の授業を受けた。",
    },
    {
      title: "思いがけない白い結晶",
      body: "1960年、実験で思いがけず少しの白い結晶ができた。それが初めてのクラウンエーテルだった。",
    },
    {
      title: "退職してからの楽しみ",
      body: "1969年に退職したあとは、つり、庭いじり、鳥の観察、詩を楽しんだ。",
    },
  ],
  impact: {
    lead: "相手を見分ける分子の化学は、新しい化学の分野をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "クラウンエーテル",
        value: "1967年",
        note: "輪の形の分子が、まん中に金属のイオンをかかえこむことを発表した。",
        source: {
          label: "NobelPrize.org「Charles J. Pedersen – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1987/pedersen/facts/",
        },
      },
      {
        label: "デュポン社で42年",
        value: "1927〜1969年",
        note: "会社の研究所で、42年にわたって研究をつづけた。",
        source: {
          label: "NobelPrize.org「Charles J. Pedersen – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1987/pedersen/biographical/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ドナルド・クラム（同じ年に受賞）", href: "/learn/nobel/cram" },
    { label: "ジャン＝マリー・レーン（同じ年に受賞）", href: "/learn/nobel/lehn" },
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1987年10月14日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1987/press-release/",
    },
    {
      label: "NobelPrize.org「Charles J. Pedersen – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1987/pedersen/facts/",
    },
    {
      label: "NobelPrize.org「Charles J. Pedersen – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1987/pedersen/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
