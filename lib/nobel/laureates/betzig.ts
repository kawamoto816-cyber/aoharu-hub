import type { NobelLaureate } from "../types";

// エリック・ベツィグ（2014年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2014年 化学賞の press release、エリック・ベツィグの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const BETZIG: NobelLaureate = {
  id: "betzig",
  group: "world",
  name: "エリック・ベツィグ",
  reading: "えりっく・べつぃぐ",
  nameEn: "Eric Betzig",
  year: 2014,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the development of super-resolved fluorescence microscopy",
  motivationJa:
    "超解像蛍光顕微鏡の開発に対して（シュテファン・ヘル、ウィリアム・モーナーと3人で受賞）",
  living: true,
  hitokoto:
    "分子を1つずつ光らせて画像を重ね、光の顕微鏡の限界をこえたアメリカの物理学者。子どものころは宇宙船の設計図をかいた。",
  data: [
    ["生まれ", "1960年1月13日、アメリカのミシガン州アナーバー"],
    ["受賞", "2014年 ノーベル化学賞（ヘル、モーナーと3分の1ずつ）"],
    ["受賞のときの所属", "ハワード・ヒューズ医学研究所 ジャネリア研究所（アメリカ）"],
    ["学び", "1983年 カリフォルニア工科大学（物理学）、1988年 コーネル大学で博士"],
    ["しごと", "ベル研究所、会社での仕事をへて、2005年からジャネリア研究所"],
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
      title: "宇宙船の設計図",
      body: "子どものころ、こまかい宇宙船の設計図をかき、5年生の先生が学校のろうかにはってくれた。",
    },
    {
      title: "科学キット",
      body: "3年生のとき、友だちの家にとどく科学キットで、いっしょに電池をつくったり実験したりした。",
    },
    {
      title: "科学者からの返事",
      body: "クォークについて大学の科学者に手紙を書き、返事が来て大よろこびした。",
    },
  ],
  impact: {
    lead: "超解像顕微鏡は、細胞の中の分子を直接見る道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "1分子を使う方法",
        value: "2006年",
        note: "分子を1つずつ光らせて画像を重ねる方法を初めて使った。",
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
    { label: "シュテファン・ヘル（同じ年に受賞）", href: "/learn/nobel/swhell" },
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
      label: "NobelPrize.org「Eric Betzig – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2014/betzig/facts/",
    },
    {
      label: "NobelPrize.org「Eric Betzig – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2014/betzig/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
