import type { NobelLaureate } from "../types";

// ルイ・ネール（1970年 物理学賞、2分の1。アルヴェーンとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1970年の summary）で確かめた（2026-12-08）。
// 反強磁性（1932年）・フェリ磁性（1947年）・コンピューターの記憶装置の話は facts のことば。
// 戦争中の仕事、軍・原子力の役職、勲章のことは書かない。家族のことは書かない。
// 「電子のスピン」は読んだページにないので書かない。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const NEEL: NobelLaureate = {
  id: "neel",
  group: "world",
  name: "ルイ・ネール",
  reading: "るい・ねーる",
  nameEn: "Louis Néel",
  year: 1970,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for fundamental work and discoveries concerning antiferromagnetism and ferrimagnetism which have led to important applications in solid state physics",
  motivationJa:
    "反強磁性とフェリ磁性についての基礎となる研究と発見に対して。固体物理学での大切な使い道につながった",
  living: false,
  hitokoto:
    "となりあう原子の小さな磁石が反対を向く「反強磁性」と、反対向きで大きさがちがう「フェリ磁性」を説明した、フランスの物理学者。",
  data: [
    ["生まれ", "1904年11月22日、フランスのリヨン"],
    ["亡くなった日", "2000年11月17日"],
    ["受賞", "1970年 ノーベル物理学賞（2分の1）"],
    ["受賞のときの所属", "グルノーブル大学（フランス）"],
    [
      "学び",
      "1924〜1928年 パリの高等師範学校、1932年 ストラスブール大学で博士",
    ],
    [
      "しごと",
      "1937〜1945年 ストラスブール大学の教授、1945年から グルノーブル大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "磁石の性質にはいろいろな形があり、その一部は、物質の原子がもつ小さな磁石（磁気モーメント）から生まれる。強磁性の物質では、小さな磁石がみな同じ向きにそろっている。",
      fig: "neel-ferro",
    },
    {
      title: "どう考えたか",
      body: "1932年、ネールは「反強磁性」を説明した。物質の中で、となりあう小さな磁石が、たがいに反対の向きを向いている状態である。",
      fig: "neel-anti",
    },
    {
      title: "どう確かめられたか",
      body: "1947年には「フェリ磁性」も説明した。小さな磁石が反対の向きにならび、しかも大きさがちがう状態である。これらの発見は、コンピューターの記憶装置などの発展に大切な役わりをはたした。",
      fig: "neel-ferri",
    },
  ],
  stories: [
    {
      title: "ワイス教授の研究室で",
      body: "1928〜1939年、ストラスブールのワイス教授の研究室で、磁石の性質の研究を始めた。",
    },
    {
      title: "150本以上の論文",
      body: "反強磁性とフェリ磁性のほかにも、細かいつぶの磁石の性質など、いろいろな問題にとりくみ、150本以上の論文を書いた。",
    },
    {
      title: "世界の物理学者のまとめ役",
      body: "1963〜1966年、国際純粋・応用物理学連合の会長をつとめた。",
    },
  ],
  impact: {
    lead: "原子の小さな磁石のならび方を説明し、新しい使い道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "反強磁性・フェリ磁性",
        value: "1932年・1947年",
        note: "小さな磁石が反対の向きにならぶ2つの状態を説明した。",
        source: {
          label: "NobelPrize.org「Louis Néel – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1970/neel/facts/",
        },
      },
      {
        label: "コンピューターの記憶装置",
        value: "発展に大切な役わり",
        note: "この発見は、コンピューターの記憶装置などの発展に大切な役わりをはたした。",
        source: {
          label: "NobelPrize.org「Louis Néel – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1970/neel/facts/",
        },
      },
    ],
    moneyNote:
      "磁石の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（電流と磁界）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・電磁気）", href: "/learn/ko-rika" },
    { label: "アルヴェーン（同じ年に受賞）", href: "/learn/nobel/alfven" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1970」",
      url: "https://www.nobelprize.org/prizes/physics/1970/summary/",
    },
    {
      label: "NobelPrize.org「Louis Néel – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1970/neel/facts/",
    },
    {
      label: "NobelPrize.org「Louis Néel – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1970/neel/biographical/",
    },
  ],
  checkedAt: "2026-12-08",
};
