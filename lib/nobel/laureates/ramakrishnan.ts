import type { NobelLaureate } from "../types";

// ヴェンカトラマン・ラマクリシュナン（2009年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2009年 化学賞の press release、ヴェンカトラマン・ラマクリシュナンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const RAMAKRISHNAN: NobelLaureate = {
  id: "ramakrishnan",
  group: "world",
  name: "ヴェンカトラマン・ラマクリシュナン",
  reading: "う゛ぇんかとらまん・らまくりしゅなん",
  nameEn: "Venkatraman Ramakrishnan",
  year: 2009,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for studies of the structure and function of the ribosome",
  motivationJa:
    "リボソームの構造とはたらきの研究に対して（トーマス・スタイツ、アダ・ヨナットと3人で受賞）",
  living: true,
  hitokoto:
    "X 線で、たんぱく質の工場リボソームの立体のつくりを明らかにしたインド生まれの科学者。物理学から生物の研究へ進んだ。",
  data: [
    ["生まれ", "1952年、インドのタミル・ナードゥ州チダンバラム"],
    ["受賞", "2009年 ノーベル化学賞（スタイツ、ヨナットと3分の1ずつ）"],
    ["受賞のときの所属", "MRC分子生物学研究所（イギリスのケンブリッジ）"],
    ["学び", "バローダ大学（物理学）、1976年 アメリカのオハイオ大学で物理学の博士"],
    ["しごと", "1978年からイェール大学、オークリッジ、1983年からブルックヘブン国立研究所、のちにケンブリッジのMRC分子生物学研究所"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "細胞の中では、DNA の設計図をもとに、リボソームという小さな工場がたんぱく質をつくっている。でも、リボソームはとても大きく複雑で、そのつくりはわかっていなかった。",
      fig: "ribo-factory",
    },
    {
      title: "どう考えたか",
      body: "ラマクリシュナン、スタイツ、ヨナットは、X 線を使って、リボソームの何十万個もの原子がどこにあるかを調べ、2000年ごろ、その立体の地図を明らかにした。",
      fig: "ribo-map",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、多くの抗生物質が細菌のリボソームのはたらきを止めることで効くと書いている。抗生物質がリボソームにどうくっつくかを示した立体のモデルは、新しい抗生物質の開発に使われている。",
      fig: "ribo-antibiotic",
    },
  ],
  stories: [
    {
      title: "学年をとびこす",
      body: "幼稚園のあと、小学校で学年をひとつとびこした。",
    },
    {
      title: "オーストラリアなまり",
      body: "1960〜61年にオーストラリアで1年すごし、もどると友だちがわからないほどのなまりになっていた。",
    },
    {
      title: "チェス",
      body: "大学院ではチェスのチームでプレーした。",
    },
  ],
  impact: {
    lead: "リボソームの立体の地図は、生命のしくみの理解と新しいくすりづくりに役立っています。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "リボソームの地図",
        value: "2000年ごろ",
        note: "X 線で、リボソームの原子の並び方を明らかにした。",
        source: {
          label: "NobelPrize.org「Press release（2009年10月7日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2009/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "トーマス・スタイツ（同じ年に受賞）", href: "/learn/nobel/steitz" },
    { label: "アダ・ヨナット（同じ年に受賞）", href: "/learn/nobel/yonath" },
    { label: "ジョージ・パラーデ（リボソームの発見）", href: "/learn/nobel/palade" },
    { label: "中学理科（生物のからだと細胞）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2009年10月7日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2009/press-release/",
    },
    {
      label: "NobelPrize.org「Venkatraman Ramakrishnan – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2009/ramakrishnan/facts/",
    },
    {
      label: "NobelPrize.org「Venkatraman Ramakrishnan – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2009/ramakrishnan/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
