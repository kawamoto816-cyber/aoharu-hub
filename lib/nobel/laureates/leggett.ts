import type { NobelLaureate } from "../types";

// アンソニー・レゲット（2003年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2003年 物理学賞の press release、アンソニー・レゲットの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const LEGGETT: NobelLaureate = {
  id: "leggett",
  group: "world",
  name: "アンソニー・レゲット",
  reading: "あんそにー・れげっと",
  nameEn: "Anthony J. Leggett",
  year: 2003,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for pioneering contributions to the theory of superconductors and superfluids",
  motivationJa:
    "超伝導と超流動の理論を切りひらいたことに対して（アレクセイ・アブリコソフ、ヴィタリー・ギンツブルクと3人で受賞）",
  living: false,
  hitokoto:
    "ヘリウム3の液体がねばりけのない「超流動」になるしくみを理論で説明したイギリス生まれの物理学者。はじめは古典と哲学を学んだ。",
  data: [
    ["生まれ", "1938年3月26日、イギリスのロンドン"],
    ["亡くなった日", "2026年3月8日"],
    ["受賞", "2003年 ノーベル物理学賞（アブリコソフ、ギンツブルクと3分の1ずつ）"],
    ["受賞のときの所属", "イリノイ大学（アメリカのアーバナ）"],
    ["学び", "1955年からオックスフォード大学（古典と哲学）、1961年 同大学で物理学、博士"],
    ["しごと", "1964〜65年 イリノイ大学、1967年からサセックス大学、1983年からイリノイ大学"],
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
      title: "庭のあな",
      body: "子どものころ、庭に深いあなをほり、探検家になりたいと思っていた。",
    },
    {
      title: "チェスの代表",
      body: "16歳以下のイングランドのチェスのチームに選ばれた。",
    },
    {
      title: "山が大すき",
      body: "15歳で山登りの講習に参加し、それからずっと山が大すきだった。",
    },
  ],
  impact: {
    lead: "超伝導と超流動の理論は、低い温度の物理学の土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ヘリウム3の超流動の理論",
        value: "1970年代",
        note: "ヘリウム3の原子がペアになって並ぶしくみを説明した。",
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
    { label: "ヴィタリー・ギンツブルク（同じ年に受賞）", href: "/learn/nobel/ginzburg" },
    { label: "レフ・ランダウ（理論の仲間）", href: "/learn/nobel/landau" },
    { label: "カメルリング・オネス（超伝導の発見）", href: "/learn/nobel/onnes" },
    { label: "高校理科（物理・電気と磁気）", href: "/learn/ko-rika" },
    { label: "ダグラス・オシェロフ（ヘリウム3の超流動の発見）", href: "/learn/nobel/osheroff" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2003年10月7日）」",
      url: "https://www.nobelprize.org/prizes/physics/2003/press-release/",
    },
    {
      label: "NobelPrize.org「Anthony J. Leggett – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2003/leggett/facts/",
    },
    {
      label: "NobelPrize.org「Anthony J. Leggett – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2003/leggett/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
