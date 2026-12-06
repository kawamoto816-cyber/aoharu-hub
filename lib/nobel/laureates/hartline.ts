import type { NobelLaureate } from "../types";

// ケファー・ハートライン（1967年 生理学・医学賞、3分の1。グラニト、ウォールドとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1967年の summary）で確かめた（2026-12-06）。
// 動物は、受賞の研究の中心になったカブトガニの目だけを書く（ほかの動物の実験は書かない）。
// 「側抑制」ということばは読んだページにないので、facts のことば（まわりの細胞の信号がおさえられる）にする。
// 亡くなった場所は facts だけなので書かない。図の1枚目はグラニトのページと同じものを使う。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const HARTLINE: NobelLaureate = {
  id: "hartline",
  group: "world",
  name: "ケファー・ハートライン",
  reading: "けふぁー・はーとらいん",
  nameEn: "Haldan Keffer Hartline",
  year: 1967,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning the primary physiological and chemical visual processes in the eye",
  motivationJa:
    "目の中で起こる、ものを見るための最初の生理学的・化学的なしくみの発見に対して（グラニト、ウォールドとともに）",
  living: false,
  hitokoto:
    "目の細胞が光で強く反応すると、まわりの細胞の信号がおさえられることを示し、明るさのちがい（コントラスト）を見るしくみを明らかにした、アメリカの生理学者。",
  data: [
    ["生まれ", "1903年12月22日、アメリカのブルームズバーグ"],
    ["亡くなった日", "1983年3月17日"],
    ["受賞", "1967年 ノーベル生理学・医学賞（3分の1）"],
    ["受賞のときの所属", "ロックフェラー大学（アメリカ）"],
    [
      "学び",
      "1923年 ラファイエット大学を卒業、1927年 ジョンズ・ホプキンス大学で医学の学位",
    ],
    [
      "しごと",
      "1931年から ペンシルベニア大学、1949年 ジョンズ・ホプキンス大学の教授、1953年 ロックフェラー研究所の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "目の奥の網膜には、光を感じるたくさんの細胞がある。化学と電気の信号がつながりかわって、ものが見えるという感じになる。",
      fig: "granit-eye",
    },
    {
      title: "どう考えたか",
      body: "1931年から、ハートラインはカブトガニの目で、1本1本の視神経のせんいの電気の反応を調べはじめた。1950年ごろには、目の細胞の信号が、神経細胞のあみの中でどう処理されるかを調べた。",
      fig: "hartline-network",
    },
    {
      title: "どう確かめられたか",
      body: "1つの細胞が光で強く反応すると、まわりの細胞からの信号がおさえられることを示した。これで、明るさのちがい（コントラスト）を見るしくみがわかりやすくなった。",
      fig: "hartline-contrast",
    },
  ],
  stories: [
    {
      title: "父の影響",
      body: "父は生物学の教授で、天文学や地質学にも関心をもっていた。父のおかげで自然科学に興味をもった。",
    },
    {
      title: "はじめての論文",
      body: "大学の生物学の先生にすすめられて研究を始め、はじめての論文は、陸にすむ小さな生き物（ワラジムシのなかま）の、光への反応についてだった。",
    },
    {
      title: "ドイツでも学ぶ",
      body: "1929年からの留学では、ドイツのライプツィヒ大学でハイゼンベルクのゼミに、ミュンヘン大学でゾンマーフェルトの講義に出た。",
    },
  ],
  impact: {
    lead: "目の細胞どうしが信号をおさえ合うことで、明るさのちがいがはっきり見えるしくみを明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "1本の神経のせんい",
        value: "1931年から",
        note: "1本1本の視神経のせんいの電気の反応を記録した。",
        source: {
          label: "NobelPrize.org「H. Keffer Hartline – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1967/hartline/biographical/",
        },
      },
      {
        label: "コントラストのしくみ",
        value: "1950年ごろ",
        note: "1つの細胞が反応すると、まわりの細胞の信号がおさえられることを示した。",
        source: {
          label: "NobelPrize.org「H. Keffer Hartline – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1967/hartline/facts/",
        },
      },
    ],
    moneyNote:
      "目のしくみの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（目のつくりと光）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・受容器）", href: "/learn/ko-rika" },
    { label: "グラニト（同じ年に受賞）", href: "/learn/nobel/granit" },
    {
      label: "ハイゼンベルク（ライプツィヒのゼミ）",
      href: "/learn/nobel/heisenberg",
    },
    { label: "ウォールド（同じ年に受賞）", href: "/learn/nobel/wald" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1967」",
      url: "https://www.nobelprize.org/prizes/medicine/1967/summary/",
    },
    {
      label: "NobelPrize.org「H. Keffer Hartline – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1967/hartline/facts/",
    },
    {
      label: "NobelPrize.org「H. Keffer Hartline – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1967/hartline/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
