import type { NobelLaureate } from "../types";

// アレクセイ・アブリコソフ（2003年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2003年 物理学賞の press release、アレクセイ・アブリコソフの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const ABRIKOSOV: NobelLaureate = {
  id: "abrikosov",
  group: "world",
  name: "アレクセイ・アブリコソフ",
  reading: "あれくせい・あぶりこそふ",
  nameEn: "Alexei A. Abrikosov",
  year: 2003,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for pioneering contributions to the theory of superconductors and superfluids",
  motivationJa:
    "超伝導と超流動の理論を切りひらいたことに対して（ヴィタリー・ギンツブルク、アンソニー・レゲットと3人で受賞）",
  living: false,
  hitokoto:
    "強い磁場の中でも電気抵抗なく電気を通す「第2種超伝導体」で、磁場がうずの形で入りこむことを理論で示した物理学者。",
  data: [
    ["生まれ", "1928年6月25日、ロシアのモスクワ"],
    ["亡くなった日", "2017年3月29日"],
    ["受賞", "2003年 ノーベル物理学賞（ギンツブルク、レゲットと3分の1ずつ）"],
    ["受賞のときの所属", "アルゴンヌ国立研究所（アメリカ）"],
    ["学び", "1948年 モスクワ大学、1951年 物理問題研究所で博士"],
    ["しごと", "1950〜69年 モスクワ大学の教授、1988年 高圧物理研究所の所長、1991年からアルゴンヌ国立研究所"],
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
      title: "10年後にみとめられた",
      body: "1957年に、超伝導体の中のうずの並び方についての論文を発表した。実験で確かめられ、みとめられたのは10年ほどあとだった。",
    },
    {
      title: "水素の惑星",
      body: "1950年代なかばには、水素でできた惑星のつくりについても研究した。",
    },
  ],
  impact: {
    lead: "超伝導と超流動の理論は、低い温度の物理学の土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "うずの格子",
        value: "1957年",
        note: "第2種超伝導体の中で、磁場のうずが規則正しく並ぶことを示した。",
        source: {
          label: "NobelPrize.org「Alexei A. Abrikosov – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/2003/abrikosov/biographical/",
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
    { label: "ヴィタリー・ギンツブルク（同じ年に受賞）", href: "/learn/nobel/ginzburg" },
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
      label: "NobelPrize.org「Alexei A. Abrikosov – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2003/abrikosov/facts/",
    },
    {
      label: "NobelPrize.org「Alexei A. Abrikosov – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2003/abrikosov/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
