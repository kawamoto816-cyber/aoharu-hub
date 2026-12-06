import type { NobelLaureate } from "../types";

// ユージン・ウィグナー（1963年 物理学賞、半分。のこり半分はゲッパート＝メイヤーとイェンゼン）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1963年の summary）で確かめた（2026-12-06）。
// 対称性の研究の中身は読んだページに書かれていないので、受賞理由のことばだけを書く。
// 戦争中のしごと・原子力の委員会・それにかかわる賞は書かない。博士の年は資料にないので書かない。
// 生まれた国は facts「オーストリア＝ハンガリー（今のハンガリー）」、biographical「ハンガリー」なので、facts の書き方にする。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const WIGNER: NobelLaureate = {
  id: "wigner",
  group: "world",
  name: "ユージン・ウィグナー",
  reading: "ゆーじん・うぃぐなー",
  nameEn: "Eugene Paul Wigner",
  year: 1963,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for his contributions to the theory of the atomic nucleus and the elementary particles, particularly through the discovery and application of fundamental symmetry principles",
  motivationJa:
    "原子核と素粒子の理論への貢献、とくに基本的な対称性の原理の発見と応用に対して（のこり半分はゲッパート＝メイヤーとイェンゼン）",
  living: false,
  hitokoto:
    "原子核の陽子と中性子をまとめる力が、近いととても強く、はなれるととても弱いことを見つけた、ハンガリー生まれの物理学者。",
  data: [
    [
      "生まれ",
      "1902年11月17日、ブダペスト（当時のオーストリア＝ハンガリー、今のハンガリー）",
    ],
    ["亡くなった日", "1995年1月1日"],
    ["受賞", "1963年 ノーベル物理学賞（半分）"],
    ["受賞のときの所属", "プリンストン大学（アメリカ）"],
    ["学び", "ベルリン工科大学（Technische Hochschule Berlin）で工学博士"],
    ["しごと", "1938年から1971年まで、プリンストン大学の数理物理学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "中性子が見つかったあと、原子核は陽子と中性子（核子）でできていて、核子どうしをまとめる力がはたらいていることがわかってきた。",
      fig: "wigner-nucleus",
    },
    {
      title: "どう考えたか",
      body: "1933年、ウィグナーは、核子をまとめる力が、はなれているときはとても弱く、原子核の中のように近いときはとても強いことを見つけた。",
      fig: "wigner-range",
    },
    {
      title: "どう確かめられたか",
      body: "核子どうしの力は、陽子でも中性子でも同じであることなど、核子と力の性質をいくつも説明した。受賞理由には「基本的な対称性の原理の発見と応用」とある。",
      fig: "wigner-same",
    },
  ],
  stories: [
    {
      title: "アメリカの市民に",
      body: "1937年1月8日に、アメリカの市民になった。",
    },
    {
      title: "33年間の教授",
      body: "1938年から1971年まで、プリンストン大学で数理物理学の教授をつとめた。",
    },
    {
      title: "たくさんの賞",
      body: "ドイツ物理学会のマックス・プランク・メダルや、アメリカ国家科学賞（1969年）を受け、約20の大学などから名誉学位を受けた。",
    },
  ],
  impact: {
    lead: "原子核をまとめる力の性質を明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "核子をまとめる力",
        value: "1933年",
        note: "近いととても強く、はなれるととても弱い力だと見つけた。",
        source: {
          label: "NobelPrize.org「Eugene Wigner – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1963/wigner/facts/",
        },
      },
      {
        label: "アメリカ物理学会",
        value: "副会長・会長",
        note: "アメリカ物理学会の副会長と会長をつとめた。",
        source: {
          label: "NobelPrize.org「Eugene Wigner – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1963/wigner/biographical/",
        },
      },
    ],
    moneyNote:
      "原子核の理論の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（原子のつくり）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子核）", href: "/learn/ko-rika" },
    { label: "湯川秀樹（核子をまとめる力）", href: "/learn/nobel/yukawa" },
    { label: "チャドウィック（中性子の発見）", href: "/learn/nobel/chadwick" },
    { label: "イェンゼン（同じ年に受賞）", href: "/learn/nobel/jensen" },
    {
      label: "ゲッパート＝メイヤー（同じ年に受賞）",
      href: "/learn/nobel/goeppertmayer",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1963」",
      url: "https://www.nobelprize.org/prizes/physics/1963/summary/",
    },
    {
      label: "NobelPrize.org「Eugene Wigner – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1963/wigner/facts/",
    },
    {
      label: "NobelPrize.org「Eugene Wigner – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1963/wigner/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
