import type { NobelLaureate } from "../types";

// ウィリアム・モーナー（2014年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2014年 化学賞の press release、ウィリアム・モーナーの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const MOERNER: NobelLaureate = {
  id: "moerner",
  group: "world",
  name: "ウィリアム・モーナー",
  reading: "うぃりあむ・もーなー",
  nameEn: "William E. Moerner",
  year: 2014,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the development of super-resolved fluorescence microscopy",
  motivationJa:
    "超解像蛍光顕微鏡の開発に対して（エリック・ベツィグ、シュテファン・ヘルと3人で受賞）",
  living: true,
  hitokoto:
    "1つの分子の光をとらえる方法を開き、超解像顕微鏡の土台をきずいたアメリカの化学者。中学の科学コンテストで大賞をとった。",
  data: [
    ["生まれ", "1953年6月24日、アメリカのカリフォルニア州プレザントン"],
    ["受賞", "2014年 ノーベル化学賞（ベツィグ、ヘルと3分の1ずつ）"],
    ["受賞のときの所属", "スタンフォード大学（アメリカ）"],
    ["学び", "1975年 セントルイス・ワシントン大学（物理学、電気工学、数学）、1982年 コーネル大学で博士"],
    ["しごと", "1981〜95年 IBM アルマデン研究所、1995〜98年 カリフォルニア大学サンディエゴ校、1998年からスタンフォード大学"],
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
      title: "オイルのねばりけ",
      body: "中学2年の科学コンテストで、エンジンオイルのねばりけを、流れる時間ではかる研究をして大賞をとった。",
    },
    {
      title: "「ウィオ」",
      body: "大学の友だちに、スーパーのふくろに書かれていた言葉から「ウィオ」というあだ名をつけられた。",
    },
    {
      title: "小さな丘でスキー",
      body: "テキサス育ちでスキーは初心者だったが、大学のそばの小さな丘で練習した。",
    },
  ],
  impact: {
    lead: "超解像顕微鏡は、細胞の中の分子を直接見る道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "1つの分子の光",
        value: "研究の土台",
        note: "1つの分子の光をとらえる研究で、超解像顕微鏡の土台をきずいた。",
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
    { label: "シュテファン・ヘル（同じ年に受賞）", href: "/learn/nobel/swhell" },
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
      label: "NobelPrize.org「William E. Moerner – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2014/moerner/facts/",
    },
    {
      label: "NobelPrize.org「William E. Moerner – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2014/moerner/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
