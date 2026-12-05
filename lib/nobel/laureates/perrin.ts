import type { NobelLaureate } from "../types";

// ジャン・ペラン（1926年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1926年の summary）で確かめた（2026-12-05）。
// 陰極線の研究の年（1895年など）や、アボガドロ数の値は読んだページにないので書かない。

export const PERRIN: NobelLaureate = {
  id: "perrin",
  group: "world",
  name: "ジャン・ペラン",
  reading: "じゃん・ぺらん",
  nameEn: "Jean Baptiste Perrin",
  year: 1926,
  field: "physics",
  share: 1,
  motivationEn:
    "for his work on the discontinuous structure of matter, and especially for his discovery of sedimentation equilibrium",
  motivationJa:
    "物質がつぶ（原子や分子）でできていることを示す研究、とくに「沈降平衡」の発見に対して（単独受賞）",
  living: false,
  hitokoto:
    "水の中の小さなつぶのゆれ（ブラウン運動）や、つぶがしずむようすを実験で調べ、原子や分子が本当にあることを、うたがいなく示した人。",
  photo: {
    src: "/media/nobel/perrin.jpg",
    width: 400,
    height: 526,
    alt: "あごひげの男性の白黒の肖像写真",
    caption: "ジャン・ペラン（1926年）",
    credit: {
      via: "Wikimedia Commons",
      author: "Agence de presse Meurisse",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Jean_Perrin_1926.jpg",
    },
  },
  data: [
    ["生まれ", "1870年9月30日、フランスのリール"],
    ["亡くなった日", "1942年4月17日、アメリカのニューヨーク"],
    ["受賞", "1926年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "ソルボンヌ（パリ大学）"],
    ["学び", "高等師範学校（1897年 博士）"],
    ["しごと", "1897年 パリ大学の講師、1910〜1940年 パリ大学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "物質は、目に見えないほど小さなつぶ（原子や分子）でできている、という考えがあった。けれど、そのつぶは本当にあるのだろうか。それを実験で示すのはむずかしかった。",
      fig: "perrin-question",
    },
    {
      title: "どう考えたか",
      body: "アインシュタインは、水の中の小さなつぶがふらふらゆれる「ブラウン運動」は、水の分子がぶつかるからだと考えた。ペランは、それを実験でたしかめようとした。",
      fig: "perrin-brown",
    },
    {
      title: "どう確かめられたか",
      body: "1908年、液の中にうかぶ小さなつぶは、全部が底にしずむのではなく、高さによって決まったわりあいで分かれる（沈降平衡）ことを示した。これでアボガドロ数を計算でき、物質がつぶでできていることが、うたがいなく示された。",
      fig: "perrin-sediment",
    },
  ],
  stories: [
    {
      title: "陰極線の正体",
      body: "はじめの研究では、真空の管の中を走る「陰極線」が、マイナスの電気をもったつぶであることを示した。",
    },
    {
      title: "本『原子』",
      body: "1913年に書いた本『原子（Les Atomes）』は、1936年までに3万部売れた。",
    },
    {
      title: "科学の研究所をつくる",
      body: "フランス国立科学研究センター（CNRS）や、科学館「発見の宮殿」をつくった。1940年、ドイツ軍がフランスに入るとアメリカへのがれ、1942年にそこでなくなった。1948年、遺体はフランスにもどされ、パンテオンにほうむられた。",
    },
  ],
  impact: {
    lead: "ペランの実験は、原子や分子が本当にあることを示す決め手になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "沈降平衡の実験",
        value: "1908年",
        note: "液の中のつぶの分かれ方を調べた。",
        source: {
          label: "NobelPrize.org「Jean Baptiste Perrin – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1926/perrin/facts/",
        },
      },
      {
        label: "本『原子』の発行部数",
        value: "3万部",
        note: "1913年の出版から1936年までに売れた数。",
        source: {
          label: "NobelPrize.org「Jean Baptiste Perrin – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1926/perrin/biographical/",
        },
      },
    ],
    moneyNote:
      "この研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（原子と分子）", href: "/learn/chu-rika" },
    {
      label: "アインシュタイン（ブラウン運動の理論）",
      href: "/learn/nobel/einstein",
    },
    { label: "ジグモンディ（コロイドのつぶ）", href: "/learn/nobel/zsigmondy" },
    { label: "スヴェドベリ（超遠心機）", href: "/learn/nobel/svedberg" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1926」",
      url: "https://www.nobelprize.org/prizes/physics/1926/summary/",
    },
    {
      label: "NobelPrize.org「Jean Baptiste Perrin – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1926/perrin/facts/",
    },
    {
      label: "NobelPrize.org「Jean Baptiste Perrin – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1926/perrin/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
