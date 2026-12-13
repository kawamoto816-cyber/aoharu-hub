import type { NobelLaureate } from "../types";

// リチャード・シュロック（2005年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2005年 化学賞の press release、リチャード・シュロックの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const SCHROCK: NobelLaureate = {
  id: "schrock",
  group: "world",
  name: "リチャード・シュロック",
  reading: "りちゃーど・しゅろっく",
  nameEn: "Richard R. Schrock",
  year: 2005,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the development of the metathesis method in organic synthesis",
  motivationJa:
    "有機合成のメタセシス法を発展させたことに対して（イヴ・ショーバン、ロバート・グラブスと3人で受賞）",
  living: true,
  hitokoto:
    "よくはたらく金属のメタセシスの触媒を初めてつくったアメリカの化学者。子どものころは池でカエルをつかまえ、森に小屋をつくった。",
  data: [
    ["生まれ", "1945年1月4日、アメリカのインディアナ州バーン"],
    ["受賞", "2005年 ノーベル化学賞（ショーバン、グラブスと3分の1ずつ）"],
    ["受賞のときの所属", "マサチューセッツ工科大学（アメリカ）"],
    ["学び", "カリフォルニア大学リバーサイド校、1971年 ハーバード大学で博士"],
    ["しごと", "1971〜72年 ケンブリッジ大学、1972〜75年 デュポン社、1975年からマサチューセッツ工科大学"],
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
      title: "試験管の棚",
      body: "8歳で化学のセットをもらい、試験管やビーカーをおく棚を自分でつくった。",
    },
    {
      title: "池と森",
      body: "池でつりをしたり、カエルやヘビをつかまえたり、森に小屋をつくったりした。",
    },
    {
      title: "科学コンテスト",
      body: "ウニの卵の浸透の研究で、地域の科学コンテストに出て賞をとった。",
    },
  ],
  impact: {
    lead: "メタセシスは、環境にやさしいものづくりの大切な方法になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "よくはたらく触媒",
        value: "1990年",
        note: "よくはたらく金属のメタセシスの触媒をつくった。",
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
    { label: "イヴ・ショーバン（同じ年に受賞）", href: "/learn/nobel/chauvin" },
    { label: "ロバート・グラブス（同じ年に受賞）", href: "/learn/nobel/grubbs" },
    { label: "チーグラーとナッタ（金属の触媒）", href: "/learn/nobel/ziegler" },
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2005年10月5日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2005/press-release/",
    },
    {
      label: "NobelPrize.org「Richard R. Schrock – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2005/schrock/facts/",
    },
    {
      label: "NobelPrize.org「Richard R. Schrock – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2005/schrock/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
