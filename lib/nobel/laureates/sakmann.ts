import type { NobelLaureate } from "../types";

// ベルト・ザクマン（1991年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1991年 生理学・医学賞の press release、ベルト・ザクマンの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// 生理学・医学賞の press release はページが読めなかったので、facts と biographical だけで書いた。

export const SAKMANN: NobelLaureate = {
  id: "sakmann",
  group: "world",
  name: "ベルト・ザクマン",
  reading: "べると・ざくまん",
  nameEn: "Bert Sakmann",
  year: 1991,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries concerning the function of single ion channels in cells",
  motivationJa:
    "細胞の中の1つ1つのイオンチャネルのはたらきについての発見に対して（エルヴィン・ネーアーと2分の1ずつ）",
  living: true,
  hitokoto:
    "ネーアーといっしょに、細胞のイオンの通り道を調べるパッチクランプ法をつくった人。子どものころは模型の船や飛行機づくりに夢中。",
  data: [
    ["生まれ", "1942年6月12日、ドイツのシュトゥットガルト"],
    ["受賞", "1991年 ノーベル生理学・医学賞（ネーアーと2分の1ずつ）"],
    ["受賞のときの所属", "マックス・プランク医学研究所（ドイツのハイデルベルク）"],
    ["学び", "シュトゥットガルトのギムナジウム、テュービンゲン大学などで医学、ミュンヘンで博士の研究"],
    ["しごと", "1966年からマックス・プランク協会、1970〜73年 ロンドン大学（カッツの研究室）、ゲッティンゲンでネーアーと16年研究、のちにハイデルベルク"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "細胞の表面では、電気をもつ原子（イオン）がいつも出入りしている。これは、神経や筋肉が信号を伝えるのにとても大切だ。でも、イオンがどこを通っているのか、とても弱い電流なのではかることができなかった。",
      fig: "ion-cell",
    },
    {
      title: "どう考えたか",
      body: "1970年代の後半から1980年ごろ、ネーアーとザクマンは、細いガラスの管を細胞の表面にぴったりおしあてて、そのせまい部分を流れるとても弱い電流をはかる方法（パッチクランプ法）をつくった。1976年に、初めて1つのイオンの通り道の記録を発表した。",
      fig: "ion-patch",
    },
    {
      title: "どう確かめられたか",
      body: "はかった結果、イオンは細胞の表面にある「イオンチャネル」という分子の通り道を通ること、チャネルが開いたり閉じたりすることがわかった。この方法で、ほとんどどんな細胞のチャネルも調べられるようになった。",
      fig: "ion-open",
    },
  ],
  stories: [
    {
      title: "模型づくりに夢中",
      body: "子どものころ、家ではモーターやヨットの模型の船、ラジコンの飛行機をつくって過ごした。学校では物理の授業だけが本当に好きだった。",
    },
    {
      title: "生き物を機械のように考える",
      body: "高校の最後の年、生き物を機械の考え方で理解しようとする学問（サイバネティクス）を知り、心をひかれた。",
    },
    {
      title: "カッツの研究室で",
      body: "1970〜73年、ロンドンのカッツの研究室で研究した。",
    },
  ],
  impact: {
    lead: "イオンチャネルのしくみがわかり、神経や筋肉のはたらきの理解が進みました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "1つのイオンチャネルの記録",
        value: "1976年",
        note: "ネーアーとともに、初めて1つのイオンの通り道の記録を発表した。",
        source: {
          label: "NobelPrize.org「Erwin Neher – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1991/neher/biographical/",
        },
      },
      {
        label: "どんな細胞でも調べられる",
        value: "パッチクランプ法の発展",
        note: "なかまとともに方法を広げ、ほとんどどんな細胞のチャネルも調べられるようにした。",
        source: {
          label: "NobelPrize.org「Bert Sakmann – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1991/sakmann/biographical/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "エルヴィン・ネーアー（同じ年に受賞・共同研究）", href: "/learn/nobel/neher" },
    { label: "バーナード・カッツ（ロンドンの先生）", href: "/learn/nobel/katz" },
    { label: "中学理科（刺激と反応・神経）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Bert Sakmann – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1991/sakmann/facts/",
    },
    {
      label: "NobelPrize.org「Bert Sakmann – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1991/sakmann/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
