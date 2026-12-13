import type { NobelLaureate } from "../types";

// ロデリック・マキノン（2003年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2003年 化学賞の press release、ロデリック・マキノンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const MACKINNON: NobelLaureate = {
  id: "mackinnon",
  group: "world",
  name: "ロデリック・マキノン",
  reading: "ろでりっく・まきのん",
  nameEn: "Roderick MacKinnon",
  year: 2003,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for structural and mechanistic studies of ion channels",
  motivationJa:
    "イオンの通り道（イオンチャネル）の構造としくみを研究したことに対して（受賞の2分の1。残りはアグレ）",
  living: true,
  hitokoto:
    "カリウムイオンだけを通す通り道の形を、原子の大きさまで明らかにした医学者。子どものころは顕微鏡で池の小さな生き物を何時間も見ていた。",
  data: [
    ["生まれ", "1956年2月19日、アメリカのマサチューセッツ州バーリントン"],
    ["受賞", "2003年 ノーベル化学賞（受賞の2分の1）"],
    ["受賞のときの所属", "ロックフェラー大学（アメリカのニューヨーク）"],
    ["学び", "ブランダイス大学（生化学）、1982年 タフツ大学で医学の学位"],
    ["しごと", "医師の研修、ブランダイス大学、ハーバード大学、1996年からロックフェラー大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "細胞は、膜でつつまれている。水やイオン（電気をおびた原子）が膜をどうやって出入りするのかは、長いあいだなぞだった。",
      fig: "ch-membrane",
    },
    {
      title: "どう考えたか",
      body: "1988年、アグレは、膜にある1つのたんぱく質をとり出し、それが水だけを通す「水の通り道（水チャネル）」であることを確かめ、アクアポリンと名づけた。1998年、マキノンは、カリウムイオンだけを通す通り道（イオンチャネル）の立体の形を、原子の大きさまで明らかにした。",
      fig: "ch-channels",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、この発見が、腎臓が尿から水をとりもどすしくみや、腎臓、心臓、筋肉、神経の病気の理解に役立つと書いている。",
      fig: "ch-use",
    },
  ],
  stories: [
    {
      title: "池の小さな生き物",
      body: "理科の特別な授業で顕微鏡を家に持ち帰ってよいことになり、池の小さな生き物を何時間もながめた。",
    },
  ],
  impact: {
    lead: "細胞の膜の通り道の発見は、生き物のしくみの理解を深めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "カリウムチャネルの形",
        value: "1998年",
        note: "カリウムイオンだけを通す通り道の立体の形を明らかにした。",
        source: {
          label: "NobelPrize.org「Press release（2003年10月8日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2003/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ピーター・アグレ（同じ年に受賞）", href: "/learn/nobel/agre" },
    { label: "アーウィン・ネーアー（イオンチャネルを調べる方法）", href: "/learn/nobel/neher" },
    { label: "中学理科（生物のからだと細胞）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2003年10月8日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2003/press-release/",
    },
    {
      label: "NobelPrize.org「Roderick MacKinnon – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2003/mackinnon/facts/",
    },
    {
      label: "NobelPrize.org「Roderick MacKinnon – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2003/mackinnon/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
