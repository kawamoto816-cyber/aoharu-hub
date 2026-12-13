import type { NobelLaureate } from "../types";

// ハンス・デーメルト（1989年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1989年 物理学賞の press release、ハンス・デーメルトの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const DEHMELT: NobelLaureate = {
  id: "dehmelt",
  group: "world",
  name: "ハンス・デーメルト",
  reading: "はんす・でーめると",
  nameEn: "Hans G. Dehmelt",
  year: 1989,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for the development of the ion trap technique",
  motivationJa:
    "イオンをとじこめる「わな」の技術を開発したことに対して（ヴォルフガング・パウルと4分の1ずつ。ノーマン・ラムジーが2分の1）",
  living: false,
  hitokoto:
    "電気と磁石の力のわなに電子をたった1つとじこめ、じっくり調べることに成功した物理学者。",
  data: [
    ["生まれ", "1922年9月9日、ドイツのゲルリッツ"],
    ["亡くなった日", "2017年3月7日、アメリカのワシントン州シアトル"],
    ["受賞", "1989年 ノーベル物理学賞（パウルと4分の1ずつ）"],
    ["受賞のときの所属", "ワシントン大学（アメリカのシアトル）"],
    ["学び", "ベルリンのグラウエン・クロスター・ギムナジウム（1940年 卒業）、1946年からゲッティンゲン大学で物理学（1948年 学位、のちに博士）"],
    ["しごと", "アメリカのデューク大学で研究、のちにワシントン大学（シアトル）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "電気をもつ原子（イオン）や電子は、とても速く動きまわるので、1つをじっくり調べるのはむずかしい。1つだけを長いあいだとじこめておければ、とても正確に調べられる。",
      fig: "trap-question",
    },
    {
      title: "どう考えたか",
      body: "1950年代、デーメルトは、磁石の力と電気の力を使って、イオンをせまい場所にとじこめておく「わな」（ペニング・トラップ）をつくった。",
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
      title: "10歳で古い学校へ",
      body: "1933年、10歳で、むずかしい入学試験に合格して、ベルリンでいちばん古いラテン語の学校に奨学金で入った。",
    },
    {
      title: "ラジオづくり",
      body: "10代のころ、ラジオの受信機をつくり、図書館の本で原子のしくみを学んで物理学への興味を深めた。",
    },
    {
      title: "パウルの実験室で",
      body: "1946〜48年ごろ、ゲッティンゲン大学でパウルがひきいる実験室で、有名な物理の実験をくり返すのを楽しんだ。",
    },
  ],
  impact: {
    lead: "イオンのわなは、1つの粒子をくわしく調べる道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "電子1つを見る",
        value: "1973年",
        note: "わなの中の電子1つを見て、その性質をとても正確にはかった。",
        source: {
          label: "NobelPrize.org「Press release（1989年10月12日）」",
          url: "https://www.nobelprize.org/prizes/physics/1989/press-release/",
        },
      },
      {
        label: "イオンのわな",
        value: "1950年代",
        note: "磁石と電気の力でイオンをとじこめる方法をつくった。",
        source: {
          label: "NobelPrize.org「Hans G. Dehmelt – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1989/dehmelt/facts/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ヴォルフガング・パウル（同じ年に受賞・ゲッティンゲンの実験室）", href: "/learn/nobel/wpaul" },
    { label: "ノーマン・ラムジー（同じ年に受賞）", href: "/learn/nobel/ramsey" },
    { label: "高校理科（物理・電磁気）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1989年10月12日）」",
      url: "https://www.nobelprize.org/prizes/physics/1989/press-release/",
    },
    {
      label: "NobelPrize.org「Hans G. Dehmelt – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1989/dehmelt/facts/",
    },
    {
      label: "NobelPrize.org「Hans G. Dehmelt – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1989/dehmelt/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
