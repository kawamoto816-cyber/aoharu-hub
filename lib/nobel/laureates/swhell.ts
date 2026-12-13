import type { NobelLaureate } from "../types";

// シュテファン・ヘル（2014年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2014年 化学賞の press release、シュテファン・ヘルの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const SWHELL: NobelLaureate = {
  id: "swhell",
  group: "world",
  name: "シュテファン・ヘル",
  reading: "しゅてふぁん・へる",
  nameEn: "Stefan W. Hell",
  year: 2014,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the development of super-resolved fluorescence microscopy",
  motivationJa:
    "超解像蛍光顕微鏡の開発に対して（エリック・ベツィグ、ウィリアム・モーナーと3人で受賞）",
  living: true,
  hitokoto:
    "2つの光を使って、光の顕微鏡の限界をこえる STED 顕微鏡をつくったドイツの物理学者。休みには教科書をノートに書き直して学んだ。",
  data: [
    ["生まれ", "1962年12月23日、ルーマニアのアラド"],
    ["受賞", "2014年 ノーベル化学賞（ベツィグ、モーナーと3分の1ずつ）"],
    ["受賞のときの所属", "マックス・プランク生物物理化学研究所（ゲッティンゲン）、ドイツがん研究センター（ハイデルベルク）"],
    ["学び", "1981年からハイデルベルク大学（物理学）、1990年 博士"],
    ["しごと", "ヨーロッパ分子生物学研究所、フィンランドのトゥルク大学、オックスフォード大学、1997年からゲッティンゲンのマックス・プランク研究所"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "光の顕微鏡では、光の波長の半分（約0.2マイクロメートル）より小さいものは見分けられないとされてきた。1873年にアッベが示したこの限界があった。",
      fig: "superres-limit",
    },
    {
      title: "どう考えたか",
      body: "3人は、光る分子（蛍光分子）を使ってこの限界をこえた。2000年、ヘルは、1つの光で分子を光らせ、もう1つの光でごく小さな点以外の光を消す方法（STED）をつくった。ベツィグとモーナーは、分子を1つずつ光らせたり消したりして、たくさんの画像を重ねる方法の土台をきずき、ベツィグは2006年に初めてこれを使った。",
      fig: "superres-method",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、この顕微鏡で、脳の神経細胞のつなぎ目ができるようすや、パーキンソン病やアルツハイマー病で集まるたんぱく質、受精卵が分かれていくときのたんぱく質などを見られるようになったと書いている。",
      fig: "superres-use",
    },
  ],
  stories: [
    {
      title: "原子の重さ",
      body: "化学の先生の説明で、原子の重さのほとんどが小さな原子核にあると知っておどろいた。",
    },
    {
      title: "教科書を書き直す",
      body: "休みのあいだに教科書をノートに書き直し、それぞれの教科のいちばん大事な考えをつかもうとした。",
    },
    {
      title: "「エイリアン」",
      body: "研究のころ、よくわからない顕微鏡の画像を、コンピュータゲームのキャラクターにたとえて「エイリアン」とよんだ。",
    },
  ],
  impact: {
    lead: "超解像顕微鏡は、細胞の中の分子を直接見る道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "STED 顕微鏡",
        value: "2000年",
        note: "2つの光を使って、小さな点だけを光らせる顕微鏡をつくった。",
        source: {
          label: "NobelPrize.org「Press release（2014年10月8日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2014/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "エリック・ベツィグ（同じ年に受賞）", href: "/learn/nobel/betzig" },
    { label: "ウィリアム・モーナー（同じ年に受賞）", href: "/learn/nobel/moerner" },
    { label: "下村脩（光るたんぱく質 GFP）", href: "/learn/nobel/shimomura" },
    { label: "フリッツ・ゼルニケ（位相差顕微鏡）", href: "/learn/nobel/zernike" },
    { label: "中学理科（生物のからだと細胞）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2014年10月8日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2014/press-release/",
    },
    {
      label: "NobelPrize.org「Stefan W. Hell – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2014/hell/facts/",
    },
    {
      label: "NobelPrize.org「Stefan W. Hell – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2014/hell/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
