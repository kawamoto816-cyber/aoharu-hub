import type { NobelLaureate } from "../types";

// アレクシス・カレル（1912年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1912年の授賞式のスピーチ）で確かめた（2026-12-05）。summary のページは読めなかった。
// 生まれた町は facts「サント＝フォワ＝レ＝リヨン」、biographical「リヨン」なので「フランスのリヨンの近く」と書く。
// 臓器の移植を始めた年は、biographical「1908年」、スピーチ「1902年の論文」でちがうので年は書かない。
// リンドバーグとの機械は「人工心臓」とは書かれていないので、ページの言い方（取り出した臓器を生かしておく機械）で書く。
// 晩年の仕事（第二次世界大戦中の財団など）は書かない。動物実験は、子どもも読むページなので、くわしく書かない。

export const CARREL: NobelLaureate = {
  id: "carrel",
  group: "world",
  name: "アレクシス・カレル",
  reading: "あれくしす・かれる",
  nameEn: "Alexis Carrel",
  year: 1912,
  field: "medicine",
  share: 1,
  motivationEn:
    "in recognition of his work on vascular suture and the transplantation of blood vessels and organs",
  motivationJa:
    "血管をぬい合わせる方法と、血管や臓器の移植の研究をたたえて（単独受賞）",
  living: false,
  hitokoto:
    "切れた血管の端と端を、細い絹糸できれいにぬい合わせる方法を考えた外科医。臓器の移植や、血管を冷やして保存する研究の土台をきずいた。",
  photo: {
    src: "/media/nobel/carrel.jpg",
    width: 400,
    height: 594,
    alt: "めがねをかけ、白い服を着た男性の白黒の肖像",
    caption: "アレクシス・カレル（1912年）",
    credit: {
      via: "Wikimedia Commons",
      author: "Paul Thompson",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Alexis_Carrel_1912.jpg",
    },
  },
  data: [
    ["生まれ", "1873年6月28日、フランスのリヨンの近く"],
    ["亡くなった日", "1944年11月5日、パリ"],
    ["受賞", "1912年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "ロックフェラー医学研究所（アメリカ・ニューヨーク）"],
    ["学び", "リヨン大学。1900年 博士"],
    [
      "しごと",
      "リヨンで外科医。1904年 アメリカへ、1906年 ロックフェラー医学研究所",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "血管は、細くてやわらかい管だ。切れた血管の端と端を、血がもれず、つまらないように、ぬい合わせるのはとてもむずかしかった。",
      fig: "carrel-vessel",
    },
    {
      title: "どう考えたか",
      body: "カレルは1902年、血管の端と端をつなぐ方法を発表した。授賞式のスピーチによると、3本の支えの糸を同じ間かくにおいて、丸い切り口を三角形に広げ、細い絹糸で端と端をぬい合わせた。",
      fig: "carrel-triangle",
    },
    {
      title: "どう確かめられたか",
      body: "この方法で、血管の一部を取りかえたり、臓器を移植したりできることを、動物の実験で確かめた。1910年には、血管を冷やして保存し、長い時間のあとでも移植に使えることを示した。",
      fig: "carrel-cold",
    },
  ],
  stories: [
    {
      title: "母に習い、リヨンで学ぶ",
      body: "小さいころは母に家で教わり、リヨン大学で学んだ。リヨンの病院で医者として働き、大学では解剖学と手術学を教えた。",
    },
    {
      title: "アメリカでの研究",
      body: "1904年にアメリカへわたり、シカゴ大学をへて、1906年からニューヨークのロックフェラー医学研究所で研究した。",
    },
    {
      title: "戦場の傷の治療",
      body: "第一次世界大戦中はフランス陸軍の医師となり、戦争でおった傷の治療法「カレル・デーキン法」を考えるのに協力した。この方法は広く使われた。",
    },
    {
      title: "飛行家リンドバーグとの機械",
      body: "1935年、大西洋を飛んだことで知られる飛行家リンドバーグと協力して、体から取り出した臓器を生かしておく機械をつくった。機械のしくみの問題は、リンドバーグがといた。",
    },
  ],
  impact: {
    lead: "血管をぬい合わせる方法は、のちの移植手術や血管の手術の土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "血管をつなぐ方法",
        value: "1902年",
        note: "血管の端と端をつなぐ方法を発表した。",
        source: {
          label: "NobelPrize.org「Alexis Carrel – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1912/carrel/biographical/",
        },
      },
      {
        label: "血管の保存",
        value: "1910年",
        note: "冷やして保存した血管が、長い時間のあとでも移植に使えることを示した。",
        source: {
          label: "NobelPrize.org「Alexis Carrel – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1912/carrel/biographical/",
        },
      },
    ],
    moneyNote:
      "血管の縫合や移植の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（血液の循環）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・からだのしくみ）", href: "/learn/ko-rika" },
    { label: "コッハー（甲状腺の手術）", href: "/learn/nobel/kocher" },
    {
      label: "バーネット（免疫寛容・移植の研究）",
      href: "/learn/nobel/burnet",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Alexis Carrel – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1912/carrel/facts/",
    },
    {
      label: "NobelPrize.org「Alexis Carrel – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1912/carrel/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1912年 生理学・医学賞）",
      url: "https://www.nobelprize.org/prizes/medicine/1912/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};
