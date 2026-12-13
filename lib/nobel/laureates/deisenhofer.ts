import type { NobelLaureate } from "../types";

// ヨハン・ダイゼンホーファー（1988年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1988年 化学賞の press release、ダイゼンホーファーの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// 構造を決めた年は facts（1983年）と press release（1982〜85年）でちがうので、press release のはばのある書き方にした。

export const DEISENHOFER: NobelLaureate = {
  id: "deisenhofer",
  group: "world",
  name: "ヨハン・ダイゼンホーファー",
  reading: "よはん・だいぜんほーふぁー",
  nameEn: "Johann Deisenhofer",
  year: 1988,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the determination of the three-dimensional structure of a photosynthetic reaction centre",
  motivationJa:
    "光合成の反応中心のたんぱく質の、立体のつくりを明らかにしたことに対して（ハルトムート・ミヒェル、ロベルト・フーバーと3人で受賞）",
  living: true,
  hitokoto:
    "X線とコンピューターを使って、光合成の反応中心のたんぱく質の形を原子のレベルで明らかにした人。",
  data: [
    ["生まれ", "1943年9月30日、ドイツのツザマルトハイム"],
    ["受賞", "1988年 ノーベル化学賞（ミヒェル、フーバーと3分の1ずつ）"],
    ["受賞のときの所属", "テキサス大学サウスウェスタン医療センター（アメリカのダラス）"],
    ["学び", "1963年 アウクスブルクのホルバイン・ギムナジウムで卒業資格、1965年からミュンヘン工科大学で物理学、1974年 博士"],
    ["しごと", "1971年からマックス・プランク生化学研究所（フーバーのグループ）、1988年3月からテキサス大学サウスウェスタン医療センターの教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "光合成は、日光のエネルギーを、生き物が使える化学のエネルギーにかえるしくみで、ほとんどすべての食べもののもとになっている。その中心ではたらくのは、細胞の膜にうまったたんぱく質だが、膜のたんぱく質は結晶にするのがむずかしく、形がわからなかった。",
      fig: "rc-photosyn",
    },
    {
      title: "どう考えたか",
      body: "1982年から85年にかけて、ミヒェル、ダイゼンホーファー、フーバーの3人は、紫色の細菌の反応中心の結晶にX線を当てて調べ、たんぱく質の中の原子の位置を1つずつ決めていった。",
      fig: "rc-xray",
    },
    {
      title: "どう確かめられたか",
      body: "こうして、光合成の反応中心のたんぱく質の、原子1つ1つの位置まで明らかになった。ノーベル財団の発表は、この成果が、イオンを運ぶポンプや神経の信号など、ほかの膜のたんぱく質を知る手がかりになると書いている。",
      fig: "rc-structure",
    },
  ],
  stories: [
    {
      title: "天文学の本から",
      body: "フレッド・ホイルの天文学の本で天文に興味をもち、1965年に物理学を学ぶことを選んだ。",
    },
    {
      title: "コンピューターが大すき",
      body: "マルティンスリートの研究所で、結晶の形を調べるためのコンピューターのプログラムづくりを楽しんだ。",
    },
    {
      title: "セミナーがきっかけ",
      body: "1982年、ミヒェルのセミナーを聞いて、反応中心の研究にくわわった。",
    },
  ],
  impact: {
    lead: "光合成の反応中心の形がわかり、膜のたんぱく質の研究が大きく進みました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "反応中心の立体のつくり",
        value: "1982〜1985年",
        note: "X線を使って、反応中心のたんぱく質の原子の位置を決めた。",
        source: {
          label: "NobelPrize.org「Press release（1988年10月19日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1988/press-release/",
        },
      },
      {
        label: "アメリカでの研究",
        value: "1988年から",
        note: "テキサス大学サウスウェスタン医療センターの教授になった。",
        source: {
          label: "NobelPrize.org「Johann Deisenhofer – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1988/deisenhofer/biographical/",
        },
      },
    ],
    moneyNote:
      "生化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ハルトムート・ミヒェル（同じ年に受賞・共同研究）", href: "/learn/nobel/hmichel" },
    { label: "ロベルト・フーバー（同じ年に受賞・研究の先生）", href: "/learn/nobel/huber" },
    { label: "メルヴィン・カルヴィン（光合成のしくみ）", href: "/learn/nobel/calvin" },
    { label: "中学理科（植物のつくりとはたらき）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1988年10月19日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1988/press-release/",
    },
    {
      label: "NobelPrize.org「Johann Deisenhofer – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1988/deisenhofer/facts/",
    },
    {
      label: "NobelPrize.org「Johann Deisenhofer – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1988/deisenhofer/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
