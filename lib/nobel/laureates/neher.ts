import type { NobelLaureate } from "../types";

// エルヴィン・ネーアー（1991年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1991年 生理学・医学賞の press release、エルヴィン・ネーアーの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// 生理学・医学賞の press release はページが読めなかったので、facts と biographical だけで書いた。

export const NEHER: NobelLaureate = {
  id: "neher",
  group: "world",
  name: "エルヴィン・ネーアー",
  reading: "えるゔぃん・ねーあー",
  nameEn: "Erwin Neher",
  year: 1991,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries concerning the function of single ion channels in cells",
  motivationJa:
    "細胞の中の1つ1つのイオンチャネルのはたらきについての発見に対して（ベルト・ザクマンと2分の1ずつ）",
  living: true,
  hitokoto:
    "ザクマンといっしょに、細胞の表面のイオンの通り道を流れるとても弱い電流をはかる方法をつくった人。",
  data: [
    ["生まれ", "1944年3月20日、ドイツのランツベルク"],
    ["受賞", "1991年 ノーベル生理学・医学賞（ザクマンと2分の1ずつ）"],
    ["受賞のときの所属", "マックス・プランク生物物理化学研究所（ドイツのゲッティンゲン）"],
    ["学び", "1963年 ミンデルハイムのギムナジウムを卒業、ミュンヘン工科大学で物理学、1966〜67年 アメリカのウィスコンシン大学で修士、ミュンヘンで生物物理学の博士の研究"],
    ["しごと", "1973年からゲッティンゲンでザクマンと研究、1976年 アメリカのイェール大学、1986年 ゲッティンゲン大学の名誉教授"],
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
      title: "庭の観察",
      body: "子どものころ、家の大きな庭で何時間も植物や動物を観察し、庭の小石をほとんど知っていた。",
    },
    {
      title: "生物物理学者になる",
      body: "ギムナジウムのころ、物理と数学がいちばん好きで、神経の信号の理論の本を読み、「生物物理学者」になろうと決めた。",
    },
    {
      title: "アメリカで修士",
      body: "1966年に奨学金でアメリカのウィスコンシン大学へ行き、1年ほどで修士になった。",
    },
  ],
  impact: {
    lead: "イオンチャネルのしくみがわかり、神経や筋肉のはたらきの理解が進みました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "1つのイオンチャネルの記録",
        value: "1976年",
        note: "ザクマンとともに、初めて1つのイオンの通り道の記録を発表した。",
        source: {
          label: "NobelPrize.org「Erwin Neher – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1991/neher/biographical/",
        },
      },
      {
        label: "弱い電流をはかる方法",
        value: "1980年ごろ",
        note: "イオンの動きによるとても弱い電流をはかる方法をつくった。",
        source: {
          label: "NobelPrize.org「Erwin Neher – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1991/neher/facts/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ベルト・ザクマン（同じ年に受賞・共同研究）", href: "/learn/nobel/sakmann" },
    { label: "中学理科（刺激と反応・神経）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Erwin Neher – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1991/neher/facts/",
    },
    {
      label: "NobelPrize.org「Erwin Neher – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1991/neher/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
