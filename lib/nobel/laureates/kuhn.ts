import type { NobelLaureate } from "../types";

// リヒャルト・クーン（1938年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1938年の summary）で確かめた（2026-12-05）。
// 戦争・政治のことは書かない。受賞のときの事情は summary に書かれた事実だけを短く書く。
// 亡くなった場所は facts だけなので書かない。写真は ETH チューリッヒ図書館の肖像（CC BY-SA 3.0）。

export const KUHN: NobelLaureate = {
  id: "kuhn",
  group: "world",
  name: "リヒャルト・クーン",
  reading: "りひゃると・くーん",
  nameEn: "Richard Kuhn",
  year: 1938,
  field: "chemistry",
  share: 1,
  motivationEn: "for his work on carotenoids and vitamins",
  motivationJa: "カロテノイドとビタミンについての研究に対して（単独受賞）",
  living: false,
  hitokoto:
    "にんじんなどにふくまれるカロテンの仲間を調べ、新しいカロテノイドを8種類見つけた人。ビタミンB2やB6の研究も進めた。",
  photo: {
    src: "/media/nobel/kuhn.jpg",
    width: 401,
    height: 594,
    alt: "横を向いた若い男性の白黒の肖像写真",
    caption: "リヒャルト・クーン",
    credit: {
      via: "Wikimedia Commons（ETHチューリッヒ図書館）",
      author: "ETH Zürich",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Richard_Kuhn_ETH-Bib_Dia_248-065.jpg",
    },
  },
  data: [
    ["生まれ", "1900年12月3日、オーストリアのウィーン"],
    ["亡くなった日", "1967年7月31日"],
    ["受賞", "1938年 ノーベル化学賞（単独受賞）"],
    [
      "受賞のときの所属",
      "カイザー・ヴィルヘルム医学研究所、ハイデルベルク大学（ドイツ）",
    ],
    [
      "学び",
      "ウィーン大学、ミュンヘン大学（ヴィルシュテッターのもと、1922年 博士）",
    ],
    [
      "しごと",
      "1926〜1929年 スイスのチューリッヒ工科大学の教授、1929年からハイデルベルクの研究所で化学の研究をひきいる",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "にんじんなどにふくまれるカロテンは、体が育つのに必要なビタミンAのもとになる。カロテンには、いくつかの種類があるらしい。それぞれはどんな物質なのだろうか。",
      fig: "kuhn-question",
    },
    {
      title: "どう考えたか",
      body: "クーンは、物質を分けてとり出す方法（クロマトグラフィー）を発展させた。これで、まざりあった物質を分けて、純粋なものをとり出せるようになった。",
      fig: "kuhn-chromatography",
    },
    {
      title: "どう確かめられたか",
      body: "ほかの研究者とともに2種類のカロテンを見つけたあと、1933年には3種類めのカロテンがあることを確かめた。20年にわたるカロテノイドの研究で、8種類の新しいカロテノイドを見つけ、その形を調べた。ビタミンB2やB6の研究も行った。",
      fig: "kuhn-carotenes",
    },
  ],
  stories: [
    {
      title: "パウリと同級生",
      body: "ウィーンの学校では、8年間、のちにノーベル物理学賞を受けるヴォルフガング・パウリと同じクラスだった。",
    },
    {
      title: "次の年にわたされた賞",
      body: "1938年の化学賞は、その年の選考では決まらず、1939年にクーンに授与された。クーンは国の当局によって賞をことわらされたが、のちに賞状とメダルを受けとった。",
    },
    {
      title: "母は小学校の先生",
      body: "父は技師、母は小学校の先生だった。",
    },
  ],
  impact: {
    lead: "カロテノイドとビタミンの研究は、物質を分けてとり出す方法の発展にもつながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "見つけた新しいカロテノイド",
        value: "8種類",
        note: "20年にわたる研究で見つけ、形を調べた。",
        source: {
          label: "NobelPrize.org「Richard Kuhn – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1938/kuhn/biographical/",
        },
      },
      {
        label: "3種類めのカロテン",
        value: "1933年",
        note: "ほかの研究者と2種類を見つけたあと、3種類めを確かめた。",
        source: {
          label: "NobelPrize.org「Richard Kuhn – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1938/kuhn/facts/",
        },
      },
    ],
    moneyNote:
      "カロテノイドとビタミンの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（消化と吸収）", href: "/learn/chu-rika" },
    { label: "ヴィルシュテッター（先生）", href: "/learn/nobel/willstatter" },
    { label: "カラー（カロテノイドとビタミン）", href: "/learn/nobel/karrer" },
    { label: "高校理科（化学・物質の分離）", href: "/learn/ko-rika" },
    { label: "ルジチカ（次の年の化学賞）", href: "/learn/nobel/ruzicka" },
    { label: "パウリ（同級生）", href: "/learn/nobel/pauli" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1938」",
      url: "https://www.nobelprize.org/prizes/chemistry/1938/summary/",
    },
    {
      label: "NobelPrize.org「Richard Kuhn – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1938/kuhn/facts/",
    },
    {
      label: "NobelPrize.org「Richard Kuhn – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1938/kuhn/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
