import type { NobelLaureate } from "../types";

// レオン・クーパー（1972年 物理学賞、バーディーン・シュリーファーと3人で受賞）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1972年の summary）で確かめた（2026-12-08）。
// 研究の説明は facts のことばだけ（極低温で電気抵抗がなくなる。1957年に3人で理論。電子と結晶の原子の相互作用で電子が対になる）。
// 「クーパー対」という語はページにないので使わない。軍事の話は書かない。亡くなった場所は書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const COOPER: NobelLaureate = {
  id: "cooper",
  group: "world",
  name: "レオン・クーパー",
  reading: "れおん・くーぱー",
  nameEn: "Leon N. Cooper",
  year: 1972,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for their jointly developed theory of superconductivity, usually called the BCS-theory",
  motivationJa:
    "ふつう BCS理論とよばれる、超伝導の理論を共同でつくったことに対して",
  living: false,
  hitokoto:
    "金属をとても冷やすと電気抵抗がゼロになる「超伝導」がなぜ起きるのかを、バーディーン、シュリーファーと3人で説明した物理学者。",
  data: [
    ["生まれ", "1930年2月28日、アメリカのニューヨーク"],
    ["亡くなった日", "2024年10月23日"],
    ["受賞", "1972年 ノーベル物理学賞（3人で受賞）"],
    ["受賞のときの所属", "ブラウン大学（アメリカ・プロビデンス）"],
    ["学び", "コロンビア大学（1954年に博士）"],
    ["しごと", "イリノイ大学・オハイオ州立大学をへて、1958年から ブラウン大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "金属をとても低い温度まで冷やすと、電気抵抗がまったくなくなる「超伝導」になる。でも、なぜそうなるのかは、長いあいだ説明できなかった。",
      fig: "cooper-zero",
    },
    {
      title: "どう考えたか",
      body: "とても低い温度では、電子と、金属の結晶をつくる原子とが、おたがいに作用しあう。そのはたらきで、電子どうしが2つずつ「対」になると考えた。",
      fig: "cooper-pair",
    },
    {
      title: "どう確かめられたか",
      body: "1957年、クーパー、バーディーン、シュリーファーの3人は、量子力学をもとにした超伝導の理論をまとめた。3人の頭文字をとって「BCS理論」とよばれる。",
      fig: "cooper-bcs",
    },
  ],
  stories: [
    {
      title: "ニューヨーク生まれ",
      body: "1930年、ニューヨークで生まれ、コロンビア大学で学んだ。1958年からブラウン大学で研究と教育をつづけた。",
    },
    {
      title: "物理から脳の研究へ",
      body: "のちに、脳や記憶のしくみの研究にも取り組み、ブラウン大学に1973年にできた神経科学の研究センターの最初のセンター長になった。",
    },
  ],
  impact: {
    lead: "超伝導がなぜ起きるのかを、はじめて理論で説明しました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "BCS理論",
        value: "1957年",
        note: "3人で、量子力学をもとに超伝導の理論をまとめた。",
        source: {
          label: "NobelPrize.org「Leon N. Cooper – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1972/cooper/facts/",
        },
      },
    ],
    moneyNote:
      "超伝導の理論の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "ロバート・シュリーファー（一緒に受賞。BCS の S）",
      href: "/learn/nobel/schrieffer",
    },
    {
      label: "ジョン・バーディーン（一緒に受賞。BCS の B）",
      href: "/learn/nobel/bardeen",
    },
    { label: "中学理科（電流と抵抗）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・電気抵抗）", href: "/learn/ko-rika" },
    {
      label: "カメルリング・オネス（低い温度の研究）",
      href: "/learn/nobel/onnes",
    },
    {
      label: "ウィリアム・ショックレー（バーディーンと同じ1956年の受賞）",
      href: "/learn/nobel/shockley",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1972」",
      url: "https://www.nobelprize.org/prizes/physics/1972/summary/",
    },
    {
      label: "NobelPrize.org「Leon N. Cooper – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1972/cooper/facts/",
    },
    {
      label: "NobelPrize.org「Leon N. Cooper – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1972/cooper/biographical/",
    },
  ],
  checkedAt: "2026-12-08",
};
