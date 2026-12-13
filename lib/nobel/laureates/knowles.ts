import type { NobelLaureate } from "../types";

// ウィリアム・ノールズ（2001年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2001年 化学賞の press release、ウィリアム・ノールズの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const KNOWLES: NobelLaureate = {
  id: "knowles",
  group: "world",
  name: "ウィリアム・ノールズ",
  reading: "うぃりあむ・のーるず",
  nameEn: "William S. Knowles",
  year: 2001,
  field: "chemistry",
  share: 1 / 4,
  motivationEn:
    "for their work on chirally catalysed hydrogenation reactions",
  motivationJa:
    "鏡うつしの片方の形だけをつくる触媒で、水素を足す反応を研究したことに対して（野依良治と4分の1ずつ。残りの2分の1はシャープレス）",
  living: false,
  hitokoto:
    "片方の形だけをつくる触媒で、パーキンソン病のくすりを工場でつくる道をひらいた化学者。会社の研究所で研究をつづけた。",
  data: [
    ["生まれ", "1917年6月1日、アメリカのマサチューセッツ州トーントン"],
    ["亡くなった日", "2012年6月13日、アメリカのミズーリ州チェスターフィールド"],
    ["受賞", "2001年 ノーベル化学賞（野依良治と4分の1ずつ）"],
    ["受賞のときの所属", "元モンサント社（アメリカのセントルイス）、1986年に退職"],
    ["学び", "1939年 ハーバード大学、1942年 コロンビア大学で博士"],
    ["しごと", "1942年からモンサント社（1944年からセントルイス）、1986年に退職"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "多くの分子には、右手と左手のように、たがいに鏡うつしになった2つの形がある。体の中では片方の形だけがはたらくことが多く、もう片方は害になることもある。ノーベル財団の発表は、1960年代のサリドマイドの薬害を例に挙げている。",
      fig: "noyori-mirror",
    },
    {
      title: "どう考えたか",
      body: "片方の形だけをもつ触媒を使えば、ほしい形の分子だけをつくれる。ノールズは1968年に、分子に水素を足す反応でこの方法を示した。シャープレスは1970年代に、酸素を足す反応（酸化）で同じような触媒を開発した。触媒の分子1個で、ほしい形の分子を数百万個もつくれる。",
      fig: "noyori-catalyst",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、ノールズの方法がパーキンソン病のくすり L-DOPA を工場でつくることにつながり、抗生物質や心臓のくすりなどの生産にも使われていると書いている。2001年の化学賞は、半分をノールズと野依良治が分け、のこり半分をシャープレスが受けた。",
      fig: "noyori-share",
    },
  ],
  stories: [
    {
      title: "雪の日の氷",
      body: "子どものころ、物理の実験に使う氷がただで手に入るのは、雪がふった日だけだった。",
    },
    {
      title: "エンジンのない帆船",
      body: "ある夏、エンジンのない大きな帆船で、アメリカからバルト海まで航海した。",
    },
    {
      title: "山の小屋で",
      body: "夏はワイオミング州の小屋ですごし、つりや山歩き、自転車を楽しんだ。",
    },
  ],
  impact: {
    lead: "片方の形だけをつくる触媒は、くすりづくりの大切な技術になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "水素を足す反応",
        value: "1968年",
        note: "片方の形だけをつくる触媒で、水素を足す反応を示した。",
        source: {
          label: "NobelPrize.org「William S. Knowles – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/2001/knowles/facts/",
        },
      },
      {
        label: "L-DOPA",
        value: "工場での生産",
        note: "パーキンソン病のくすりを工場でつくる方法につながった。",
        source: {
          label: "NobelPrize.org「Press release（2001年10月10日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2001/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "野依良治（同じ年に受賞）", href: "/learn/nobel/noyori" },
    { label: "バリー・シャープレス（同じ年に受賞）", href: "/learn/nobel/sharpless" },
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2001年10月10日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2001/press-release/",
    },
    {
      label: "NobelPrize.org「William S. Knowles – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2001/knowles/facts/",
    },
    {
      label: "NobelPrize.org「William S. Knowles – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2001/knowles/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
