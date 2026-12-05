import type { NobelLaureate } from "../types";

// セルマン・ワクスマン（1952年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1952年の summary）で確かめた（2026-12-05）。
// 亡くなった場所は facts だけなので書かない。ストレプトマイシンをとり出したのは同僚のシャッツ（facts）と書く。
// 写真は1953年、実験室での肖像（New York World-Telegram and the Sun、パブリックドメイン、撮影 Roger Higgins）。

export const WAKSMAN: NobelLaureate = {
  id: "waksman",
  group: "world",
  name: "セルマン・ワクスマン",
  reading: "せるまん・わくすまん",
  nameEn: "Selman Abraham Waksman",
  year: 1952,
  field: "medicine",
  share: 1,
  motivationEn:
    "for his discovery of streptomycin, the first antibiotic effective against tuberculosis",
  motivationJa:
    "結核にきく最初の抗生物質、ストレプトマイシンを発見したことに対して（単独受賞）",
  living: false,
  hitokoto:
    "土の中の小さな生き物（微生物）を研究し、仲間とともに、結核にきく最初の抗生物質「ストレプトマイシン」を見つけた人。",
  photo: {
    src: "/media/nobel/waksman.jpg",
    width: 400,
    height: 493,
    alt: "実験器具の前に座る、めがねの男性の白黒の写真",
    caption: "セルマン・ワクスマン（1953年）",
    credit: {
      via: "Wikimedia Commons",
      author: "Roger Higgins（New York World-Telegram and the Sun）",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source:
        "https://commons.wikimedia.org/wiki/File:Selman_Waksman_NYWTScrop.jpg",
    },
  },
  data: [
    ["生まれ", "1888年7月22日、ロシア帝国のプリルカ（今のウクライナ）"],
    ["亡くなった日", "1973年8月16日"],
    ["受賞", "1952年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "ラトガース大学（アメリカ）"],
    [
      "学び",
      "ラトガース大学（1915年 農学を卒業）、カリフォルニア大学（1918年 生化学の博士）",
    ],
    [
      "しごと",
      "1930年 ラトガース大学の教授、1940年 微生物学の教授、1949年 ラトガース大学の微生物学研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "コッホが結核の原因が細菌だと見つけてから、結核をなおすくすりがさがされてきた。土の中にいるたくさんの微生物の中に、結核菌をおさえるものはいないだろうか。",
      fig: "waksman-question",
    },
    {
      title: "どう考えたか",
      body: "1939年、ワクスマンたちは、土の中の微生物が結核菌にどうはたらくかを、順に調べはじめた。そして、ストレプトマイセスという細菌が、結核菌がふえるのをおさえることを見つけた。",
      fig: "waksman-soil",
    },
    {
      title: "どう確かめられたか",
      body: "1943年、同僚のシャッツが、この細菌からストレプトマイシンをとり出した。ストレプトマイシンは、結核にきくくすりになった。",
      fig: "waksman-medicine",
    },
  ],
  stories: [
    {
      title: "すぐにアメリカへ",
      body: "1910年にオデッサの学校の卒業資格をとると、すぐにアメリカへわたった。1911年に奨学金を得てラトガース大学に入った。",
    },
    {
      title: "たくさんの抗生物質",
      body: "学生や仲間とともに、ストレプトマイシンのほか、アクチノマイシン（1940年）やネオマイシン（1948年）など、いくつもの抗生物質をとり出した。",
    },
    {
      title: "研究から生まれたお金で",
      body: "研究から得たお金の一部で、妻とともに微生物学のための財団をつくった。",
    },
  ],
  impact: {
    lead: "土の微生物から、結核にきく最初の抗生物質が見つかりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ストレプトマイシン",
        value: "1943年",
        note: "同僚のシャッツがとり出し、結核にきくくすりになった。",
        source: {
          label: "NobelPrize.org「Selman A. Waksman – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1952/waksman/facts/",
        },
      },
      {
        label: "書いた論文と本",
        value: "論文400以上・本18冊",
        note: "土の微生物や抗生物質について、たくさん書きのこした。",
        source: {
          label: "NobelPrize.org「Selman A. Waksman – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1952/waksman/biographical/",
        },
      },
    ],
    moneyNote:
      "ストレプトマイシンの経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（微生物のはたらき）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・病原体と免疫）", href: "/learn/ko-rika" },
    { label: "コッホ（結核菌の発見）", href: "/learn/nobel/koch" },
    { label: "フレミング（ペニシリンの発見）", href: "/learn/nobel/fleming" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1952」",
      url: "https://www.nobelprize.org/prizes/medicine/1952/summary/",
    },
    {
      label: "NobelPrize.org「Selman A. Waksman – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1952/waksman/facts/",
    },
    {
      label: "NobelPrize.org「Selman A. Waksman – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1952/waksman/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
