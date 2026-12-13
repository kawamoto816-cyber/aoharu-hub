import type { NobelLaureate } from "../types";

// フレーザー・ストッダート（2016年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2016年 化学賞の press release、フレーザー・ストッダートの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const STODDART: NobelLaureate = {
  id: "stoddart",
  group: "world",
  name: "フレーザー・ストッダート",
  reading: "ふれーざー・すとっだーと",
  nameEn: "J. Fraser Stoddart",
  year: 2016,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the design and synthesis of molecular machines",
  motivationJa:
    "分子の機械の設計と合成に対して（ジャン＝ピエール・ソヴァージュ、ベルナルト・フェリンガと3人で受賞）",
  living: true,
  hitokoto:
    "輪を軸に通し、輪が軸にそって動く分子をつくったイギリス生まれの化学者。子どものころはジグソーパズルが大すきだった。",
  data: [
    ["生まれ", "1942年5月24日、イギリスのエディンバラ"],
    ["受賞", "2016年 ノーベル化学賞（ソヴァージュ、フェリンガと3分の1ずつ）"],
    ["受賞のときの所属", "ノースウェスタン大学（アメリカ）"],
    ["学び", "1964年 エディンバラ大学、1966年 同大学で博士"],
    ["しごと", "カナダのクイーンズ大学、シェフィールド大学、化学会社の研究所、バーミンガム大学、カリフォルニア大学ロサンゼルス校、ノースウェスタン大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "機械は、回ったり、すべったりする部品でできている。分子の大きさで、そのように動く部品をつくることはできるのだろうか。",
      fig: "mm-question",
    },
    {
      title: "どう考えたか",
      body: "1983年、ソヴァージュは、輪の形の分子2つをくさりのようにつないだ（カテナン）。1991年、ストッダートは、輪を細い軸に通し、輪が軸にそって動くこと（ロタキサン）を示した。1999年、フェリンガは、分子の羽根が1つの向きにずっと回りつづける、初めての分子モーターをつくった。",
      fig: "mm-parts",
    },
    {
      title: "どう確かめられたか",
      body: "フェリンガのグループは、分子モーターで、自分より1万倍大きいガラスの筒を回したり、ナノカーを設計したりした。ノーベル財団の発表は、分子の機械が新しい材料やセンサー、エネルギーをためるしくみなどに使われるだろうと書いている。",
      fig: "mm-use",
    },
  ],
  stories: [
    {
      title: "ジグソーパズル",
      body: "子どものころジグソーパズルに夢中になった。それが、分子の形やつながり方への興味と、組み立てのおもちゃ好きにつながったという。",
    },
  ],
  impact: {
    lead: "分子の機械は、化学の新しい世界をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ロタキサン",
        value: "1991年",
        note: "輪を軸に通し、輪が軸にそって動くことを示した。",
        source: {
          label: "NobelPrize.org「Press release（2016年10月5日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2016/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジャン＝ピエール・ソヴァージュ（同じ年に受賞）", href: "/learn/nobel/sauvage" },
    { label: "ベルナルト・フェリンガ（同じ年に受賞）", href: "/learn/nobel/feringa" },
    { label: "ジャン＝マリー・レーン（超分子化学）", href: "/learn/nobel/lehn" },
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2016年10月5日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2016/press-release/",
    },
    {
      label: "NobelPrize.org「J. Fraser Stoddart – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2016/stoddart/facts/",
    },
    {
      label: "NobelPrize.org「J. Fraser Stoddart – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2016/stoddart/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
