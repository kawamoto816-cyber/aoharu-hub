import type { NobelLaureate } from "../types";

// ヘンリク・ダム（1943年 生理学・医学賞、ドイジーと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1943年の summary）で確かめた（2026-12-05）。
// 戦争のことは書かない。動物を使った実験のくわしいことは書かない。「K」の名前の由来は読んだページにないので書かない。
// 亡くなった場所は facts だけなので書かない。
// 写真は、ヴィリー・プラーガーの1951年の写真（CC BY 3.0 DE）。

export const DAM: NobelLaureate = {
  id: "dam",
  group: "world",
  name: "ヘンリク・ダム",
  reading: "へんりく・だむ",
  nameEn: "Henrik Carl Peter Dam",
  year: 1943,
  field: "medicine",
  share: 1 / 2,
  motivationEn: "for his discovery of vitamin K",
  motivationJa: "ビタミンKを発見したことに対して（ドイジーと半分ずつ）",
  living: false,
  hitokoto:
    "血が固まるために必要な物質、ビタミンKを見つけた人。この発見は、小さな子どもの出血の治療で、とくに大切になった。",
  photo: {
    src: "/media/nobel/dam.jpg",
    width: 400,
    height: 606,
    alt: "めがねを手に持つスーツ姿の男性の白黒写真",
    caption: "ヘンリク・ダム（1951年）",
    credit: {
      via: "Wikimedia Commons（バーデン＝ヴュルテンベルク州立文書館）",
      author: "Willy Pragher",
      license: "CC BY 3.0 DE",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/de/",
      source:
        "https://commons.wikimedia.org/wiki/File:Bad_Schachen_Portr%C3%A4t%3B_Henrik_Dam_-_W134Nr.020186c_-_Willy_Pragher.jpg",
    },
  },
  data: [
    ["生まれ", "1895年2月21日、デンマークのコペンハーゲン"],
    ["亡くなった日", "1976年4月17日"],
    [
      "受賞",
      "1943年 ノーベル生理学・医学賞（ドイジーと半分ずつ、1944年に授与）",
    ],
    ["受賞のときの所属", "コペンハーゲン工科大学（デンマーク）"],
    [
      "学び",
      "コペンハーゲン工科大学（1920年 化学）、オーストリアのグラーツでプレーグルに微量化学を学ぶ、1934年 コペンハーゲン大学で博士",
    ],
    [
      "しごと",
      "コペンハーゲン大学の生化学研究所、1941年 コペンハーゲン工科大学の生化学の教授、1942〜1945年 アメリカのロチェスター大学",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "体には、炭水化物・タンパク質・脂肪のほかに、ビタミンが必要だ。ダムは、脂肪の少ないえさを食べたニワトリが、出血するとなかなか止まらないことに気づいた。何が足りないのだろうか。",
      fig: "dam-question",
    },
    {
      title: "どう考えたか",
      body: "1934年、えさに麻の実を加えると、出血がおさえられることを示した。そこで、麻の実には、血が固まるのに必要な物質がふくまれていると考えた。これがビタミンKだ。",
      fig: "dam-seed",
    },
    {
      title: "どう確かめられたか",
      body: "そのあと、ビタミンKが動物や植物の中でどこにあり、どんなはたらきをするか、人の医療にどう使えるかを調べた。スイスのカラーとともに、ビタミンKを純粋にとり出す研究も行った。",
      fig: "dam-clot",
    },
  ],
  stories: [
    {
      title: "カラーやプレーグルと",
      body: "オーストリアのグラーツでプレーグルに微量化学を学び、1935年にはチューリッヒでカラーと共同研究をした。",
    },
    {
      title: "アメリカで受賞",
      body: "1942〜1945年、アメリカのロチェスター大学で研究していたあいだに、ノーベル賞を受けた。1946年にデンマークにもどった。",
    },
    {
      title: "次の年にわたされた賞",
      body: "1943年の生理学・医学賞は、その年の選考では決まらず、次の1944年にダムとドイジーに授与された。",
    },
  ],
  impact: {
    lead: "ビタミンKの発見は、出血の治療に役立ちました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ビタミンKの発見",
        value: "1934年",
        note: "麻の実に、血が固まるのに必要な物質があると結論した。",
        source: {
          label: "NobelPrize.org「Henrik Dam – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1943/dam/facts/",
        },
      },
      {
        label: "とくに大切になった治療",
        value: "小さな子どもの出血",
        note: "ビタミンKの知識が、子どもの出血の治療で役立った。",
        source: {
          label: "NobelPrize.org「Henrik Dam – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1943/dam/facts/",
        },
      },
    ],
    moneyNote:
      "ビタミンKの発見の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（血液のはたらき）", href: "/learn/chu-rika" },
    { label: "カラー（ともに研究）", href: "/learn/nobel/karrer" },
    { label: "プレーグル（微量化学の先生）", href: "/learn/nobel/pregl" },
    { label: "エイクマン（ビタミンB1）", href: "/learn/nobel/eijkman" },
    { label: "ドイジー（同じ年の受賞）", href: "/learn/nobel/doisy" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1943」",
      url: "https://www.nobelprize.org/prizes/medicine/1943/summary/",
    },
    {
      label: "NobelPrize.org「Henrik Dam – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1943/dam/facts/",
    },
    {
      label: "NobelPrize.org「Henrik Dam – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1943/dam/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
