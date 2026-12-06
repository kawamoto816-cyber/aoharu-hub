import type { NobelLaureate } from "../types";

// ジョージ・ウォールド（1967年 生理学・医学賞、3分の1。グラニト、ハートラインとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1967年の summary）で確かめた（2026-12-06）。
// 「分子の形」ということばは読んだページにないので、facts のことば（形を変えて別のものに変わる）にする。
// 亡くなった場所は facts だけなので書かない。図の1枚目はグラニトのページと同じものを使う。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const WALD: NobelLaureate = {
  id: "wald",
  group: "world",
  name: "ジョージ・ウォールド",
  reading: "じょーじ・うぉーるど",
  nameEn: "George Wald",
  year: 1967,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning the primary physiological and chemical visual processes in the eye",
  motivationJa:
    "目の中で起こる、ものを見るための最初の生理学的・化学的なしくみの発見に対して（グラニト、ハートラインとともに）",
  living: false,
  hitokoto:
    "目の網膜で光を感じる物質「ロドプシン」に、ビタミンAが大切な材料として入っていることを見つけた、アメリカの生化学者。",
  data: [
    ["生まれ", "1906年11月18日、アメリカのニューヨーク"],
    ["亡くなった日", "1997年4月12日"],
    ["受賞", "1967年 ノーベル生理学・医学賞（3分の1）"],
    ["受賞のときの所属", "ハーバード大学（アメリカ）"],
    ["学び", "1927年 ニューヨーク大学を卒業、1932年 コロンビア大学で博士"],
    ["しごと", "1934年から ハーバード大学、1948年から 生物学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "目の奥の網膜には、光を感じるたくさんの細胞がある。その細胞の中で、光はどのように感じとられるのか。",
      fig: "granit-eye",
    },
    {
      title: "どう考えたか",
      body: "1932〜1934年、ウォールドはドイツのベルリンで、網膜の中にビタミンAがあることをはじめて見つけた。スイスのチューリッヒのカラーの研究室で、そのことを確かめた。",
      fig: "wald-vitamin",
    },
    {
      title: "どう確かめられたか",
      body: "ビタミンAは、網膜の中で光を感じる物質「ロドプシン」の大切な材料だった。1930年代から1960年代の研究で、光がロドプシンの形を変え、別のものに変えるしくみを説明した。この変化が、神経の信号のもとになる。",
      fig: "wald-change",
    },
  ],
  stories: [
    {
      title: "移民の両親",
      body: "ニューヨークで、ヨーロッパから来た移民の両親のもとに生まれた。",
    },
    {
      title: "ヨーロッパの研究室めぐり",
      body: "1932〜1934年に、ベルリンのワールブルク、チューリッヒのカラー、ハイデルベルクのマイヤーホフの研究室で学んだ。",
    },
    {
      title: "夫婦で受けた賞",
      body: "1967年5月、妻のルース・ハバードとともに、チューリッヒ大学からパウル・カラー・メダルを受けた。",
    },
  ],
  impact: {
    lead: "光を感じる物質とビタミンAのかかわりを明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "網膜のビタミンA",
        value: "1932〜1934年",
        note: "網膜の中にビタミンAがあることをはじめて見つけた。",
        source: {
          label: "NobelPrize.org「George Wald – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1967/wald/biographical/",
        },
      },
      {
        label: "ロドプシンの変化",
        value: "1930〜1960年代",
        note: "光がロドプシンの形を変え、別のものに変えるしくみを説明した。",
        source: {
          label: "NobelPrize.org「George Wald – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1967/wald/facts/",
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
    { label: "ハートライン（同じ年に受賞）", href: "/learn/nobel/hartline" },
    { label: "カラー（ビタミンAの研究）", href: "/learn/nobel/karrer" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1967」",
      url: "https://www.nobelprize.org/prizes/medicine/1967/summary/",
    },
    {
      label: "NobelPrize.org「George Wald – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1967/wald/facts/",
    },
    {
      label: "NobelPrize.org「George Wald – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1967/wald/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
