import type { NobelLaureate } from "../types";

// ロバート・シュリーファー（1972年 物理学賞、バーディーン・クーパーと3人で受賞）。「世界の受賞者」。
// 事実は nobelprize.org（biographical、1972年の summary）で確かめた（2026-12-08）。facts のページは読めなかった。
// 受賞のときの所属は biographical に書かれていないので、のせない。家族のことは書かない。
// 研究の説明は、1972年の受賞者に共通の facts（クーパー・バーディーンのページ）と、biographical のことばだけ。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const SCHRIEFFER: NobelLaureate = {
  id: "schrieffer",
  group: "world",
  name: "ロバート・シュリーファー",
  reading: "ろばーと・しゅりーふぁー",
  nameEn: "J. Robert Schrieffer",
  year: 1972,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for their jointly developed theory of superconductivity, usually called the BCS-theory",
  motivationJa:
    "ふつう BCS理論とよばれる、超伝導の理論を共同でつくったことに対して",
  living: false,
  hitokoto:
    "大学院生のときに、先生のバーディーン、研究仲間のクーパーと3人で、超伝導のしくみを説明する理論（BCS理論）をつくった物理学者。",
  data: [
    ["生まれ", "1931年5月31日、アメリカのイリノイ州オークパーク"],
    ["亡くなった日", "2019年7月27日"],
    ["受賞", "1972年 ノーベル物理学賞（3人で受賞）"],
    [
      "学び",
      "マサチューセッツ工科大学（電気工学から物理へ）、イリノイ大学の大学院",
    ],
    [
      "しごと",
      "1962年 ペンシルベニア大学、1980年 カリフォルニア大学サンタバーバラ校、1992年 フロリダ州立大学",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "金属をとても低い温度まで冷やすと、電気抵抗がなくなる「超伝導」になる。でも、なぜそうなるのかは説明できていなかった。",
      fig: "cooper-zero",
    },
    {
      title: "どう考えたか",
      body: "イリノイ大学の大学院で、バーディーンのもとで超伝導の理論を博士論文のテーマにした。電子と結晶の原子が作用しあい、電子どうしが対になるという考えを、理論として組み立てた。",
      fig: "cooper-pair",
    },
    {
      title: "どう確かめられたか",
      body: "1957年、バーディーン、クーパーと3人で、超伝導の理論を発表した。3人の頭文字をとって「BCS理論」とよばれる。S がシュリーファーの頭文字。",
      fig: "cooper-bcs",
    },
  ],
  stories: [
    {
      title: "電気工学から物理へ",
      body: "マサチューセッツ工科大学で、はじめの2年は電気工学を学び、そのあと物理にうつった。",
    },
    {
      title: "強い磁場の研究所へ",
      body: "1992年からはフロリダ州立大学の教授になり、強い磁場をつくる国の研究所で、研究のまとめ役（チーフサイエンティスト）をつとめた。のちには、もっと高い温度で起きる超伝導なども研究した。",
    },
  ],
  impact: {
    lead: "大学院生のときの研究が、超伝導を説明する理論になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "BCS理論",
        value: "1957年",
        note: "バーディーン、クーパーと超伝導の理論を発表した。",
        source: {
          label: "NobelPrize.org「J. Robert Schrieffer – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1972/schrieffer/biographical/",
        },
      },
    ],
    moneyNote:
      "超伝導の理論の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（電流と抵抗）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・電気抵抗）", href: "/learn/ko-rika" },
    {
      label: "ジョン・バーディーン（大学院での先生。BCS の B）",
      href: "/learn/nobel/bardeen",
    },
    {
      label: "レオン・クーパー（一緒に受賞。BCS の C）",
      href: "/learn/nobel/cooper",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1972」",
      url: "https://www.nobelprize.org/prizes/physics/1972/summary/",
    },
    {
      label: "NobelPrize.org「J. Robert Schrieffer – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1972/schrieffer/biographical/",
    },
    {
      label: "NobelPrize.org「Leon N. Cooper – Facts」（超伝導の説明）",
      url: "https://www.nobelprize.org/prizes/physics/1972/cooper/facts/",
    },
  ],
  checkedAt: "2026-12-08",
};
