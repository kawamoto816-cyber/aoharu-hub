import type { NobelLaureate } from "../types";

// セオドア・ウィリアム・リチャーズ（1914年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1914年の summary）で確かめた（2026-12-05）。
// summary によると、1914年の化学賞は1年あとにまわされ、1915年にさずけられた。
// 「アメリカ人ではじめての化学賞」は読んだページにないので書かない。

export const RICHARDS: NobelLaureate = {
  id: "richards",
  group: "world",
  name: "セオドア・リチャーズ",
  reading: "せおどあ・りちゃーず",
  nameEn: "Theodore William Richards",
  year: 1914,
  field: "chemistry",
  share: 1,
  motivationEn:
    "in recognition of his accurate determinations of the atomic weight of a large number of chemical elements",
  motivationJa:
    "たくさんの元素の原子量を、正確にはかったことをたたえて（単独受賞）",
  living: false,
  hitokoto:
    "元素の重さのものさし「原子量」を、それまでにない正確さではかり直した人。1912年までに、30をこえる大切な元素の原子量をはかった。",
  photo: {
    src: "/media/nobel/richards.jpg",
    width: 400,
    height: 550,
    alt: "めがねと口ひげの男性の白黒の肖像写真",
    caption: "セオドア・リチャーズ（1910年ごろ）",
    credit: {
      via: "Wikimedia Commons（アメリカ議会図書館）",
      author: "Bain News Service",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Theo._W._Richards_LCCN2014700251.jpg",
    },
  },
  data: [
    ["生まれ", "1868年1月31日、アメリカ・ペンシルベニア州ジャーマンタウン"],
    ["亡くなった日", "1928年4月2日、アメリカ・マサチューセッツ州ケンブリッジ"],
    ["受賞", "1914年 ノーベル化学賞（単独受賞。実際にさずけられたのは1915年）"],
    ["受賞のときの所属", "ハーバード大学"],
    ["学び", "ハバフォード大学、ハーバード大学（1888年 博士）、ドイツ"],
    ["しごと", "1901年 ハーバード大学の教授、1903年 化学科長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子量は、元素の原子1個の重さをくらべる、化学のものさしだ。ものさしがずれていると、化学の計算がすべてずれてしまう。けれど、それまでの原子量には、まちがいのもとがまじっていた。",
      fig: "richards-scale",
    },
    {
      title: "どう考えたか",
      body: "リチャーズは、原子量を正確にはかる方法をつくり、まちがいのもとをへらした。facts によると、そのひとつが、試料にふくまれる水分だった。気体や固体にとじこめられた水分が、結果をくるわせることも示した。",
      fig: "richards-water",
    },
    {
      title: "どう確かめられたか",
      body: "1904年ごろには、いくつかの元素で、それまでの原子量を正しく直した。1912年までに、30をこえる大切な元素の原子量を、とても高い正確さではかり直した。",
      fig: "richards-elements",
    },
  ],
  stories: [
    {
      title: "画家の父と詩人の母",
      body: "父は風景や海の絵で知られた画家、母は詩人だった。14歳まで、母から教育を受けた。",
    },
    {
      title: "ドイツの大学をことわる",
      body: "1901年、ドイツのゲッティンゲン大学から教授にむかえたいと言われたが、ことわってハーバード大学にのこった。",
    },
    {
      title: "約300本の論文",
      body: "原子や分子の体積、温度計の目もりの基準などの研究もした。biographical によると、論文は約300本。",
    },
  ],
  impact: {
    lead: "正確な原子量は、化学のあらゆる計算の土台になります。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "はかり直した元素",
        value: "30をこえる",
        note: "1912年までに、大切な元素の原子量を、とても高い正確さではかり直した。",
        source: {
          label: "NobelPrize.org「Theodore W. Richards – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1914/richards/biographical/",
        },
      },
      {
        label: "論文",
        value: "約300本",
        note: "リチャーズが書いた論文の数。",
        source: {
          label: "NobelPrize.org「Theodore W. Richards – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1914/richards/biographical/",
        },
      },
    ],
    moneyNote:
      "原子量の精密な測定の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（原子と分子）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・物質量）", href: "/learn/ko-rika" },
    { label: "ラムゼー（新しい元素を見つけた）", href: "/learn/nobel/ramsay" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1914」",
      url: "https://www.nobelprize.org/prizes/chemistry/1914/summary/",
    },
    {
      label: "NobelPrize.org「Theodore W. Richards – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1914/richards/facts/",
    },
    {
      label: "NobelPrize.org「Theodore W. Richards – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1914/richards/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
