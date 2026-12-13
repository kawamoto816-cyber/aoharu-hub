import type { NobelLaureate } from "../types";

// アダ・ヨナット（2009年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2009年 化学賞の press release、アダ・ヨナットの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const YONATH: NobelLaureate = {
  id: "yonath",
  group: "world",
  name: "アダ・ヨナット",
  reading: "あだ・よなっと",
  nameEn: "Ada E. Yonath",
  year: 2009,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for studies of the structure and function of the ribosome",
  motivationJa:
    "リボソームの構造とはたらきの研究に対して（ヴェンカトラマン・ラマクリシュナン、トーマス・スタイツと3人で受賞）",
  living: true,
  hitokoto:
    "リボソームを結晶にして、そのつくりを調べる道を切りひらいたイスラエルの科学者。冬眠するクマの話がヒントになった。",
  data: [
    ["生まれ", "1939年6月22日、エルサレム（いまのイスラエル）"],
    ["受賞", "2009年 ノーベル化学賞（ラマクリシュナン、スタイツと3分の1ずつ）"],
    ["受賞のときの所属", "ワイツマン科学研究所（イスラエルのレホボト）"],
    ["学び", "エルサレムのヘブライ大学（化学、生化学、生物物理学）、1968年 ワイツマン科学研究所で博士"],
    ["しごと", "アメリカのメロン研究所とマサチューセッツ工科大学、1970年末からワイツマン科学研究所（イスラエルで最初の生体分子の結晶の研究室をつくる）"],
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
      title: "冬眠するクマ",
      body: "冬眠するクマが、細胞の中でリボソームをきちんと並べてしまっているという記事を読み、リボソームを結晶にするヒントを得た。",
    },
    {
      title: "くせ毛のことわざ",
      body: "受賞のあと、イスラエルでは「くせ毛の頭はリボソームでいっぱい」ということばが生まれた。",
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
    { label: "ヴェンカトラマン・ラマクリシュナン（同じ年に受賞）", href: "/learn/nobel/ramakrishnan" },
    { label: "トーマス・スタイツ（同じ年に受賞）", href: "/learn/nobel/steitz" },
    { label: "ドロシー・ホジキン（X 線結晶学）", href: "/learn/nobel/dhodgkin" },
    { label: "ジョージ・パラーデ（リボソームの発見）", href: "/learn/nobel/palade" },
    { label: "中学理科（生物のからだと細胞）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2009年10月7日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2009/press-release/",
    },
    {
      label: "NobelPrize.org「Ada E. Yonath – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2009/yonath/facts/",
    },
    {
      label: "NobelPrize.org「Ada E. Yonath – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2009/yonath/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
