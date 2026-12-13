import type { NobelLaureate } from "../types";

// ポール・ディラック（1933年 物理学賞、シュレーディンガーと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1933年の summary）で確かめた（2026-12-05）。
// 「反物質」という言葉は読んだページにないので書かない。ディラック方程式の式そのものも書かない。
// 亡くなった場所は facts だけなので書かない。

export const DIRAC: NobelLaureate = {
  id: "dirac",
  group: "world",
  name: "ポール・ディラック",
  reading: "ぽーる・でぃらっく",
  nameEn: "Paul Adrien Maurice Dirac",
  year: 1933,
  field: "physics",
  share: 1 / 2,
  motivationEn: "for the discovery of new productive forms of atomic theory",
  motivationJa:
    "原子の理論の、新しく実りの多い形を見つけたことに対して（シュレーディンガーと半分ずつ）",
  living: false,
  hitokoto:
    "量子論とアインシュタインの相対性理論を1つにまとめた式をつくった人。その式から、電子と同じで電気がプラスのつぶ（陽電子）があるはずだと考え、のちに実験で見つかった。",
  photo: {
    src: "/media/nobel/dirac.jpg",
    width: 400,
    height: 590,
    alt: "男性の白黒の肖像写真",
    caption: "ポール・ディラック（1933年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Paul_Dirac,_1933.jpg",
    },
  },
  data: [
    ["生まれ", "1902年8月8日、イギリスのブリストル"],
    ["亡くなった日", "1984年10月20日"],
    ["受賞", "1933年 ノーベル物理学賞（シュレーディンガーと半分ずつ）"],
    ["受賞のときの所属", "ケンブリッジ大学"],
    [
      "学び",
      "ブリストル大学（1921年 電気工学の学位、そのあと数学を2年）、ケンブリッジ大学（1926年 博士）",
    ],
    [
      "しごと",
      "1932年 ケンブリッジ大学のルーカス教授（数学）、1930年 王立協会の会員",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1925〜1926年、原子の中の電子のエネルギーの段を正しくあらわす量子論が生まれた。でも、その式は、アインシュタインの相対性理論に合うように作りかえる必要があった。",
      fig: "dirac-question",
    },
    {
      title: "どう考えたか",
      body: "ディラックは1928年、相対性理論と完全に合う量子論の式をつくった。シュレーディンガーの式に、特殊相対性理論をとり入れたものだ。この式は、相対性理論と量子論の実り多いむすびつきといわれる。",
      fig: "dirac-merge",
    },
    {
      title: "どう確かめられたか",
      body: "式の答えの中に、電子と同じだが、電気がプラスのつぶをあらわすものがあった。このつぶは「陽電子」とよばれ、1932年、アンダーソンが実験で見つけた。",
      fig: "dirac-positron",
    },
  ],
  stories: [
    {
      title: "電気工学から数学へ",
      body: "はじめはブリストル大学で電気工学を学び、1921年に学位をとった。そのあと2年間数学を学び、ケンブリッジ大学で研究を始めた。",
    },
    {
      title: "ハイゼンベルクと日本へ",
      body: "1929年、アメリカで5か月すごしたあと、世界を1周した。そのとき、ハイゼンベルクといっしょに日本をおとずれ、シベリアを通って帰った。",
    },
    {
      title: "ルーカス教授",
      body: "1932年、ケンブリッジ大学の「ルーカス教授（数学）」になった。本『量子力学の原理』（1930年）は、第3版（1947年）まで出された。",
    },
  ],
  impact: {
    lead: "ディラックの式は、相対性理論と量子論をむすびつけ、新しいつぶ（陽電子）の存在を予言しました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "相対性理論に合う量子論",
        value: "1928年",
        note: "電子をあらわす新しい式をつくった。",
        source: {
          label: "NobelPrize.org「Paul A.M. Dirac – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1933/dirac/facts/",
        },
      },
      {
        label: "陽電子の発見",
        value: "1932年",
        note: "アンダーソンが実験で見つけ、1933年にはつぶの対ができる現象などでも確かめられた。",
        source: {
          label: "NobelPrize.org「Paul A.M. Dirac – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1933/dirac/biographical/",
        },
      },
    ],
    moneyNote:
      "ディラックの理論の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "チャンドラセカール（コペンハーゲン行きをすすめた）", href: "/learn/nobel/chandrasekhar" },
    { label: "高校理科（物理・原子）", href: "/learn/ko-rika" },
    {
      label: "シュレーディンガー（波動方程式）",
      href: "/learn/nobel/schrodinger",
    },
    { label: "ハイゼンベルク（量子力学）", href: "/learn/nobel/heisenberg" },
    { label: "アインシュタイン（相対性理論）", href: "/learn/nobel/einstein" },
    { label: "アンダーソン（陽電子の発見）", href: "/learn/nobel/canderson" },
    {
      label: "ラム（理論とのずれ「ラムシフト」を測った）",
      href: "/learn/nobel/lamb",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1933」",
      url: "https://www.nobelprize.org/prizes/physics/1933/summary/",
    },
    {
      label: "NobelPrize.org「Paul A.M. Dirac – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1933/dirac/facts/",
    },
    {
      label: "NobelPrize.org「Paul A.M. Dirac – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1933/dirac/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
