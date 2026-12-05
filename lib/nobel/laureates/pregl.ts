import type { NobelLaureate } from "../types";

// フリッツ・プレーグル（1923年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1923年の summary）で確かめた（2026-12-05）。
// それまでの分析に必要だった量（グラム単位）や、微量てんびんをつくった人の名前は読んだページにないので書かない。
// 数字は biographical の「1912年までに5〜13mg、のちには3〜5mgでよくなった」による。

export const PREGL: NobelLaureate = {
  id: "pregl",
  group: "world",
  name: "フリッツ・プレーグル",
  reading: "ふりっつ・ぷれーぐる",
  nameEn: "Fritz Pregl",
  year: 1923,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his invention of the method of micro-analysis of organic substances",
  motivationJa:
    "有機物を、ほんの少しの量で分析する方法（微量分析）を発明したことに対して（単独受賞）",
  living: false,
  hitokoto:
    "ほんの数ミリグラムの物質から、その物質が何でできているかを正確に調べる方法「有機微量分析」をつくった人。体の中の少ししかとれない物質を調べるのに役立った。",
  photo: {
    src: "/media/nobel/pregl.jpg",
    width: 280,
    height: 396,
    alt: "口ひげの男性の白黒の肖像写真",
    caption: "フリッツ・プレーグル（1923年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Pregl.jpg",
    },
  },
  data: [
    [
      "生まれ",
      "1869年9月3日、オーストリア＝ハンガリーのライバッハ（いまのスロベニアのリュブリャナ）",
    ],
    ["亡くなった日", "1930年12月13日、オーストリアのグラーツ"],
    ["受賞", "1923年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "グラーツ大学"],
    ["学び", "グラーツ大学で医学を学ぶ（1894年 医学博士）"],
    [
      "しごと",
      "1907年 グラーツの法医化学者、1910〜1913年 インスブルック大学の教授、1913年 グラーツ大学",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "プレーグルは、たんぱく質や胆汁にふくまれる物質（胆汁酸）を研究していた。けれど、調べたい物質がほんの少ししか手に入らず、研究が先に進まなかった。",
      fig: "pregl-little",
    },
    {
      title: "どう考えたか",
      body: "それなら、ほんの少しの量で分析できる方法をつくればよい。プレーグルは、インスブルック大学で、とても感度のよいてんびん（微量てんびん）など、新しい器具をつぎつぎに考えた。",
      fig: "pregl-balance",
    },
    {
      title: "どう確かめられたか",
      body: "1912年までに、5〜13mgの物質で、炭素・水素・窒素・硫黄などの量をはかれるようにした。のちには3〜5mgで十分になった。",
      fig: "pregl-mg",
    },
  ],
  stories: [
    {
      title: "医者から化学者へ",
      body: "はじめは医学を学び、生理学の研究をしていた。化学も学び、ドイツでオストワルトやエミール・フィッシャーのもとでも短く学んだ。",
    },
    {
      title: "「思いがけない名誉」",
      body: "biographical によると、ノーベル賞は本人にとって「いちばん大きく、いちばん思いがけない名誉」だった。受賞のあと、多くの化学者がグラーツに方法を学びにきた。",
    },
    {
      title: "プレーグル賞",
      body: "結婚はしなかった。お金をウィーンの学士院にのこし、「フリッツ・プレーグル賞」がつくられた。",
    },
  ],
  impact: {
    lead: "微量分析は、少ししかとれない物質を調べる研究を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "分析に必要な量",
        value: "3〜5mg",
        note: "炭素・水素・窒素などの量をはかるのに必要な物質の量。",
        source: {
          label: "NobelPrize.org「Fritz Pregl – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1923/pregl/biographical/",
        },
      },
      {
        label: "本『定量的有機微量分析』",
        value: "1917年",
        note: "のちに第7版（1958年）まで出版された。",
        source: {
          label: "NobelPrize.org「Fritz Pregl – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1923/pregl/biographical/",
        },
      },
    ],
    moneyNote:
      "微量分析の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（物質の性質）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
    {
      label: "エミール・フィッシャー（糖とたんぱく質の化学）",
      href: "/learn/nobel/efischer",
    },
    { label: "ダム（教え子）", href: "/learn/nobel/dam" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1923」",
      url: "https://www.nobelprize.org/prizes/chemistry/1923/summary/",
    },
    {
      label: "NobelPrize.org「Fritz Pregl – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1923/pregl/facts/",
    },
    {
      label: "NobelPrize.org「Fritz Pregl – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1923/pregl/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
