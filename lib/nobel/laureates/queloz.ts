import type { NobelLaureate } from "../types";

// ディディエ・ケロー（2019年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2019年 物理学賞の press release、ディディエ・ケローの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// いっしょに受賞したミシェル・マイヨールは、facts のページが読めなかったため、ページの作成を保留している。

export const QUELOZ: NobelLaureate = {
  id: "queloz",
  group: "world",
  name: "ディディエ・ケロー",
  reading: "でぃでぃえ・けろー",
  nameEn: "Didier Queloz",
  year: 2019,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for the discovery of an exoplanet orbiting a solar-type star",
  motivationJa:
    "太陽ににた星をまわる、太陽系の外の惑星の発見に対して（ミシェル・マイヨールと4分の1ずつ。残りの2分の1はピーブルズ）",
  living: true,
  hitokoto:
    "大学院生のとき先生のマイヨールとともに、太陽系の外の惑星を初めて見つけたスイスの天文学者。",
  data: [
    ["生まれ", "1966年2月23日、スイスのジュネーブ"],
    ["受賞", "2019年 ノーベル物理学賞（マイヨールと4分の1ずつ）"],
    ["受賞のときの所属", "ジュネーブ大学（スイス）、ケンブリッジ大学（イギリス）"],
    ["学び", "1995年 ジュネーブ大学で博士（マイヨールのもとで）"],
    ["しごと", "2008年からジュネーブ大学の教授、2012年からケンブリッジ大学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "宇宙は、約140億年前のとても熱くこいビッグバンからはじまった。約40万年後に光がまっすぐ進めるようになり、そのころの光がいまもとどいている。わたしたちの宇宙は、どんな歴史をたどり、宇宙のどこかにほかの惑星はあるのだろうか。",
      fig: "cosmo-bigbang",
    },
    {
      title: "どう考えたか",
      body: "1960年代なかばから、ピーブルズは理論で、宇宙のはじめの光にのこる手がかりを読みとき、ふつうの物質は宇宙の約5%で、のこりはダークマターとダークエネルギーだと示した。1995年10月、マイヨールとケローは、太陽ににた星をまわる木星のような惑星（ペガスス座51番星b）を見つけたと発表した。",
      fig: "cosmo-five",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、そのあと4000をこえる太陽系の外の惑星が見つかり、惑星ができるしくみの理論が見直されたと書いている。これからの研究で、ほかの場所に生命があるかがわかるかもしれない。",
      fig: "exo-planet",
    },
  ],
  stories: [
    {
      title: "大学院生の発見",
      body: "博士の研究をしていたころ、先生のマイヨールといっしょに惑星を見つけた。",
    },
    {
      title: "小さな星の惑星",
      body: "その後も、小さな星のまわりで地球ににた惑星をさがす研究をつづけた。",
    },
    {
      title: "よろこびを伝える",
      body: "ドキュメンタリー映画やテレビ、ラジオで、太陽系の外の惑星を研究するわくわくを伝えている。",
    },
  ],
  impact: {
    lead: "宇宙の歴史と太陽系の外の惑星の発見は、宇宙の中のわたしたちの位置の見方を変えました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ペガスス座51番星b",
        value: "1995年10月",
        note: "太陽ににた星をまわる惑星を見つけたと発表した。",
        source: {
          label: "NobelPrize.org「Press release（2019年10月8日）」",
          url: "https://www.nobelprize.org/prizes/physics/2019/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジェームズ・ピーブルズ（同じ年に受賞）", href: "/learn/nobel/peebles" },
    { label: "マザーとスムート（宇宙背景放射）", href: "/learn/nobel/mather" },
    { label: "中学理科（地球と宇宙）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2019年10月8日）」",
      url: "https://www.nobelprize.org/prizes/physics/2019/press-release/",
    },
    {
      label: "NobelPrize.org「Didier Queloz – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2019/queloz/facts/",
    },
    {
      label: "NobelPrize.org「Didier Queloz – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2019/queloz/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
