import type { NobelLaureate } from "../types";

// エドバルド・モーザー（2014年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2014年 生理学・医学賞の press release、エドバルド・モーザーの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const EIMOSER: NobelLaureate = {
  id: "eimoser",
  group: "world",
  name: "エドバルド・モーザー",
  reading: "えどばるど・もーざー",
  nameEn: "Edvard I. Moser",
  year: 2014,
  field: "medicine",
  share: 1 / 4,
  motivationEn:
    "for their discoveries of cells that constitute a positioning system in the brain",
  motivationJa:
    "脳の中で位置をはかるしくみをつくる細胞の発見に対して（メイ＝ブリット・モーザーと4分の1ずつ。残りの2分の1はオキーフ）",
  living: true,
  hitokoto:
    "メイ＝ブリット・モーザーとともに、脳の「グリッド細胞」を見つけたノルウェーの科学者。4、5歳のときマンガで字をおぼえた。",
  data: [
    ["生まれ", "1962年4月27日、ノルウェーのオーレスン"],
    ["受賞", "2014年 ノーベル生理学・医学賞（メイ＝ブリット・モーザーと4分の1ずつ）"],
    ["受賞のときの所属", "ノルウェー科学技術大学（トロンハイム）"],
    ["学び", "オスロ大学、1995年 神経生理学の博士"],
    ["しごと", "イギリスのエディンバラ大学、オキーフの研究室、1996年からノルウェー科学技術大学（1998年 教授）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "わたしたちは、いま自分がどこにいるのか、どう進めば目的地に着くのかがわかる。脳がどのようにして「地図」をつくっているのかは、なぞだった。",
      fig: "gps-question",
    },
    {
      title: "どう考えたか",
      body: "1971年、オキーフは、ネズミの脳の海馬に、ネズミが部屋の決まった場所にいるときだけはたらく「場所細胞」を見つけた。2005年、モーザーたちは、六角形のあみ目のような点ではたらく「グリッド細胞」を見つけた。これが、位置をはかる目もりになる。",
      fig: "gps-cells",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、これを脳の中の「GPS」とよんでいる。アルツハイマー病では、この部分が早くからいたむことが多く、道がわからなくなるしくみの理解につながると書いている。",
      fig: "gps-use",
    },
  ],
  stories: [
    {
      title: "マンガで字をおぼえる",
      body: "4、5歳のころ、マンガのふきだしを読みとこうとして、自分で字をおぼえた。",
    },
    {
      title: "天文クラブ",
      body: "子どものころ、友だちと天文クラブをつくり、惑星から太陽までのきょりをおぼえた。",
    },
    {
      title: "地球儀",
      body: "しば刈りで初めてかせいだお金で地球儀を買い、すべての国と首都をおぼえた。",
    },
  ],
  impact: {
    lead: "脳の GPS の発見は、記憶や考えるしくみの研究に新しい道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "グリッド細胞",
        value: "2005年",
        note: "六角形のあみ目のような点ではたらく細胞を見つけた。",
        source: {
          label: "NobelPrize.org「Press release（2014年10月6日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2014/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "メイ＝ブリット・モーザー（同じ年に受賞）", href: "/learn/nobel/mbmoser" },
    { label: "ジョン・オキーフ（同じ年に受賞）", href: "/learn/nobel/okeefe" },
    { label: "ヒューベルとウィーセル（脳が見るしくみ）", href: "/learn/nobel/hubel" },
    { label: "中学理科（刺激と反応）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2014年10月6日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2014/press-release/",
    },
    {
      label: "NobelPrize.org「Edvard I. Moser – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2014/edvard-moser/facts/",
    },
    {
      label: "NobelPrize.org「Edvard I. Moser – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2014/edvard-moser/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
