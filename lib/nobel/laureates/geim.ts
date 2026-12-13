import type { NobelLaureate } from "../types";

// アンドレ・ガイム（2010年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2010年 物理学賞の press release、アンドレ・ガイムの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const GEIM: NobelLaureate = {
  id: "geim",
  group: "world",
  name: "アンドレ・ガイム",
  reading: "あんどれ・がいむ",
  nameEn: "Andre Geim",
  year: 2010,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for groundbreaking experiments regarding the two-dimensional material graphene",
  motivationJa:
    "2次元の物質グラフェンについての画期的な実験に対して（コンスタンチン・ノボセロフと2分の1ずつ）",
  living: true,
  hitokoto:
    "セロハンテープで黒鉛をはがし、原子1個分の厚さの炭素のシート「グラフェン」をとり出した物理学者。",
  data: [
    ["生まれ", "1958年10月21日、ロシアのソチ"],
    ["受賞", "2010年 ノーベル物理学賞（ノボセロフと2分の1ずつ）"],
    ["受賞のときの所属", "マンチェスター大学（イギリス）"],
    ["学び", "モスクワ物理工科大学、1987年 ロシア科学アカデミー固体物理学研究所で博士"],
    ["しごと", "1990年からヨーロッパのいくつかの大学（オランダのナイメーヘンなど）、2001年からマンチェスター大学"],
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
      title: "うそみたいな本当の話",
      body: "砂漠の旅で、たき火を囲んでうそか本当かを当てるゲームをした。うそのように聞こえる話がほとんど本当だったので、全部勝った。",
    },
    {
      title: "大気の重さは？",
      body: "大学の入学面接で、地球の大気の重さを見つもるように言われ、3分のほとんどをかけ算に使って答えた。",
    },
    {
      title: "両はしから考える",
      body: "物理の先生に、むずかしい問題は両はしから答えの見当をつけるとよいと教わり、いまも研究に使っている。",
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
    { label: "コンスタンチン・ノボセロフ（同じ年に受賞）", href: "/learn/nobel/novoselov" },
    { label: "カール、クロトー、スモーリー（炭素のボール C60）", href: "/learn/nobel/kroto" },
    { label: "中学理科（物質のすがた）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2010年10月5日）」",
      url: "https://www.nobelprize.org/prizes/physics/2010/press-release/",
    },
    {
      label: "NobelPrize.org「Andre Geim – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2010/geim/facts/",
    },
    {
      label: "NobelPrize.org「Andre Geim – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2010/geim/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
