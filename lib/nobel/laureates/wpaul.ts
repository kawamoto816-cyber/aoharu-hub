import type { NobelLaureate } from "../types";

// ヴォルフガング・パウル（1989年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1989年 物理学賞の press release、ヴォルフガング・パウルの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const WPAUL: NobelLaureate = {
  id: "wpaul",
  group: "world",
  name: "ヴォルフガング・パウル",
  reading: "ゔぉるふがんぐ・ぱうる",
  nameEn: "Wolfgang Paul",
  year: 1989,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for the development of the ion trap technique",
  motivationJa:
    "イオンをとじこめる「わな」の技術を開発したことに対して（ハンス・デーメルトと4分の1ずつ。ノーマン・ラムジーが2分の1）",
  living: false,
  hitokoto:
    "電気の力だけでイオンをとじこめる「パウル・トラップ」を考えた物理学者。",
  data: [
    ["生まれ", "1913年8月10日、ドイツのローレンツキルヒ"],
    ["亡くなった日", "1993年12月7日、ドイツのボン"],
    ["受賞", "1989年 ノーベル物理学賞（デーメルトと4分の1ずつ）"],
    ["受賞のときの所属", "ボン大学（ドイツ）"],
    ["学び", "ミュンヘンのギムナジウム、1932年からミュンヘン工科大学、のちにベルリン工科大学（1937年 学位、のちに博士）"],
    ["しごと", "1944年 ゲッティンゲン大学、1952年からボン大学の教授、1964〜67年 CERN の原子核物理部門の長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "電気をもつ原子（イオン）や電子は、とても速く動きまわるので、1つをじっくり調べるのはむずかしい。1つだけを長いあいだとじこめておければ、とても正確に調べられる。",
      fig: "trap-question",
    },
    {
      title: "どう考えたか",
      body: "1950年代、パウルは、すばやく向きがかわる電気の力を使って、イオンをとじこめる「わな」（パウル・トラップ）をつくった。",
      fig: "trap-hold",
    },
    {
      title: "どう確かめられたか",
      body: "1973年、デーメルトはわなの中の電子1つを見ることに成功した。電子の性質を10億分の数というとても高い正確さではかり、物理学の理論をためした。ノーベル財団の発表は、のちにイオン1つも見られるようになったと書いている。",
      fig: "trap-single",
    },
  ],
  stories: [
    {
      title: "ラテン語とギリシャ語",
      body: "ミュンヘンのギムナジウムで、ラテン語を9年、古代ギリシャ語を6年学んだ。",
    },
    {
      title: "まず精密機械の修業",
      body: "物理学者ゾンマーフェルトのすすめで、まず精密機械の修業をしてから、1932年に物理学を学び始めた。",
    },
    {
      title: "16年の師弟",
      body: "コップフェルマン先生のもとで16年間、原子核の性質を研究した。",
    },
  ],
  impact: {
    lead: "イオンのわなは、1つの粒子をくわしく調べる道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "パウル・トラップ",
        value: "1950年代",
        note: "電気の力でイオンをとじこめる方法をつくった。",
        source: {
          label: "NobelPrize.org「Wolfgang Paul – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1989/paul/facts/",
        },
      },
      {
        label: "ボン大学",
        value: "1952年から",
        note: "ボン大学の教授として物理学研究所をひきいた。",
        source: {
          label: "NobelPrize.org「Wolfgang Paul – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1989/paul/biographical/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ハンス・デーメルト（同じ年に受賞）", href: "/learn/nobel/dehmelt" },
    { label: "ノーマン・ラムジー（同じ年に受賞）", href: "/learn/nobel/ramsey" },
    { label: "高校理科（物理・電磁気）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1989年10月12日）」",
      url: "https://www.nobelprize.org/prizes/physics/1989/press-release/",
    },
    {
      label: "NobelPrize.org「Wolfgang Paul – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1989/paul/facts/",
    },
    {
      label: "NobelPrize.org「Wolfgang Paul – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1989/paul/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
