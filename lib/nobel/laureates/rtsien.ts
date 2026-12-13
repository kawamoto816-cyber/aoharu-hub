import type { NobelLaureate } from "../types";

// ロジャー・チェン（2008年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2008年 化学賞の press release、ロジャー・チェンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const RTSIEN: NobelLaureate = {
  id: "rtsien",
  group: "world",
  name: "ロジャー・チェン",
  reading: "ろじゃー・ちぇん",
  nameEn: "Roger Y. Tsien",
  year: 2008,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the discovery and development of the green fluorescent protein, GFP",
  motivationJa:
    "緑色蛍光たんぱく質（GFP）の発見と発展に対して（下村脩、マーティン・チャルフィーと3人で受賞）",
  living: false,
  hitokoto:
    "GFP が光るしくみを明らかにし、いろいろな色で光るように変えた化学者。子どものころは空想の町の地図をかくのがすきだった。",
  data: [
    ["生まれ", "1952年2月1日、アメリカのニューヨーク"],
    ["亡くなった日", "2016年8月24日、アメリカのオレゴン州ユージーン"],
    ["受賞", "2008年 ノーベル化学賞（下村脩、チャルフィーと3分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア大学サンディエゴ校、ハワード・ヒューズ医学研究所（アメリカ）"],
    ["学び", "1968年 ハーバード大学に入学、1972年からイギリスのケンブリッジ大学、1977年 博士"],
    ["しごと", "ケンブリッジ大学、カリフォルニア大学バークレー校、1989年からカリフォルニア大学サンディエゴ校"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "オワンクラゲの中には、紫外線を当てると明るい緑色に光るたんぱく質（GFP）がある。1962年に、下村脩がこのたんぱく質を初めて見つけた。",
      fig: "shimomura-jelly",
    },
    {
      title: "どう考えたか",
      body: "1988年、チャルフィーは、GFP の遺伝子をほかの生き物に入れて、細胞を光らせる「目印」として使えることを示した。調べたいたんぱく質に GFP をつなげば、それが細胞の中でどう動くかを、生きたまま見ることができる。",
      fig: "shimomura-tag",
    },
    {
      title: "どう確かめられたか",
      body: "1990年代、チェンは GFP が光るしくみを明らかにし、緑のほかにもいろいろな色で光るように変えた。ノーベル財団の発表は、脳の神経細胞の成長や、がん細胞が広がるようすを見ることなどに使われていると書いている。",
      fig: "gfp-colors",
    },
  ],
  stories: [
    {
      title: "空想の町の地図",
      body: "子どものころ、道路が上下に交差する、空想の町の地図をかくのが大すきだった。",
    },
    {
      title: "科学コンテストで1位",
      body: "高校生のとき、全国の科学コンテストに出て1位になった。自分では研究が弱いと思っていた。",
    },
    {
      title: "図書館の本を写す",
      body: "図書館の化学の実験の本から、色のついた結晶の「庭」などの絵を手で写した。",
    },
  ],
  impact: {
    lead: "GFP は、生きた細胞の中を見る「光る目印」として、生命科学に欠かせない道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "いろいろな色の GFP",
        value: "1990年代",
        note: "GFP が光るしくみを明らかにし、いろいろな色で光るように変えた。",
        source: {
          label: "NobelPrize.org「Roger Y. Tsien – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/2008/tsien/facts/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "下村脩（同じ年に受賞）", href: "/learn/nobel/shimomura" },
    { label: "マーティン・チャルフィー（同じ年に受賞）", href: "/learn/nobel/chalfie" },
    { label: "中学理科（生物のからだと細胞）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2008年10月8日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2008/press-release/",
    },
    {
      label: "NobelPrize.org「Roger Y. Tsien – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2008/tsien/facts/",
    },
    {
      label: "NobelPrize.org「Roger Y. Tsien – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2008/tsien/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
