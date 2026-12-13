import type { NobelLaureate } from "../types";

// フランク・ウィルチェック（2004年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2004年 物理学賞の press release、フランク・ウィルチェックの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const WILCZEK: NobelLaureate = {
  id: "wilczek",
  group: "world",
  name: "フランク・ウィルチェック",
  reading: "ふらんく・うぃるちぇっく",
  nameEn: "Frank Wilczek",
  year: 2004,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for the discovery of asymptotic freedom in the theory of the strong interaction",
  motivationJa:
    "強い力の理論で、漸近的自由性を発見したことに対して（デイビッド・グロス、デイビッド・ポリツァーと3人で受賞）",
  living: true,
  hitokoto:
    "大学院生のとき、グロスとともにクォークの「強い力」のしくみを発見した物理学者。子どものころから大きな数を考えるのがすきだった。",
  data: [
    ["生まれ", "1951年5月15日、アメリカのニューヨーク"],
    ["受賞", "2004年 ノーベル物理学賞（グロス、ポリツァーと3分の1ずつ）"],
    ["受賞のときの所属", "マサチューセッツ工科大学（アメリカ）"],
    ["学び", "シカゴ大学（数学）、1974年 プリンストン大学で物理学の博士"],
    ["しごと", "プリンストン大学などをへて、マサチューセッツ工科大学"],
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
      title: "おこづかいの工夫",
      body: "小さいころ、1セント、5セント、10セント玉を、ややこしいやり方で交換して得をしようとした。",
    },
    {
      title: "とても大きな数",
      body: "とても大きな数をつくるために、自分でくり返しの計算の方法を考えた。",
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
    { label: "デイビッド・グロス（同じ年に受賞）", href: "/learn/nobel/dgross" },
    { label: "リチャード・ファインマン（パーティーのエピソード）", href: "/learn/nobel/feynman" },
    { label: "マレー・ゲルマン（クォークの考え）", href: "/learn/nobel/gellmann" },
    { label: "高校理科（物理・原子と原子核）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2004年10月5日）」",
      url: "https://www.nobelprize.org/prizes/physics/2004/press-release/",
    },
    {
      label: "NobelPrize.org「Frank Wilczek – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2004/wilczek/facts/",
    },
    {
      label: "NobelPrize.org「Frank Wilczek – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2004/wilczek/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
