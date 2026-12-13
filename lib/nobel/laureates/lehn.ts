import type { NobelLaureate } from "../types";

// ジャン＝マリー・レーン（1987年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1987年 化学賞の press release、レーンの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const LEHN: NobelLaureate = {
  id: "lehn",
  group: "world",
  name: "ジャン＝マリー・レーン",
  reading: "じゃん＝まりー・れーん",
  nameEn: "Jean-Marie Lehn",
  year: 1987,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for their development and use of molecules with structure-specific interactions of high selectivity",
  motivationJa:
    "相手の形を見分けて、決まったものとだけむすびつく分子をつくり、使ったことに対して（チャールズ・ペダーセン、ドナルド・クラムと3人で受賞）",
  living: true,
  hitokoto:
    "イオンをかごのように立体でつつみこむ分子「クリプタンド」をつくり、「超分子化学」と名づけた化学者。ピアノとオルガンもひく。",
  data: [
    ["生まれ", "1939年9月30日、フランスのロスハイム"],
    ["受賞", "1987年 ノーベル化学賞（ペダーセン、クラムと3分の1ずつ）"],
    ["受賞のときの所属", "ルイ・パスツール大学（ストラスブール）、コレージュ・ド・フランス（パリ）"],
    ["学び", "1957年 バカロレア（哲学と自然科学）、1963年 ストラスブールで博士"],
    ["しごと", "1963〜64年 ハーバード大学でウッドワードのもとで研究、1970年 ストラスブール大学の教授、1979年 コレージュ・ド・フランスの教授にえらばれる"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "分子の中には、ほかの分子やイオンを「見分けて」、決まったものとだけむすびつくものがある。そのような分子を人の手でつくれれば、ほしいものだけをつかまえることができる。",
      fig: "hg-recognize",
    },
    {
      title: "どう考えたか",
      body: "1969年、レーンは、クラウンエーテルをさらに立体にした分子「クリプタンド」をつくった。かごのようにイオンをつつみこむので、相手をもっとよく見分けられる。",
      fig: "hg-cryptand",
    },
    {
      title: "どう確かめられたか",
      body: "このように相手を見分ける分子の化学は「ホスト・ゲスト化学」や「超分子化学」とよばれる。ノーベル財団の発表は、まじりものからカドミウムや鉛などをとりのぞくこと、イオンをはかるセンサー、酵素のはたらきをまねる分子づくりなどに役立つと書いている。",
      fig: "hg-use",
    },
  ],
  stories: [
    {
      title: "ピアノとオルガン",
      body: "中学・高校のころからピアノとオルガンをひき、音楽は科学のほかの一番の楽しみになった。",
    },
    {
      title: "講義で決めた道",
      body: "大学1年のあと、有機化学に心をひかれ、ウリソン先生の講義を聞いて有機化学の研究に進むと決めた。",
    },
    {
      title: "神経のしくみから",
      body: "1967年、神経の細胞がナトリウムやカリウムを動かすしくみに興味をもち、イオンをつつみこむ分子の研究を始めた。",
    },
  ],
  impact: {
    lead: "相手を見分ける分子の化学は、新しい化学の分野をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "クリプタンド",
        value: "1969年",
        note: "クラウンエーテルをさらに立体にして、イオンをかごのようにつつみこむ分子をつくった。",
        source: {
          label: "NobelPrize.org「Jean-Marie Lehn – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1987/lehn/facts/",
        },
      },
      {
        label: "超分子化学",
        value: "名づけ親",
        note: "分子どうしが見分け合ってむすびつく化学を「超分子化学」と名づけた。",
        source: {
          label: "NobelPrize.org「Jean-Marie Lehn – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1987/lehn/biographical/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジャン＝ピエール・ソヴァージュ（研究室の教え子）", href: "/learn/nobel/sauvage" },
    { label: "チャールズ・ペダーセン（同じ年に受賞）", href: "/learn/nobel/pedersen" },
    { label: "ドナルド・クラム（同じ年に受賞）", href: "/learn/nobel/cram" },
    { label: "ロバート・ウッドワード（ハーバードの先生）", href: "/learn/nobel/woodward" },
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1987年10月14日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1987/press-release/",
    },
    {
      label: "NobelPrize.org「Jean-Marie Lehn – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1987/lehn/facts/",
    },
    {
      label: "NobelPrize.org「Jean-Marie Lehn – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1987/lehn/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
