import type { NobelLaureate } from "../types";

// ハーバート・ハウプトマン（1985年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1985年 化学賞の press release、ハウプトマンの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const HAUPTMAN: NobelLaureate = {
  id: "hauptman",
  group: "world",
  name: "ハーバート・ハウプトマン",
  reading: "はーばーと・はうぷとまん",
  nameEn: "Herbert A. Hauptman",
  year: 1985,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for their outstanding achievements in the development of direct methods for the determination of crystal structures",
  motivationJa:
    "結晶のつくりを決める「直接法」の発展での、すぐれた業績に対して（ジェローム・カールと2分の1ずつ）",
  living: false,
  hitokoto:
    "数学の力で、X線の写真から分子の形をじかにもとめる方法をつくった数学者。",
  data: [
    ["生まれ", "1917年2月14日、アメリカのニューヨーク"],
    ["亡くなった日", "2011年10月23日、アメリカのニューヨーク州バッファロー"],
    ["受賞", "1985年 ノーベル化学賞（カールと2分の1ずつ）"],
    ["受賞のときの所属", "バッファロー医学財団（アメリカのニューヨーク州）"],
    ["学び", "1937年 ニューヨーク市立大学（数学）、1939年 コロンビア大学で数学の修士、1954年までにメリーランド大学で博士"],
    ["しごと", "1947年からワシントンの研究所でカールと共同研究、1970年からバッファロー医学財団（1972年 研究所長）"],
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
      title: "字をおぼえたときから",
      body: "科学と数学への興味は、字が読めるようになったころから始まったという。1935年には数学の賞をとった。",
    },
    {
      title: "数学と化学のコンビ",
      body: "1947年からカールと研究した。ハウプトマンの数学と、カールの物理化学が、うまくかみ合った。",
    },
    {
      title: "1953年の本",
      body: "1953年、カールとともに、位相の問題を解く本を出した。確率の考えを使ったことが大切なアイデアだった。",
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
          label: "NobelPrize.org「Herbert A. Hauptman – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1985/hauptman/facts/",
        },
      },
      {
        label: "いろいろな化学で",
        value: "分子の立体の形",
        note: "ノーベル財団の発表は、無機化学、有機化学、天然物の化学などで使われていると書いている。",
        source: {
          label: "NobelPrize.org「Press release（1985年10月16日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1985/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジェローム・カール（同じ年に受賞・共同研究）", href: "/learn/nobel/karle" },
    { label: "ドロシー・ホジキン（X線で分子の形を調べた）", href: "/learn/nobel/dhodgkin" },
    { label: "高校理科（化学・物質の構造）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1985年10月16日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1985/press-release/",
    },
    {
      label: "NobelPrize.org「Herbert A. Hauptman – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1985/hauptman/facts/",
    },
    {
      label: "NobelPrize.org「Herbert A. Hauptman – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1985/hauptman/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
