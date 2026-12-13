import type { NobelLaureate } from "../types";

// ヴィタリー・ギンツブルク（2003年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2003年 物理学賞の press release、ヴィタリー・ギンツブルクの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const GINZBURG: NobelLaureate = {
  id: "ginzburg",
  group: "world",
  name: "ヴィタリー・ギンツブルク",
  reading: "う゛ぃたりー・ぎんつぶるく",
  nameEn: "Vitaly L. Ginzburg",
  year: 2003,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for pioneering contributions to the theory of superconductors and superfluids",
  motivationJa:
    "超伝導と超流動の理論を切りひらいたことに対して（アレクセイ・アブリコソフ、アンソニー・レゲットと3人で受賞）",
  living: false,
  hitokoto:
    "1950年代に超伝導を説明する理論をつくったロシアの物理学者。15歳ごろには X 線の研究室で助手をしていた。",
  data: [
    ["生まれ", "1916年10月4日、ロシアのモスクワ"],
    ["亡くなった日", "2009年11月8日"],
    ["受賞", "2003年 ノーベル物理学賞（アブリコソフ、レゲットと3分の1ずつ）"],
    ["受賞のときの所属", "レベデフ物理学研究所（ロシアのモスクワ）"],
    ["学び", "1933年からモスクワ大学、1940年 博士"],
    ["しごと", "1940年からレベデフ物理学研究所、1945年からゴーリキー大学でも教えた"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ある金属は、とても低い温度にすると、電気の抵抗がまったくなくなる（超伝導）。また、ヘリウムの液体は、とても低い温度で、ねばりけがまったくない「超流動」という状態になる。これらがなぜ起こるのかを説明する理論が求められていた。",
      fig: "sc-zero",
    },
    {
      title: "どう考えたか",
      body: "1950年代、ギンツブルクは超伝導を説明する理論をつくり、アブリコソフはそれをもとに、強い磁場の中でも超伝導がつづく「第2種超伝導体」では、磁場がうずの形で入りこむことを説明した。1970年代、レゲットは、ヘリウム3の液体の原子がペアになってならぶしくみを理論で説明した。",
      fig: "sc-vortex",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、超伝導の材料が、病院の MRI（磁気共鳴画像）や、粒子加速器に使われていると書いている。超流動の理解は、物質がもっとも低く、もっともそろった状態でどうふるまうかを知る手がかりになっている。",
      fig: "sc-use",
    },
  ],
  stories: [
    {
      title: "15歳の助手",
      body: "15歳ごろ、X 線の研究室で、年上の友だちと助手として働いた。",
    },
    {
      title: "1さつの本",
      body: "その時代の物理をやさしく紹介する本を読み、物理学者になろうと決めた。",
    },
    {
      title: "先生のはげまし",
      body: "若いころ、まちがったアイデアを出したときも、先生はやさしく聞いてはげましてくれた。",
    },
  ],
  impact: {
    lead: "超伝導と超流動の理論は、低い温度の物理学の土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "超伝導の理論",
        value: "1950年代",
        note: "超伝導を説明する理論をつくった。",
        source: {
          label: "NobelPrize.org「Press release（2003年10月7日）」",
          url: "https://www.nobelprize.org/prizes/physics/2003/press-release/",
        },
      },
      {
        label: "MRI と加速器",
        value: "現在",
        note: "超伝導の材料は、MRI や粒子加速器に使われている。",
        source: {
          label: "NobelPrize.org「Press release（2003年10月7日）」",
          url: "https://www.nobelprize.org/prizes/physics/2003/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "アレクセイ・アブリコソフ（同じ年に受賞）", href: "/learn/nobel/abrikosov" },
    { label: "アンソニー・レゲット（同じ年に受賞）", href: "/learn/nobel/leggett" },
    { label: "レフ・ランダウ（理論の仲間）", href: "/learn/nobel/landau" },
    { label: "カメルリング・オネス（超伝導の発見）", href: "/learn/nobel/onnes" },
    { label: "高校理科（物理・電気と磁気）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2003年10月7日）」",
      url: "https://www.nobelprize.org/prizes/physics/2003/press-release/",
    },
    {
      label: "NobelPrize.org「Vitaly L. Ginzburg – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2003/ginzburg/facts/",
    },
    {
      label: "NobelPrize.org「Vitaly L. Ginzburg – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2003/ginzburg/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
