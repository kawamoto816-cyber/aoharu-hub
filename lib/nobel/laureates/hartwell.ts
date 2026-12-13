import type { NobelLaureate } from "../types";

// リーランド・ハートウェル（2001年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2001年 生理学・医学賞の press release、リーランド・ハートウェルの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const HARTWELL: NobelLaureate = {
  id: "hartwell",
  group: "world",
  name: "リーランド・ハートウェル",
  reading: "りーらんど・はーとうぇる",
  nameEn: "Leland H. Hartwell",
  year: 2001,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries of key regulators of the cell cycle",
  motivationJa:
    "細胞周期を進める大切なしくみを発見したことに対して（ティム・ハント、ポール・ナースと3人で受賞）",
  living: true,
  hitokoto:
    "パンをつくる酵母を使って、細胞周期を決める遺伝子と「チェックポイント」の考えを見つけた科学者。子どものころは虫やトカゲをあつめた。",
  data: [
    ["生まれ", "1939年10月30日、アメリカのカリフォルニア州ロサンゼルス"],
    ["受賞", "2001年 ノーベル生理学・医学賞（ハント、ナースと3分の1ずつ）"],
    ["受賞のときの所属", "フレッド・ハッチンソンがん研究センター（アメリカのシアトル）"],
    ["学び", "1961年 カリフォルニア工科大学、マサチューセッツ工科大学の大学院"],
    ["しごと", "ソーク研究所、1965年からカリフォルニア大学アーバイン校、のちにワシントン大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "生き物の細胞は、大きくなり、DNA をコピーし、2つに分かれる、という順番（細胞周期）をくり返してふえる。でも、その順番を何が進めているのかはわかっていなかった。",
      fig: "cycle-phases",
    },
    {
      title: "どう考えたか",
      body: "1970年ごろ、ハートウェルは酵母で細胞周期を決める遺伝子を見つけ、「チェックポイント（点検の場所）」という考えを出した。1970年代なかばにナースは CDK という分子をつくる遺伝子を見つけ、1980年代はじめにハントはサイクリンを見つけた。ノーベル財団の発表は、CDK をエンジン、サイクリンをギアにたとえている。",
      fig: "cycle-engine",
    },
    {
      title: "どう確かめられたか",
      body: "1987年、ナースは人にも同じはたらきの遺伝子があることを見つけた。ノーベル財団の発表は、この発見が、がんで染色体のまちがいが起こるしくみの理解や、がんの診断、新しい治療の研究につながると書いている。",
      fig: "cycle-cancer",
    },
  ],
  stories: [
    {
      title: "生き物あつめ",
      body: "子どものころ、虫やトカゲ、ヘビ、クモをあつめた。",
    },
    {
      title: "物理から生物へ",
      body: "大学で、生物も数で考えられる学問だと知り、物理から生物に専攻をかえた。",
    },
    {
      title: "先生のはげまし",
      body: "高校の物理の先生にやる気をひきだされ、成績がぐんとあがった。",
    },
  ],
  impact: {
    lead: "細胞周期のしくみの発見は、がんの研究を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "細胞周期の遺伝子",
        value: "1970年ごろ",
        note: "酵母で細胞周期を決める遺伝子を見つけ、チェックポイントの考えを出した。",
        source: {
          label: "NobelPrize.org「Press release（2001年10月8日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2001/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ティム・ハント（同じ年に受賞）", href: "/learn/nobel/hunt" },
    { label: "ポール・ナース（同じ年に受賞）", href: "/learn/nobel/nurse" },
    { label: "中学理科（細胞分裂と生物の成長）", href: "/learn/chu-rika" },
    { label: "レナート・ダルベッコ（研究の先生）", href: "/learn/nobel/dulbecco" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2001年10月8日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2001/press-release/",
    },
    {
      label: "NobelPrize.org「Leland H. Hartwell – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2001/hartwell/facts/",
    },
    {
      label: "NobelPrize.org「Leland H. Hartwell – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2001/hartwell/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
