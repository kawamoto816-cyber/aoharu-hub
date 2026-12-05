import type { NobelLaureate } from "../types";

// シャルル・ニコル（1928年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1928年の summary）で確かめた（2026-12-05）。
// typhus は「発疹チフス」（シラミがうつす）で、腸チフスとはちがう病気。
// 「入浴」「着がえ」は読んだページにないので書かず、facts の「体を清潔にできると」の言い方にする。
// 病原体の名前（リケッチア）や、実験のくわしい条件は読んだページにないので書かない。戦争の場面は書かない。

export const NICOLLE: NobelLaureate = {
  id: "nicolle",
  group: "world",
  name: "シャルル・ニコル",
  reading: "しゃるる・にこる",
  nameEn: "Charles Jules Henri Nicolle",
  year: 1928,
  field: "medicine",
  share: 1,
  motivationEn: "for his work on typhus",
  motivationJa: "発疹チフスの研究に対して（単独受賞）",
  living: false,
  hitokoto:
    "多くの人の命をうばってきた病気「発疹チフス」が、コロモジラミによってうつることを示した人。病気をふせぐ方法の土台になった。",
  photo: {
    src: "/media/nobel/nicolle.jpg",
    width: 400,
    height: 454,
    alt: "白衣の男性が、試験管のならぶ机で書きものをしている白黒写真",
    caption: "シャルル・ニコル",
    credit: {
      via: "Wikimedia Commons（Wellcome Collection）",
      author: "Wellcome Collection",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Charles_Jules_Henri_Nicolle._Photograph._Wellcome_L0019080.jpg",
    },
  },
  data: [
    ["生まれ", "1866年9月21日、フランスのルーアン"],
    ["亡くなった日", "1936年2月28日、チュニジアのチュニス"],
    ["受賞", "1928年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "チュニスのパスツール研究所"],
    ["学び", "ルーアンとパリで医学を学ぶ（1893年 医学博士）"],
    [
      "しごと",
      "1896年 ルーアンの細菌学研究所の所長、1903〜1936年 チュニスのパスツール研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "発疹チフスは、むかしから大流行をくりかえし、多くの命をうばってきた病気だ。マラリアのように昆虫がうつす病気があるとわかり、発疹チフスもそうではないかと考えられていた。",
      fig: "nicolle-question",
    },
    {
      title: "どう考えたか",
      body: "ニコルは、病人が体を清潔にできるようになると、ほかの人にうつさなくなることに気づいた。体についている何かが、病気をうつしているのではないかと考えた。",
      fig: "nicolle-clean",
    },
    {
      title: "どう確かめられたか",
      body: "1909年、感染したサルからコロモジラミが、感染していないサルへ、かむことで病気をうつすことを示した。発疹チフスをうつすのはコロモジラミだとわかり、病気をふせぐ方法の土台になった。",
      fig: "nicolle-louse",
    },
  ],
  stories: [
    {
      title: "33年間、チュニスで",
      body: "1903年から亡くなる1936年まで、北アフリカのチュニスにあるパスツール研究所の所長をつとめた。研究所は、細菌の研究とワクチンや血清をつくる世界的な場所になった。",
    },
    {
      title: "いろいろな病気にいどむ",
      body: "マルタ熱の予防接種を始め、ダニ熱がどううつるかを見つけ、はしかやインフルエンザのウイルスも研究した。病気が治った人の血清が、発疹チフスとはしかをふせぐのに役立つことに、早くから気づいた一人だった。",
    },
    {
      title: "物語も書いた科学者",
      body: "科学の本のほかに、空想の物語も書いた。作家のジャン・ロスタンは、ニコルを「詩人で現実主義者、夢の人で真実の人」とたたえた。",
    },
  ],
  impact: {
    lead: "シラミが発疹チフスをうつすという発見は、この病気をふせぐ方法の土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "シラミがうつすことを示した年",
        value: "1909年",
        note: "サルを使った実験で示した。",
        source: {
          label: "NobelPrize.org「Charles Nicolle – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1928/nicolle/facts/",
        },
      },
      {
        label: "チュニスの研究所長",
        value: "33年間",
        note: "1903年から1936年まで。",
        source: {
          label: "NobelPrize.org「Charles Nicolle – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1928/nicolle/biographical/",
        },
      },
    ],
    moneyNote:
      "発疹チフスの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（生物と病気）", href: "/learn/chu-rika" },
    { label: "ラヴラン（マラリアの原虫）", href: "/learn/nobel/laveran" },
    { label: "ロス（蚊とマラリア）", href: "/learn/nobel/ross" },
    { label: "パウル・ミュラー（DDT とシラミ）", href: "/learn/nobel/pmuller" },
    { label: "タイラー（黄熱のワクチン）", href: "/learn/nobel/theiler" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1928」",
      url: "https://www.nobelprize.org/prizes/medicine/1928/summary/",
    },
    {
      label: "NobelPrize.org「Charles Nicolle – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1928/nicolle/facts/",
    },
    {
      label: "NobelPrize.org「Charles Nicolle – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1928/nicolle/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
