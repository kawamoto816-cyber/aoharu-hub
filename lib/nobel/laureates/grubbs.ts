import type { NobelLaureate } from "../types";

// ロバート・グラブス（2005年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2005年 化学賞の press release、ロバート・グラブスの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const GRUBBS: NobelLaureate = {
  id: "grubbs",
  group: "world",
  name: "ロバート・グラブス",
  reading: "ろばーと・ぐらぶす",
  nameEn: "Robert H. Grubbs",
  year: 2005,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the development of the metathesis method in organic synthesis",
  motivationJa:
    "有機合成のメタセシス法を発展させたことに対して（イヴ・ショーバン、リチャード・シュロックと3人で受賞）",
  living: false,
  hitokoto:
    "空気の中でも安定した、使いやすいメタセシスの触媒をつくったアメリカの化学者。子どものころはおこづかいでくぎを買って木で工作した。",
  data: [
    ["生まれ", "1942年2月27日、アメリカのケンタッキー州"],
    ["亡くなった日", "2021年12月19日、アメリカのカリフォルニア州ドゥアルテ"],
    ["受賞", "2005年 ノーベル化学賞（ショーバン、シュロックと3分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア工科大学（アメリカ）"],
    ["学び", "フロリダ大学（はじめは農芸化学）、1968年 コロンビア大学で化学の博士"],
    ["しごと", "スタンフォード大学、1969〜78年 ミシガン州立大学、1978年からカリフォルニア工科大学"],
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
      title: "おかしよりくぎ",
      body: "子どものころ、おこづかいでおかしではなくくぎを買い、木切れで工作した。",
    },
    {
      title: "いいにおいの化学",
      body: "夏のアルバイトで家畜のえさの研究をしたあと、有機化学のほうが「ずっといいにおいがする」とよろこんだ。",
    },
  ],
  impact: {
    lead: "メタセシスは、環境にやさしいものづくりの大切な方法になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "使いやすい触媒",
        value: "1992年",
        note: "空気の中でも安定したメタセシスの触媒をつくった。",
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
      label: "NobelPrize.org「Robert H. Grubbs – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2005/grubbs/facts/",
    },
    {
      label: "NobelPrize.org「Robert H. Grubbs – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2005/grubbs/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
