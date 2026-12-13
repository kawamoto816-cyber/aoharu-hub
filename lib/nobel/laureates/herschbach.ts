import type { NobelLaureate } from "../types";

// ダドリー・ハーシュバック（1986年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1986年 化学賞の press release、ハーシュバックの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const HERSCHBACH: NobelLaureate = {
  id: "herschbach",
  group: "world",
  name: "ダドリー・ハーシュバック",
  reading: "だどりー・はーしゅばっく",
  nameEn: "Dudley R. Herschbach",
  year: 1986,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for their contributions concerning the dynamics of chemical elementary processes",
  motivationJa:
    "化学反応の一瞬におこる、基本的なできごとのしくみの研究に対して（李遠哲、ジョン・ポラニーと3人で受賞）",
  living: true,
  hitokoto:
    "分子の流れを交わらせてぶつけ、化学反応の一瞬を調べる方法を始めた化学者。子どものころは木の上から星を見ていた。",
  data: [
    ["生まれ", "1932年6月18日、アメリカのカリフォルニア州サンノゼ"],
    ["受賞", "1986年 ノーベル化学賞（李遠哲、ポラニーと3分の1ずつ）"],
    ["受賞のときの所属", "ハーバード大学（アメリカ）"],
    ["学び", "1954年 スタンフォード大学（数学）、1955年 同じ大学で化学の修士、1958年 ハーバード大学で博士"],
    ["しごと", "1959年 カリフォルニア大学バークレー校、1963年からハーバード大学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "化学反応では、分子どうしがぶつかって、新しい分子ができる。でも、ぶつかったその瞬間に何がおきているのか、くわしいことはわかっていなかった。",
      fig: "rd-question",
    },
    {
      title: "どう考えたか",
      body: "1960年代の終わりにかけて、ハーシュバックは、分子の流れを交わらせて反応をおこす方法を始めた。決まったエネルギーをもつ分子の流れ（分子線）を2本つくり、ななめに交わらせると、交わったところで反応がおこる。できた分子の動き、重さ、エネルギーをはかることで、反応の進み方を地図のように調べた。",
      fig: "rd-beams",
    },
    {
      title: "どう確かめられたか",
      body: "反応がおきる一瞬を調べる「反応動力学」という新しい分野が生まれた。ノーベル財団の発表は、ものが燃えるときの化学や、大気の化学の理解に役立つと書いている。",
      fig: "rd-use",
    },
  ],
  stories: [
    {
      title: "木の上の天文台",
      body: "9歳のとき、雑誌の天文の記事を読んで科学に心をひかれた。星の地図をつくり、庭の木の上から星を観察した。",
    },
    {
      title: "果樹園のある家で",
      body: "子どものころ、果樹園のある家で、牛の乳しぼりや、ニワトリやブタの世話、夏の果物つみをした。",
    },
    {
      title: "フットボールより勉強",
      body: "高校の化学の先生のおかげで化学に夢中になった。1950年、フットボールの奨学金ではなく、勉強の奨学金でスタンフォード大学に入った。",
    },
  ],
  impact: {
    lead: "反応の一瞬を調べる方法は、化学反応の理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "交わる分子線の方法",
        value: "1960年代の終わり",
        note: "分子の流れを交わらせて反応をおこし、できた分子をはかって反応を調べた。",
        source: {
          label: "NobelPrize.org「Dudley R. Herschbach – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1986/herschbach/facts/",
        },
      },
      {
        label: "ハーバード大学",
        value: "1963年から",
        note: "ハーバード大学で化学の教授をつとめた。",
        source: {
          label: "NobelPrize.org「Dudley R. Herschbach – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1986/herschbach/biographical/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "李遠哲（同じ年に受賞・共同研究）", href: "/learn/nobel/ytlee" },
    { label: "ジョン・ポラニー（同じ年に受賞）", href: "/learn/nobel/polanyi" },
    { label: "高校理科（化学・反応の速さ）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1986年10月15日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1986/press-release/",
    },
    {
      label: "NobelPrize.org「Dudley R. Herschbach – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1986/herschbach/facts/",
    },
    {
      label: "NobelPrize.org「Dudley R. Herschbach – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1986/herschbach/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
