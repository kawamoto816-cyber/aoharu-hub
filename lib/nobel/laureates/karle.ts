import type { NobelLaureate } from "../types";

// ジェローム・カール（1985年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1985年 化学賞の press release、カールの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const KARLE: NobelLaureate = {
  id: "karle",
  group: "world",
  name: "ジェローム・カール",
  reading: "じぇろーむ・かーる",
  nameEn: "Jerome Karle",
  year: 1985,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for their outstanding achievements in the development of direct methods for the determination of crystal structures",
  motivationJa:
    "結晶のつくりを決める「直接法」の発展での、すぐれた業績に対して（ハーバート・ハウプトマンと2分の1ずつ）",
  living: false,
  hitokoto:
    "ハウプトマンといっしょに、X線の写真から分子の形をじかにもとめる方法をつくった化学者。",
  data: [
    ["生まれ", "1918年6月18日、アメリカのニューヨーク"],
    ["亡くなった日", "2013年6月6日、アメリカのバージニア州アナンデール"],
    ["受賞", "1985年 ノーベル化学賞（ハウプトマンと2分の1ずつ）"],
    ["受賞のときの所属", "アメリカ海軍研究所（ワシントン）"],
    ["学び", "1933年 ニューヨーク市立大学に入学、1938年 ハーバード大学で修士、1944年 ミシガン大学で博士"],
    ["しごと", "ニューヨーク州の保健局、1946年からワシントンの研究所、1981〜84年 国際結晶学連合の会長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "結晶にX線を当てると、たくさんの点のもようが出る。点の明るさははかれるが、原子の場所を知るには、それぞれのX線の「位相」（波の山や谷のずれ）も必要だった。位相ははかることができず、これが大きななやみだった。",
      fig: "xtal-phase",
    },
    {
      title: "どう考えたか",
      body: "1950年代のはじめ、ハウプトマンとカールは、はかった明るさから位相をもとめる式をつくった。原子の電子のこさはマイナスにならないことや、はかった数が、わからない数よりずっと多いことを使った。",
      fig: "xtal-direct",
    },
    {
      title: "どう確かめられたか",
      body: "こうして、集めたデータからじかに分子の形をもとめられるようになった（直接法）。速いコンピューターとともに広く使われ、ノーベル財団の発表は、化学のいろいろな分野で分子の立体の形を知るのに役立っていると書いている。",
      fig: "xtal-use",
    },
  ],
  stories: [
    {
      title: "音楽のコンクール",
      body: "子どものころ、ニューヨークの音楽のコンクールに出た。でも、人前でひくのは自分に合わないと思った。",
    },
    {
      title: "通学で終わったピアノ",
      body: "1933年にニューヨーク市立大学に入った。毎日3時間の地下鉄の通学で、ピアノの練習ができなくなった。",
    },
    {
      title: "最初の小さな貢献",
      body: "大学を出て保健局ではたらいたとき、水道の水にふくまれるフッ素をはかる方法をつくった。これが広く使われる方法になった。",
    },
  ],
  impact: {
    lead: "直接法は、分子の立体の形を知る大切な方法になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "位相をもとめる式",
        value: "1950年代のはじめ",
        note: "はかった明るさから位相をもとめ、分子の形をじかに決められるようにした。",
        source: {
          label: "NobelPrize.org「Jerome Karle – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1985/karle/facts/",
        },
      },
      {
        label: "国際結晶学連合の会長",
        value: "1981〜1984年",
        note: "結晶の研究者の国際的な会の会長をつとめた。",
        source: {
          label: "NobelPrize.org「Jerome Karle – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1985/karle/biographical/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ハーバート・ハウプトマン（同じ年に受賞・共同研究）", href: "/learn/nobel/hauptman" },
    { label: "ドロシー・ホジキン（X線で分子の形を調べた）", href: "/learn/nobel/dhodgkin" },
    { label: "高校理科（化学・物質の構造）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1985年10月16日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1985/press-release/",
    },
    {
      label: "NobelPrize.org「Jerome Karle – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1985/karle/facts/",
    },
    {
      label: "NobelPrize.org「Jerome Karle – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1985/karle/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
