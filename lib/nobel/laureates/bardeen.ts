import type { NobelLaureate } from "../types";

// ジョン・バーディーン（1956年・1972年 物理学賞。同じ分野で2回受賞）。「世界の受賞者」。
// 事実は nobelprize.org（1956年・1972年の facts、1972年の biographical、両年の summary）で確かめた（2026-12-08）。
// 1956年の biographical は読めなかった。研究の説明は facts のことばだけ。
// 1941〜45年の軍の研究所でのしごとは書かない。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const BARDEEN: NobelLaureate = {
  id: "bardeen",
  group: "world",
  name: "ジョン・バーディーン",
  reading: "じょん・ばーでぃーん",
  nameEn: "John Bardeen",
  year: 1956,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for their researches on semiconductors and their discovery of the transistor effect",
  motivationJa:
    "半導体の研究とトランジスタ効果の発見に対して（1956年。1972年には超伝導の BCS理論で2度目の受賞）",
  living: false,
  hitokoto:
    "半導体の増幅器（トランジスタ）をつくり、のちに超伝導のしくみも説明した。物理学賞を2回受けた物理学者。",
  data: [
    ["生まれ", "1908年5月23日、アメリカのウィスコンシン州マディソン"],
    ["亡くなった日", "1991年1月30日"],
    [
      "受賞",
      "1956年 ノーベル物理学賞（トランジスタ。3人で受賞）、1972年 ノーベル物理学賞（BCS理論。3人で受賞）",
    ],
    ["受賞のときの所属", "イリノイ大学（2回とも）"],
    [
      "学び",
      "1928年 ウィスコンシン大学（電気工学）、1936年 プリンストン大学で博士（数理物理。ウィグナーのもと）",
    ],
    [
      "しごと",
      "ガルフ研究所、ハーバード大学、ミネソタ大学、1945〜1951年 ベル電話研究所、1951年から イリノイ大学",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "電気の信号を大きくする増幅器には、電子管が使われていた。もっと小さく、むだの少ない増幅器をつくるために、半導体が使えないかと期待されていた。",
      fig: "bardeen-tube",
    },
    {
      title: "どう考えたか",
      body: "量子力学によって、物質の性質が新しく理解できるようになった。その考えを使って、半導体の中で電気がどう流れるかを調べた。",
      fig: "bardeen-semi",
    },
    {
      title: "どう確かめられたか",
      body: "1947年、バーディーンとブラッテンが半導体の増幅器をつくり、ショックレーがさらに発展させた。この部品は「トランジスタ」と名づけられた。のちの1957年には、クーパー、シュリーファーと超伝導の理論（BCS理論）もまとめた。",
      fig: "bardeen-twice",
    },
  ],
  stories: [
    {
      title: "電気工学から物理へ",
      body: "ウィスコンシン大学で電気工学を学び、プリンストン大学ではウィグナーのもとで数理物理の博士になった。",
    },
    {
      title: "ベル研究所からイリノイへ",
      body: "1945〜1951年にベル電話研究所で半導体を研究し、1951年からイリノイ大学の電気工学と物理学の教授になった。2回のノーベル賞は、どちらもイリノイ大学にいたときの受賞。",
    },
  ],
  impact: {
    lead: "トランジスタと超伝導の理論、2つの大きな仕事をしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "トランジスタ",
        value: "1947年",
        note: "ブラッテンと半導体の増幅器をつくった。",
        source: {
          label: "NobelPrize.org「John Bardeen – Facts（1956）」",
          url: "https://www.nobelprize.org/prizes/physics/1956/bardeen/facts/",
        },
      },
      {
        label: "BCS理論",
        value: "1957年",
        note: "クーパー、シュリーファーと超伝導の理論をまとめた。",
        source: {
          label: "NobelPrize.org「John Bardeen – Facts（1972）」",
          url: "https://www.nobelprize.org/prizes/physics/1972/bardeen/facts/",
        },
      },
    ],
    moneyNote:
      "トランジスタの経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "ロバート・シュリーファー（1972年に一緒に受賞。大学院での教え子）",
      href: "/learn/nobel/schrieffer",
    },
    { label: "中学理科（電流と回路）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・半導体）", href: "/learn/ko-rika" },
    {
      label: "ウィリアム・ショックレー（1956年に一緒に受賞）",
      href: "/learn/nobel/shockley",
    },
    {
      label: "レオン・クーパー（1972年に一緒に受賞）",
      href: "/learn/nobel/cooper",
    },
    {
      label: "ユージン・ウィグナー（プリンストンでの先生）",
      href: "/learn/nobel/wigner",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1956」",
      url: "https://www.nobelprize.org/prizes/physics/1956/summary/",
    },
    {
      label: "NobelPrize.org「John Bardeen – Facts（1956）」",
      url: "https://www.nobelprize.org/prizes/physics/1956/bardeen/facts/",
    },
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1972」",
      url: "https://www.nobelprize.org/prizes/physics/1972/summary/",
    },
    {
      label: "NobelPrize.org「John Bardeen – Facts（1972）」",
      url: "https://www.nobelprize.org/prizes/physics/1972/bardeen/facts/",
    },
    {
      label: "NobelPrize.org「John Bardeen – Biographical（1972）」",
      url: "https://www.nobelprize.org/prizes/physics/1972/bardeen/biographical/",
    },
  ],
  checkedAt: "2026-12-08",
};
