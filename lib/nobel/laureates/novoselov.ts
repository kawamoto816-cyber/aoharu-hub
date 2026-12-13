import type { NobelLaureate } from "../types";

// コンスタンチン・ノボセロフ（2010年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2010年 物理学賞の press release、コンスタンチン・ノボセロフの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const NOVOSELOV: NobelLaureate = {
  id: "novoselov",
  group: "world",
  name: "コンスタンチン・ノボセロフ",
  reading: "こんすたんちん・のぼせろふ",
  nameEn: "Konstantin Novoselov",
  year: 2010,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for groundbreaking experiments regarding the two-dimensional material graphene",
  motivationJa:
    "2次元の物質グラフェンについての画期的な実験に対して（アンドレ・ガイムと2分の1ずつ）",
  living: true,
  hitokoto:
    "ガイムとともにグラフェンをとり出したロシア生まれの物理学者。ごみ箱にあったテープで最初の実験をした。",
  data: [
    ["生まれ", "1974年8月23日、ロシアのニジニ・タギル"],
    ["受賞", "2010年 ノーベル物理学賞（ガイムと2分の1ずつ）"],
    ["受賞のときの所属", "マンチェスター大学（イギリス）"],
    ["学び", "1991年 モスクワ物理工科大学に入学、2004年 オランダのナイメーヘン大学で博士"],
    ["しごと", "1999年からガイムのもとで研究、2001年からマンチェスター大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "えんぴつのしんの黒鉛は、炭素の原子がならんだうすい層が何まいも重なってできている。原子1個分の厚さの層を1まいだけとり出すことは、できないと考えられていた。",
      fig: "graphene-pencil",
    },
    {
      title: "どう考えたか",
      body: "2004年、ガイムとノボセロフは、ふつうのセロハンテープで黒鉛をはがしていき、原子1個分の厚さの炭素のシート「グラフェン」をとり出した。",
      fig: "graphene-tape",
    },
    {
      title: "どう確かめられたか",
      body: "グラフェンはとてもうすくて強く、銅と同じくらい電気をよく通し、ほとんどすきとおっている。ノーベル財団の発表は、速いトランジスタ、すきとおったタッチパネル、軽くて強い材料などへの応用が期待されると書いている。",
      fig: "graphene-use",
    },
  ],
  stories: [
    {
      title: "ごみ箱のテープ",
      body: "ごみ箱にあったセロハンテープで黒鉛をはがし、1時間ほどで最初のグラフェンの装置をつくった。テープの方法は研究室の仲間から教わった。",
    },
    {
      title: "黒鉛の鉱山",
      body: "イギリスの湖水地方にある、世界で最初の黒鉛の鉱山をたずねた。",
    },
  ],
  impact: {
    lead: "グラフェンの発見は、新しい材料の研究を大きく広げました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "グラフェン",
        value: "2004年",
        note: "セロハンテープで黒鉛をはがし、原子1個分の厚さの炭素のシートをとり出した。",
        source: {
          label: "NobelPrize.org「Andre Geim – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/2010/geim/facts/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "アンドレ・ガイム（同じ年に受賞）", href: "/learn/nobel/geim" },
    { label: "カール、クロトー、スモーリー（炭素のボール C60）", href: "/learn/nobel/kroto" },
    { label: "中学理科（物質のすがた）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2010年10月5日）」",
      url: "https://www.nobelprize.org/prizes/physics/2010/press-release/",
    },
    {
      label: "NobelPrize.org「Konstantin Novoselov – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2010/novoselov/facts/",
    },
    {
      label: "NobelPrize.org「Konstantin Novoselov – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2010/novoselov/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
