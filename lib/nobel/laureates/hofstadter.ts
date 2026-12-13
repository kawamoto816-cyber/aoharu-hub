import type { NobelLaureate } from "../types";

// ロバート・ホフスタッター（1961年 物理学賞、半分。のこり半分はメスバウアー）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1961年の summary）で確かめた（2026-12-06）。
// 原子核の大きさの数字は読んだページにないので書かない。戦争中の勤め先のことは書かない。
// 亡くなった場所は facts だけなので書かない。
// 写真は1961年の受賞のときの肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン、ノーベル財団）。

export const HOFSTADTER: NobelLaureate = {
  id: "hofstadter",
  group: "world",
  name: "ロバート・ホフスタッター",
  reading: "ろばーと・ほふすたったー",
  nameEn: "Robert Hofstadter",
  year: 1961,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for his pioneering studies of electron scattering in atomic nuclei and for his thereby achieved discoveries concerning the structure of the nucleons",
  motivationJa:
    "原子核での電子の散乱についての先がけの研究と、それによる核子（陽子と中性子）のつくりについての発見に対して（メスバウアーと半分ずつ）",
  living: false,
  hitokoto:
    "加速器で速くした電子を原子核にぶつけ、そのはね返り方から、原子核や陽子・中性子の中にもつくりがあることを明らかにした人。",
  photo: {
    src: "/media/nobel/hofstadter.jpg",
    width: 280,
    height: 396,
    alt: "笑顔の男性の白黒の肖像写真",
    caption: "ロバート・ホフスタッター（1961年）",
    credit: {
      via: "Wikimedia Commons",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Robert_Hofstadter.jpg",
    },
  },
  data: [
    ["生まれ", "1915年2月5日、アメリカのニューヨーク"],
    ["亡くなった日", "1990年11月17日"],
    ["受賞", "1961年 ノーベル物理学賞（メスバウアーとともに。半分）"],
    ["受賞のときの所属", "スタンフォード大学（アメリカ）"],
    ["学び", "1935年 ニューヨーク市立大学、1938年 プリンストン大学で博士"],
    [
      "しごと",
      "1939年 ペンシルベニア大学、のちにプリンストン大学の助教授、1950年 スタンフォード大学",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "物質は原子でできていて、原子のまんなかには小さな原子核があり、そのまわりを電子が取りまいている。ホフスタッターは、原子核の中のつくりを調べる道具を考えた。",
      fig: "hofstadter-question",
    },
    {
      title: "どう考えたか",
      body: "スタンフォード大学の直線の加速器で、エネルギーの大きな電子のビームをつくり、原子核に向けた。電子のはね返り方（散乱）を調べれば、原子核の中で電気がどう分かれているかがわかる。",
      fig: "hofstadter-beam",
    },
    {
      title: "どう確かめられたか",
      body: "この方法で、原子核の大きさや表面のあつさを求めた。さらに、陽子と中性子の中で電気や磁石の性質がどう分かれているかも調べ、原子核はどこも同じではなく、中につくりがあることを示した。",
      fig: "hofstadter-inside",
    },
  ],
  stories: [
    {
      title: "数学と物理の賞",
      body: "ニューヨーク市立大学をとても優秀な成績で卒業し、数学と物理の賞を受けた。",
    },
    {
      title: "光を出す結晶の検出器",
      body: "1948年、タリウムを加えたヨウ化ナトリウムの結晶が、放射線が当たると光を出し、放射線を数える道具になることを見つけた。",
    },
    {
      title: "長年の友",
      body: "ペンシルベニア大学で、物理学者のシッフと出会い、長いあいだ友であり仲間であった。",
    },
  ],
  impact: {
    lead: "電子をぶつけて、原子核や陽子・中性子の中のつくりを調べる道を開きました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "陽子と中性子の研究",
        value: "1954〜1957年",
        note: "陽子と中性子についての大きな成果の多くが、この時期に得られた。",
        source: {
          label: "NobelPrize.org「Robert Hofstadter – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1961/hofstadter/biographical/",
        },
      },
      {
        label: "わかったこと",
        value: "中につくりがある",
        note: "原子核はどこも同じではなく、中につくりがあることが示された。",
        source: {
          label: "NobelPrize.org「Robert Hofstadter – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1961/hofstadter/facts/",
        },
      },
    ],
    moneyNote:
      "電子の散乱の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ケンドール、テイラー（陽子の中のクォーク）", href: "/learn/nobel/hwkendall" },
    { label: "中学理科（原子と電子）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子核と素粒子）", href: "/learn/ko-rika" },
    {
      label: "ラザフォード（原子核を見ぬいた）",
      href: "/learn/nobel/rutherford",
    },
    {
      label: "チェレンコフ（速い粒子を調べる検出器）",
      href: "/learn/nobel/cherenkov",
    },
    { label: "メスバウアー（いっしょに受賞）", href: "/learn/nobel/mossbauer" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1961」",
      url: "https://www.nobelprize.org/prizes/physics/1961/summary/",
    },
    {
      label: "NobelPrize.org「Robert Hofstadter – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1961/hofstadter/facts/",
    },
    {
      label: "NobelPrize.org「Robert Hofstadter – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1961/hofstadter/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
