import type { NobelLaureate } from "../types";

// ベルナルト・フェリンガ（2016年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2016年 化学賞の press release、ベルナルト・フェリンガの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const FERINGA: NobelLaureate = {
  id: "feringa",
  group: "world",
  name: "ベルナルト・フェリンガ",
  reading: "べるなると・ふぇりんが",
  nameEn: "Bernard L. Feringa",
  year: 2016,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the design and synthesis of molecular machines",
  motivationJa:
    "分子の機械の設計と合成に対して（ジャン＝ピエール・ソヴァージュ、フレーザー・ストッダートと3人で受賞）",
  living: true,
  hitokoto:
    "1つの向きに回りつづける初めての分子モーターをつくったオランダの化学者。子どものころは3メートルのヒマワリを育てた。",
  data: [
    ["生まれ", "1951年5月18日、オランダのバルガー＝コンパスクム"],
    ["受賞", "2016年 ノーベル化学賞（ソヴァージュ、ストッダートと3分の1ずつ）"],
    ["受賞のときの所属", "フローニンゲン大学（オランダ）"],
    ["学び", "1978年 フローニンゲン大学で博士"],
    ["しごと", "石油会社の研究所で約6年半、1984年からフローニンゲン大学（1987年 教授）"],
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
      title: "国境の遊び場",
      body: "ドイツとの国境に近い農場で育ち、国境の向こうの自然を遊び場にした。",
    },
    {
      title: "3メートルのヒマワリ",
      body: "子どものころ3メートルのヒマワリを育て、泥炭がどうやってできたのかをふしぎに思った。",
    },
    {
      title: "楽しい化学",
      body: "高校の化学の先生は、色やにおい、きれいな結晶を見せて、化学を楽しくしてくれた。",
    },
  ],
  impact: {
    lead: "分子の機械は、化学の新しい世界をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "分子モーター",
        value: "1999年",
        note: "1つの向きに回りつづける初めての分子モーターをつくった。",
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
    { label: "フレーザー・ストッダート（同じ年に受賞）", href: "/learn/nobel/stoddart" },
    { label: "ジャン＝マリー・レーン（超分子化学）", href: "/learn/nobel/lehn" },
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2016年10月5日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2016/press-release/",
    },
    {
      label: "NobelPrize.org「Bernard L. Feringa – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2016/feringa/facts/",
    },
    {
      label: "NobelPrize.org「Bernard L. Feringa – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2016/feringa/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
