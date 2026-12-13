import type { NobelLaureate } from "../types";

// ジャン＝ピエール・ソヴァージュ（2016年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2016年 化学賞の press release、ジャン＝ピエール・ソヴァージュの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const SAUVAGE: NobelLaureate = {
  id: "sauvage",
  group: "world",
  name: "ジャン＝ピエール・ソヴァージュ",
  reading: "じゃん＝ぴえーる・そう゛ぁーじゅ",
  nameEn: "Jean-Pierre Sauvage",
  year: 2016,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the design and synthesis of molecular machines",
  motivationJa:
    "分子の機械の設計と合成に対して（フレーザー・ストッダート、ベルナルト・フェリンガと3人で受賞）",
  living: true,
  hitokoto:
    "輪の形の分子2つをくさりのようにつなぎ、分子の機械への第一歩をふみ出したフランスの化学者。",
  data: [
    ["生まれ", "1944年10月21日、フランスのパリ"],
    ["受賞", "2016年 ノーベル化学賞（ストッダート、フェリンガと3分の1ずつ）"],
    ["受賞のときの所属", "ストラスブール大学（フランス）"],
    ["学び", "1967年 ストラスブール化学工学学校、1971年 ストラスブール大学で博士（レーンのもとで）"],
    ["しごと", "イギリスのオックスフォード大学、フランス国立科学研究センター（1980年に自分のグループをつくる）、ストラスブール大学の教授"],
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
      title: "いっしょの教室",
      body: "子どものころ住んでいたチュニジアでは、フランスの子どもとチュニジアの子どもが同じ教室で学んだ。",
    },
    {
      title: "アメリカの数か月",
      body: "1951年に数か月アメリカですごし、映画館に行ったり、近所の子どもと遊んだりした。",
    },
    {
      title: "葉っぱの色素",
      body: "10代のころ、植物からとり出した緑の色素（クロロフィル）を調べるのが好きだった。",
    },
  ],
  impact: {
    lead: "分子の機械は、化学の新しい世界をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "カテナン",
        value: "1983年",
        note: "輪の形の分子2つをくさりのようにつないだ。",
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
    { label: "フレーザー・ストッダート（同じ年に受賞）", href: "/learn/nobel/stoddart" },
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
      label: "NobelPrize.org「Jean-Pierre Sauvage – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2016/sauvage/facts/",
    },
    {
      label: "NobelPrize.org「Jean-Pierre Sauvage – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2016/sauvage/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
