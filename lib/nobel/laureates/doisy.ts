import type { NobelLaureate } from "../types";

// エドワード・ドイジー（1943年 生理学・医学賞、ダムと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1943年の summary）で確かめた（2026-12-05）。
// 戦争中の仕事は書かない。動物を使った実験のくわしいことは書かない。亡くなった場所は facts だけなので書かない。
// 写真は、ウェルカム・コレクションの1935年の集合写真（CC BY 4.0）からドイジーを切りぬいたもの。

export const DOISY: NobelLaureate = {
  id: "doisy",
  group: "world",
  name: "エドワード・ドイジー",
  reading: "えどわーど・どいじー",
  nameEn: "Edward Adelbert Doisy",
  year: 1943,
  field: "medicine",
  share: 1 / 2,
  motivationEn: "for his discovery of the chemical nature of vitamin K",
  motivationJa:
    "ビタミンKがどんな化学物質かを明らかにしたことに対して（ダムと半分ずつ）",
  living: false,
  hitokoto:
    "ダムが見つけたビタミンKを純粋な形でとり出し、その構造を明らかにして、人の手で作れるようにした人。ホルモンの研究でも知られる。",
  photo: {
    src: "/media/nobel/doisy.jpg",
    width: 195,
    height: 278,
    alt: "めがねをかけた男性の白黒写真",
    caption: "エドワード・ドイジー（1935年）",
    credit: {
      via: "Wikimedia Commons（ウェルカム・コレクション）",
      author: "作者不明",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Edward_A_Doisy_07-1935.jpg",
    },
  },
  data: [
    ["生まれ", "1893年11月13日、アメリカのイリノイ州ヒューム"],
    ["亡くなった日", "1986年10月23日"],
    ["受賞", "1943年 ノーベル生理学・医学賞（ダムと半分ずつ、1944年に授与）"],
    ["受賞のときの所属", "セントルイス大学（アメリカ）"],
    ["学び", "イリノイ大学（1914年・1916年）、ハーバード大学（1920年 博士）"],
    [
      "しごと",
      "1923年 セントルイス大学の生化学の教授、1924年から生化学部門の主任",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ダムは、血が固まるのに必要な物質ビタミンKを見つけた。では、ビタミンKはどんな化学物質で、どうすれば手に入れられるのだろうか。",
      fig: "doisy-question",
    },
    {
      title: "どう考えたか",
      body: "ドイジーは1939年、2種類のビタミンKを純粋な形でとり出すことに成功した。1940年には、アルファルファからとれるK1と、魚粉からとれるK2を区別した。2つは同じようにはたらくが、構造が少しちがう。",
      fig: "doisy-k1k2",
    },
    {
      title: "どう確かめられたか",
      body: "純粋なビタミンKを手に入れたことで、その構造を決め、人の手で作れるようになった。1939年には、ドイジーたちをふくむいくつかの研究グループがビタミンKを合成した。",
      fig: "doisy-synthesis",
    },
  ],
  stories: [
    {
      title: "ホルモンの研究も",
      body: "おもな関心はホルモンの研究だった。1929〜1930年にエストロン（女性ホルモンのひとつ）をとり出した。ほぼ同じころ、ドイツのブーテナントも別にとり出した。",
    },
    {
      title: "名前がついた研究室",
      body: "セントルイス大学の生化学部門は、1955年に「エドワード・A・ドイジー部門」と名前が変えられた。",
    },
    {
      title: "4人の息子",
      body: "1918年に結婚し、4人の息子がいた。",
    },
  ],
  impact: {
    lead: "ビタミンKの構造がわかり、人の手で作れるようになったことは、出血の治療に役立ちました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "純粋なビタミンKをとり出した年",
        value: "1939年",
        note: "2種類のビタミンKを純粋な形でとり出し、構造を決めた。",
        source: {
          label: "NobelPrize.org「Edward A. Doisy – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1943/doisy/facts/",
        },
      },
      {
        label: "とくに大切になった治療",
        value: "小さな子どもの出血",
        note: "ビタミンKを人の手で作れるようになったことが役立った。",
        source: {
          label: "NobelPrize.org「Edward A. Doisy – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1943/doisy/facts/",
        },
      },
    ],
    moneyNote:
      "ビタミンKの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（血液のはたらき）", href: "/learn/chu-rika" },
    { label: "ダム（ビタミンKの発見）", href: "/learn/nobel/dam" },
    { label: "ブーテナント（エストロン）", href: "/learn/nobel/butenandt" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1943」",
      url: "https://www.nobelprize.org/prizes/medicine/1943/summary/",
    },
    {
      label: "NobelPrize.org「Edward A. Doisy – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1943/doisy/facts/",
    },
    {
      label: "NobelPrize.org「Edward A. Doisy – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1943/doisy/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
