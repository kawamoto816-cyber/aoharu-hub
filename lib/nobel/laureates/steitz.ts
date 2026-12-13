import type { NobelLaureate } from "../types";

// トーマス・スタイツ（2009年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2009年 化学賞の press release、トーマス・スタイツの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// 亡くなった日は、facts では2018年8月23日、biographical では2018年10月9日と書かれていて、資料によってちがうため、年だけをのせた。

export const STEITZ: NobelLaureate = {
  id: "steitz",
  group: "world",
  name: "トーマス・スタイツ",
  reading: "とーます・すたいつ",
  nameEn: "Thomas A. Steitz",
  year: 2009,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for studies of the structure and function of the ribosome",
  motivationJa:
    "リボソームの構造とはたらきの研究に対して（ヴェンカトラマン・ラマクリシュナン、アダ・ヨナットと3人で受賞）",
  living: false,
  hitokoto:
    "リボソームの立体のつくりを明らかにしたアメリカの科学者。子どものころはラディッシュを売ってサックスや自転車を買った。",
  data: [
    ["生まれ", "1940年8月23日、アメリカのウィスコンシン州ミルウォーキー"],
    ["亡くなった日", "2018年"],
    ["受賞", "2009年 ノーベル化学賞（ラマクリシュナン、ヨナットと3分の1ずつ）"],
    ["受賞のときの所属", "イェール大学、ハワード・ヒューズ医学研究所（アメリカ）"],
    ["学び", "ローレンス大学（化学）、1966年 ハーバード大学で博士"],
    ["しごと", "イギリスのケンブリッジの分子生物学研究所、カリフォルニア大学バークレー校、1970年からイェール大学"],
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
      title: "ラディッシュを売る",
      body: "農場でラディッシュを売り、そのお金でサックス、自転車、テニスのラケットを買った。",
    },
    {
      title: "手づくりモーター",
      body: "中学の工作の授業で、コイルを巻いて電気モーターを一からつくった。",
    },
    {
      title: "サックス",
      body: "高校ではサックスに打ちこみ、州のコンテストで金賞をとった。",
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
      label: "NobelPrize.org「Thomas A. Steitz – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2009/steitz/facts/",
    },
    {
      label: "NobelPrize.org「Thomas A. Steitz – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2009/steitz/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
