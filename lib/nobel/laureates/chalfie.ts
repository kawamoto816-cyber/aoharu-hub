import type { NobelLaureate } from "../types";

// マーティン・チャルフィー（2008年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2008年 化学賞の press release、マーティン・チャルフィーの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const CHALFIE: NobelLaureate = {
  id: "chalfie",
  group: "world",
  name: "マーティン・チャルフィー",
  reading: "まーてぃん・ちゃるふぃー",
  nameEn: "Martin Chalfie",
  year: 2008,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the discovery and development of the green fluorescent protein, GFP",
  motivationJa:
    "緑色蛍光たんぱく質（GFP）の発見と発展に対して（下村脩、ロジャー・チェンと3人で受賞）",
  living: true,
  hitokoto:
    "クラゲの GFP を、ほかの生き物の細胞を光らせる「目印」として使えることを示した科学者。小学生のとき「化学」のつづりをまちがえた。",
  data: [
    ["生まれ", "1947年1月15日、アメリカのイリノイ州シカゴ"],
    ["受賞", "2008年 ノーベル化学賞（下村脩、チェンと3分の1ずつ）"],
    ["受賞のときの所属", "コロンビア大学（アメリカのニューヨーク）"],
    ["学び", "1969年 ハーバード大学を卒業、1977年 ハーバード大学で博士"],
    ["しごと", "高校で化学と数学を2年教える、イギリスのケンブリッジの分子生物学研究所、1982年からコロンビア大学"],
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
      title: "動物のスクラップ帳",
      body: "子どものころ、新聞から動物の話を切りぬいてスクラップ帳をつくった。5、6歳で友だちと潜水艦の設計もした。",
    },
    {
      title: "「化学」のつづり",
      body: "小学5年の読書感想文で、「化学（chemistry）」のつづりをまちがえて書いた。",
    },
    {
      title: "化学のクラブ",
      body: "高校3年のとき、11人の化学のクラスで「化学相談会」というクラブをつくり、卒業アルバムに写真がのった。",
    },
  ],
  impact: {
    lead: "GFP は、生きた細胞の中を見る「光る目印」として、生命科学に欠かせない道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "GFP を目印に",
        value: "1988年",
        note: "GFP をほかの生き物の細胞を光らせる目印として使いはじめた。",
        source: {
          label: "NobelPrize.org「Martin Chalfie – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/2008/chalfie/facts/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "下村脩（同じ年に受賞）", href: "/learn/nobel/shimomura" },
    { label: "ロジャー・チェン（同じ年に受賞）", href: "/learn/nobel/rtsien" },
    { label: "中学理科（生物のからだと細胞）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2008年10月8日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2008/press-release/",
    },
    {
      label: "NobelPrize.org「Martin Chalfie – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2008/chalfie/facts/",
    },
    {
      label: "NobelPrize.org「Martin Chalfie – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2008/chalfie/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
