import type { NobelLaureate } from "../types";

// リヒャルト・エルンスト（1991年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1991年 化学賞の press release、リヒャルト・エルンストの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const RERNST: NobelLaureate = {
  id: "rernst",
  group: "world",
  name: "リヒャルト・エルンスト",
  reading: "りひゃると・えるんすと",
  nameEn: "Richard R. Ernst",
  year: 1991,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his contributions to the development of the methodology of high resolution nuclear magnetic resonance (NMR) spectroscopy",
  motivationJa:
    "高い分解能の核磁気共鳴（NMR）分光法の方法を発展させたことに対して（単独受賞）",
  living: false,
  hitokoto:
    "原子核を小さな磁石のように使って分子のつくりを調べる NMR を、ずっと感度がよく、くわしく見られる方法にした化学者。チェロもひいた。",
  data: [
    ["生まれ", "1933年8月14日、スイスのヴィンタートゥール"],
    ["亡くなった日", "2021年6月4日、スイスのヴィンタートゥール"],
    ["受賞", "1991年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "スイス連邦工科大学（ETH、スイスのチューリッヒ）"],
    ["学び", "スイス連邦工科大学で化学、1962年 博士"],
    ["しごと", "1962〜68年 アメリカのバリアン社、1968年からスイス連邦工科大学で NMR の研究グループをひきいる"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子核は小さな磁石のようにふるまうので、強い磁石の中に入れて電波を当てると、決まった振動数で反応する（核磁気共鳴、NMR）。この振動数は、まわりの原子によって少しかわるので、分子のつくりを調べられる。でも、それまでの方法は感度が低かった。",
      fig: "nmr-spin",
    },
    {
      title: "どう考えたか",
      body: "1966年、エルンストは、ゆっくり電波をかえる代わりに、短く強い電波を何度も当て、コンピューターで信号をたし合わせて計算（フーリエ変換）する方法を考えた。感度は10倍、ときには100倍もよくなった。",
      fig: "nmr-pulse",
    },
    {
      title: "どう確かめられたか",
      body: "1975〜76年には、2次元の NMR の方法を示し、たんぱく質のような大きな分子も調べられるようになった。ノーベル財団の発表は、NMR が化学のほとんどすべての分野で使われ、体の断面の画像をつくる方法にもつながったと書いている。",
      fig: "nmr-2d",
    },
  ],
  stories: [
    {
      title: "作曲家より化学者",
      body: "13歳ごろ化学の実験に夢中になり、化学の本を手あたりしだいに読んで、作曲家ではなく化学者になろうと決めた。",
    },
    {
      title: "チェロをひく",
      body: "高校のころ、チェロで室内楽や教会の音楽を演奏し、作曲もしてみた。",
    },
    {
      title: "ネパールの絵",
      body: "1968年にネパールをおとずれ、チベットのまき物の絵（タンカ）など、アジアの美術を一生愛するようになった。",
    },
  ],
  impact: {
    lead: "NMR の進歩は、分子のつくりを調べる化学の大切な道具を生みました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "フーリエ変換 NMR",
        value: "1966年",
        note: "短い電波とコンピューターの計算で、NMR の感度を10〜100倍にした。",
        source: {
          label: "NobelPrize.org「Press release（1991年10月16日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1991/press-release/",
        },
      },
      {
        label: "2次元 NMR",
        value: "1975〜1976年",
        note: "大きな分子も調べられる2次元の NMR の方法を示した。",
        source: {
          label: "NobelPrize.org「Press release（1991年10月16日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1991/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "フェリックス・ブロッホ（NMR の発見）", href: "/learn/nobel/bloch" },
    { label: "エドワード・パーセル（NMR の発見）", href: "/learn/nobel/purcell" },
    { label: "高校理科（化学・物質の構造）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1991年10月16日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1991/press-release/",
    },
    {
      label: "NobelPrize.org「Richard R. Ernst – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1991/ernst/facts/",
    },
    {
      label: "NobelPrize.org「Richard R. Ernst – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1991/ernst/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
