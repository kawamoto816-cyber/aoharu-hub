import type { NobelLaureate } from "../types";

// デイビッド・グロス（2004年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2004年 物理学賞の press release、デイビッド・グロスの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const DGROSS: NobelLaureate = {
  id: "dgross",
  group: "world",
  name: "デイビッド・グロス",
  reading: "でいびっど・ぐろす",
  nameEn: "David J. Gross",
  year: 2004,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for the discovery of asymptotic freedom in the theory of the strong interaction",
  motivationJa:
    "強い力の理論で、漸近的自由性を発見したことに対して（デイビッド・ポリツァー、フランク・ウィルチェックと3人で受賞）",
  living: true,
  hitokoto:
    "クォークを結びつける「強い力」が、はなれるほど強くなるしくみを示した物理学者。13歳ごろ、科学の本で物理に夢中になった。",
  data: [
    ["生まれ", "1941年2月19日、アメリカのワシントン"],
    ["受賞", "2004年 ノーベル物理学賞（ポリツァー、ウィルチェックと3分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア大学サンタバーバラ校 カブリ理論物理学研究所（アメリカ）"],
    ["学び", "エルサレムのヘブライ大学、1966年 カリフォルニア大学バークレー校で物理学の博士"],
    ["しごと", "1966年からハーバード大学、1969年からプリンストン大学、1996年からサンタバーバラの理論物理学研究所の所長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子核をつくる陽子や中性子は、クォークという、もっと小さな粒が3つ集まってできている。クォークどうしを結びつける「強い力」は、どのようにはたらくのかがなぞだった。",
      fig: "qcd-quarks",
    },
    {
      title: "どう考えたか",
      body: "1973年、グロス、ポリツァー、ウィルチェックは、クォークどうしはとても近いとほとんど自由な粒のようにふるまい、はなれるほど力が強くなることを示した（漸近的自由性）。ノーベル財団の発表は、これをゴムひもにたとえている。",
      fig: "qcd-rubber",
    },
    {
      title: "どう確かめられたか",
      body: "この発見は、量子色力学（QCD）という理論になり、素粒子の「標準模型」の一部になった。クォークがなぜ単独では見つからず、陽子や中性子の中に3つ組でいるのかも説明できるようになった。",
      fig: "qcd-standard",
    },
  ],
  stories: [
    {
      title: "13歳の物理",
      body: "13歳ごろ、科学をやさしく紹介する本を読んで、物理が大すきになった。",
    },
    {
      title: "数学を自分で",
      body: "数学を自分で学び、学校の数学の授業は出なくてよいことになった。",
    },
    {
      title: "本の虫",
      body: "テレビのない町で育ち、たくさんの本を読んだ。",
    },
  ],
  impact: {
    lead: "強い力のしくみの解明は、素粒子の標準模型を完成に近づけました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "漸近的自由性",
        value: "1973年",
        note: "クォークは近いと自由にふるまい、はなれると力が強くなることを示した。",
        source: {
          label: "NobelPrize.org「Press release（2004年10月5日）」",
          url: "https://www.nobelprize.org/prizes/physics/2004/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "フランク・ウィルチェック（同じ年に受賞）", href: "/learn/nobel/wilczek" },
    { label: "マレー・ゲルマン（クォークの考え）", href: "/learn/nobel/gellmann" },
    { label: "高校理科（物理・原子と原子核）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2004年10月5日）」",
      url: "https://www.nobelprize.org/prizes/physics/2004/press-release/",
    },
    {
      label: "NobelPrize.org「David J. Gross – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2004/gross/facts/",
    },
    {
      label: "NobelPrize.org「David J. Gross – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2004/gross/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
