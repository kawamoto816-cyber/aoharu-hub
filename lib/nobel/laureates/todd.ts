import type { NobelLaureate } from "../types";

// アレクサンダー・トッド（1957年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical）で確かめた（2026-12-06）。
// 亡くなった場所は facts だけなので書かない。ATP は読んだページに名前が出てこないので書かない。
// 写真は、出どころと権利がはっきりした一人の肖像が見つからなかったので、のせない。

export const TODD: NobelLaureate = {
  id: "todd",
  group: "world",
  name: "アレクサンダー・トッド",
  reading: "あれくさんだー・とっど",
  nameEn: "Alexander Robertus Todd",
  year: 1957,
  field: "chemistry",
  share: 1,
  motivationEn: "for his work on nucleotides and nucleotide co-enzymes",
  motivationJa: "ヌクレオチドとヌクレオチド補酵素の研究に対して（単独受賞）",
  living: false,
  hitokoto:
    "DNA や RNA の部品「ヌクレオチド」を化学の方法で分けて調べ、そのつくりを明らかにした人。",
  data: [
    ["生まれ", "1907年10月2日、イギリス（スコットランド）のグラスゴー"],
    ["亡くなった日", "1997年1月10日"],
    ["受賞", "1957年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "ケンブリッジ大学（イギリス）"],
    [
      "学び",
      "1928年 グラスゴー大学、1931年 フランクフルト大学で博士、1933年 オックスフォード大学で博士",
    ],
    [
      "しごと",
      "1938〜1944年 マンチェスター大学の教授、1944年 ケンブリッジ大学の有機化学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "DNA と RNA は、ほとんどすべての生き物の、ほとんどすべての細胞にある。その部品のヌクレオチドは、「塩基」とよばれる部分、糖、1つ以上のリン酸からできている。けれども、それぞれがどうつながっているのかは、まだくわしくわかっていなかった。",
      fig: "todd-question",
    },
    {
      title: "どう考えたか",
      body: "1940年ごろから、トッドはヌクレオチドの組み立てを、くわしく調べはじめた。化学の方法でヌクレオチドをばらばらに分け、その部分を調べた。",
      fig: "todd-split",
    },
    {
      title: "どう確かめられたか",
      body: "分けた部分を、組み立て方がわかっている材料からつくった物質とくらべた。こうして、ヌクレオチドとヌクレオチド補酵素のつくりを明らかにした。",
      fig: "todd-compare",
    },
  ],
  stories: [
    {
      title: "ロビンソンのもとで",
      body: "1931年から1934年まで、オックスフォード大学でロビンソンといっしょに、花などの色のもとになる物質を研究した。",
    },
    {
      title: "ビタミンの研究も",
      body: "ビタミン B1、ビタミン E、ビタミン B12 の化学や、昆虫の色のもとになる物質も研究した。",
    },
    {
      title: "義理の父もノーベル賞",
      body: "妻のアリソンは、ノーベル生理学・医学賞を受けたヘンリー・デールのむすめだった。",
    },
  ],
  impact: {
    lead: "DNA や RNA の部品のつくりを化学で明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ヌクレオチドの研究",
        value: "1940年ごろから",
        note: "ヌクレオチドを化学の方法で分けて、そのつくりを調べた。",
        source: {
          label: "NobelPrize.org「Alexander R. Todd – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1957/todd/facts/",
        },
      },
      {
        label: "ヌクレオチドの部品",
        value: "塩基・糖・リン酸",
        note: "DNA と RNA の部品は、この3つの部分からできている。",
        source: {
          label: "NobelPrize.org「Alexander R. Todd – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1957/todd/facts/",
        },
      },
    ],
    moneyNote:
      "ヌクレオチドの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（遺伝とDNA）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・DNAとRNA）", href: "/learn/ko-rika" },
    {
      label: "クリック、ワトソン、ウィルキンス（DNAの二重らせん）",
      href: "/learn/nobel/dna",
    },
    {
      label: "ロビンソン（オックスフォードでの先生）",
      href: "/learn/nobel/robinson",
    },
    { label: "デール（妻の父）", href: "/learn/nobel/dale" },
    {
      label: "サンガー（タンパク質とDNAのならび方）",
      href: "/learn/nobel/sanger",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Alexander R. Todd – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1957/todd/facts/",
    },
    {
      label: "NobelPrize.org「Alexander R. Todd – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1957/todd/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
