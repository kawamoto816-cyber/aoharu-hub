import type { NobelLaureate } from "../types";

// イヴ・ショーバン（2005年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2005年 化学賞の press release、イヴ・ショーバンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const CHAUVIN: NobelLaureate = {
  id: "chauvin",
  group: "world",
  name: "イヴ・ショーバン",
  reading: "いう゛・しょーばん",
  nameEn: "Yves Chauvin",
  year: 2005,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the development of the metathesis method in organic synthesis",
  motivationJa:
    "有機合成のメタセシス法を発展させたことに対して（ロバート・グラブス、リチャード・シュロックと3人で受賞）",
  living: false,
  hitokoto:
    "メタセシス反応のしくみを、1971年に説明したフランスの化学者。化学を選んだのは「どちらかといえば、たまたま」だったという。",
  data: [
    ["生まれ", "1930年10月10日、ベルギーのムナン"],
    ["亡くなった日", "2015年1月27日、フランスのトゥール"],
    ["受賞", "2005年 ノーベル化学賞（グラブス、シュロックと3分の1ずつ）"],
    ["受賞のときの所属", "フランス石油研究所（リュエイユ＝マルメゾン）"],
    ["学び", "化学の専門学校"],
    ["しごと", "会社で働いたのち、1960年からフランス石油研究所、1995年に退職、その後リヨンの研究室"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "有機化合物の分子の炭素どうしは、2本の手（二重結合）でつながっていることがある。この結合を切ったりつないだりして、新しい分子を思いどおりにつくるのはむずかしかった。",
      fig: "meta-bond",
    },
    {
      title: "どう考えたか",
      body: "1971年、ショーバンは、金属をふくむ触媒の助けで、二重結合が切れてつなぎかわり、原子のグループが相手を交換する反応（メタセシス）のしくみを説明した。ノーベル財団の発表は、これをダンスのパートナー交換にたとえている。",
      fig: "meta-dance",
    },
    {
      title: "どう確かめられたか",
      body: "1990年、シュロックはよくはたらく金属の触媒をつくり、1992年、グラブスは空気の中でも安定した、さらに使いやすい触媒をつくった。ノーベル財団の発表は、この方法が、くすりや新しいプラスチックを、より簡単に、むだなく、環境にやさしくつくることに役立つと書いている。",
      fig: "meta-use",
    },
  ],
  stories: [
    {
      title: "川をゆく船",
      body: "子どものころ、部屋の窓から、馬や人がロープで引く川の船をながめた。",
    },
    {
      title: "たまたま化学へ",
      body: "化学を選んだのは「どちらかといえば、たまたま」で、自分をすぐれた学生だとは思っていなかった。",
    },
  ],
  impact: {
    lead: "メタセシスは、環境にやさしいものづくりの大切な方法になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "メタセシスのしくみ",
        value: "1971年",
        note: "金属の触媒による、原子のグループの交換のしくみを説明した。",
        source: {
          label: "NobelPrize.org「Press release（2005年10月5日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2005/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ロバート・グラブス（同じ年に受賞）", href: "/learn/nobel/grubbs" },
    { label: "リチャード・シュロック（同じ年に受賞）", href: "/learn/nobel/schrock" },
    { label: "チーグラーとナッタ（金属の触媒）", href: "/learn/nobel/ziegler" },
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2005年10月5日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2005/press-release/",
    },
    {
      label: "NobelPrize.org「Yves Chauvin – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2005/chauvin/facts/",
    },
    {
      label: "NobelPrize.org「Yves Chauvin – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2005/chauvin/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
