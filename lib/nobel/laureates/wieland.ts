import type { NobelLaureate } from "../types";

// ハインリッヒ・ヴィーラント（1927年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1927年の summary）で確かめた（2026-12-05）。
// summary によると、1927年の化学賞は1年あとにまわされ、1928年にさずけられた。
// 亡くなった場所は facts（ミュンヘン）と biographical（シュタルンベルク）でちがうので、年月日だけ書く。
// 「コレステロール」は読んだページに名前がないので書かない。

export const WIELAND: NobelLaureate = {
  id: "wieland",
  group: "world",
  name: "ハインリッヒ・ヴィーラント",
  reading: "はいんりっひ・ゔぃーらんと",
  nameEn: "Heinrich Otto Wieland",
  year: 1927,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his investigations of the constitution of the bile acids and related substances",
  motivationJa:
    "胆汁酸と、それに近い物質のつくりを調べた研究に対して（単独受賞）",
  living: false,
  hitokoto:
    "消化を助ける胆汁にふくまれる「胆汁酸」のつくりを明らかにした人。チョウのはねの色素や、体の中で物質が酸化されるしくみも研究した。",
  photo: {
    src: "/media/nobel/wieland.jpg",
    width: 280,
    height: 396,
    alt: "男性の白黒の肖像写真",
    caption: "ハインリッヒ・ヴィーラント（1927年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Heinrich_Wieland.jpg",
    },
  },
  data: [
    ["生まれ", "1877年6月4日、ドイツのプフォルツハイム"],
    ["亡くなった日", "1957年8月5日"],
    ["受賞", "1927年 ノーベル化学賞（単独受賞。実際にさずけられたのは1928年）"],
    ["受賞のときの所属", "ミュンヘン大学"],
    ["学び", "ミュンヘン、ベルリン、シュトゥットガルトの大学（1901年 博士）"],
    [
      "しごと",
      "1917年 ミュンヘン工科大学の教授、1921年 フライブルク大学、1925年 ミュンヘン大学の教授（ヴィルシュテッターのあとをつぐ）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "胆汁は、腸で物質を体に取りこむのを助ける。その中の「胆汁酸」は、どんなつくりの物質なのか。とても複雑で、わかっていなかった。",
      fig: "wieland-bile",
    },
    {
      title: "どう考えたか",
      body: "ヴィーラントは、1912年ごろから胆汁酸の研究を始めた。その「つくり」、つまり原子がどうつながっているかを、長い年月をかけて調べていった。",
      fig: "wieland-study",
    },
    {
      title: "どう確かめられたか",
      body: "1920年代はじめには、胆汁酸のつくりを明らかにした。研究は1932年に、ステロイドとよばれる物質のなかまの、炭素の骨組みを明らかにするところまで進んだ。",
      fig: "wieland-steroid",
    },
  ],
  stories: [
    {
      title: "ヒキガエルの毒",
      body: "多くのヒキガエルがつくる毒「ブフォトキシン」も研究した。この毒は、胆汁酸とにた物質だった。",
    },
    {
      title: "チョウのはねの色",
      body: "チョウのはねの色素を研究し、生き物にとって大切な「プテリン」という物質のなかまを見つけた。",
    },
    {
      title: "ヴィルシュテッターのあとをつぐ",
      body: "1925年、ヴィルシュテッターにたのまれて、ミュンヘン大学の教授のいすをついだ。27年間、ミュンヘンの研究室をひきいた。むすめのエヴァは、のちにノーベル賞を受けるリネンと結婚した。",
    },
  ],
  impact: {
    lead: "胆汁酸とステロイドの研究は、体の中ではたらく物質のつくりを知る土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "論文",
        value: "約400本",
        note: "ヴィーラントが書いた論文の数。",
        source: {
          label: "NobelPrize.org「Heinrich Wieland – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1927/wieland/biographical/",
        },
      },
      {
        label: "ステロイドの骨組み",
        value: "1932年",
        note: "胆汁酸の研究が、ステロイドの炭素の骨組みの解明につながった。",
        source: {
          label: "NobelPrize.org「Heinrich Wieland – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1927/wieland/biographical/",
        },
      },
    ],
    moneyNote:
      "胆汁酸の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（消化と吸収）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
    { label: "ヴィルシュテッター（葉緑素）", href: "/learn/nobel/willstatter" },
    {
      label: "ヴィンダウス（ステロールとビタミンD）",
      href: "/learn/nobel/windaus",
    },
    {
      label: "ハンス・フィッシャー（ヘミンと葉緑素）",
      href: "/learn/nobel/hfischer",
    },
    { label: "スタンリー（ミュンヘンで学んだ）", href: "/learn/nobel/stanley" },
    { label: "リネン（教え子）", href: "/learn/nobel/lynen" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1927」",
      url: "https://www.nobelprize.org/prizes/chemistry/1927/summary/",
    },
    {
      label: "NobelPrize.org「Heinrich Wieland – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1927/wieland/facts/",
    },
    {
      label: "NobelPrize.org「Heinrich Wieland – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1927/wieland/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
