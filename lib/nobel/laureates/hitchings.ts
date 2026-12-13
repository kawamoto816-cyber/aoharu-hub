import type { NobelLaureate } from "../types";

// ジョージ・ヒッチングス（1988年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1988年 生理学・医学賞の press release、ヒッチングスの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const HITCHINGS: NobelLaureate = {
  id: "hitchings",
  group: "world",
  name: "ジョージ・ヒッチングス",
  reading: "じょーじ・ひっちんぐす",
  nameEn: "George H. Hitchings",
  year: 1988,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries of important principles for drug treatment",
  motivationJa:
    "くすりによる治療の大切な考え方を発見したことに対して（ジェームズ・ブラック、ガートルード・エリオンと3人で受賞）",
  living: false,
  hitokoto:
    "エリオンといっしょに、病気の細胞だけをねらうくすりのつくり方を生み出した人。高校の卒業式ではパスツールについて話した。",
  data: [
    ["生まれ", "1905年4月18日、アメリカのワシントン州ホキアム"],
    ["亡くなった日", "1998年2月27日、アメリカのノースカロライナ州チャペルヒル"],
    ["受賞", "1988年 ノーベル生理学・医学賞（ブラック、エリオンと3分の1ずつ）"],
    ["受賞のときの所属", "ウェルカム研究所（アメリカのノースカロライナ州）"],
    ["学び", "1927年 ワシントン大学（化学）、1928年 修士、1933年 ハーバード大学で博士"],
    ["しごと", "1942年からウェルカム研究所の生化学部門の長、1967年 研究担当の副社長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "それまでのくすりの多くは、自然にある物質を少しずつかえてつくられていた。体の細胞のはたらきや、病気の細胞とふつうの細胞のちがいを知って、そこからくすりを考えることはできないだろうか。",
      fig: "drug-receptor",
    },
    {
      title: "どう考えたか",
      body: "1945年ごろから、エリオンとヒッチングスは、ふつうの細胞と、がんの細胞、細菌、ウイルスなどで、DNA などのもと（核酸）のつくり方がちがうことに目をつけた。そのちがいをねらって、病気の細胞だけのはたらきを止めるくすりを考えた。",
      fig: "drug-nucleic",
    },
    {
      title: "どう確かめられたか",
      body: "こうして、白血病（1950〜51年）、マラリア（1950年）、移植のときの拒絶をおさえるくすり（1957年）、痛風（1963年）、細菌の感染（1956年）、ヘルペスウイルスの感染（1977年）などのくすりが生まれた。",
      fig: "drug-list",
    },
  ],
  stories: [
    {
      title: "卒業式でパスツールを語る",
      body: "高校の卒業式のスピーチで、細菌の研究で知られるパスツールの一生について話した。",
    },
    {
      title: "いろいろな友だち",
      body: "シアトルの高校には、いろいろな文化をもつ生徒がいて、だれとでも気楽につきあえるようになった。",
    },
    {
      title: "海の研究所で",
      body: "1927年の夏、修士の研究のため、海辺の生物研究所で研究した。",
    },
  ],
  impact: {
    lead: "体のしくみから考えてくすりをつくる方法は、たくさんの病気の治療を大きくかえました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "病気の細胞をねらうくすり",
        value: "1950年代から",
        note: "ふつうの細胞と病気の細胞のちがいをもとに、くすりをつくる方法を生み出した。",
        source: {
          label: "NobelPrize.org「George H. Hitchings – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1988/hitchings/facts/",
        },
      },
      {
        label: "ウェルカム研究所",
        value: "1942年から",
        note: "生化学の部門の長として、エリオンとともに研究をひきいた。",
        source: {
          label: "NobelPrize.org「George H. Hitchings – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1988/hitchings/biographical/",
        },
      },
    ],
    moneyNote:
      "くすりの研究の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ガートルード・エリオン（同じ年に受賞・共同研究）", href: "/learn/nobel/elion" },
    { label: "ジェームズ・ブラック（同じ年に受賞）", href: "/learn/nobel/jblack" },
    { label: "中学理科（体のつくりとはたらき）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1988年）」",
      url: "https://www.nobelprize.org/prizes/medicine/1988/press-release/",
    },
    {
      label: "NobelPrize.org「George H. Hitchings – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1988/hitchings/facts/",
    },
    {
      label: "NobelPrize.org「George H. Hitchings – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1988/hitchings/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
