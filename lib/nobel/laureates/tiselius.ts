import type { NobelLaureate } from "../types";

// アルネ・ティセリウス（1948年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1948年の summary）で確かめた（2026-12-05）。
// 父の亡くなった事情と、亡くなった場所（facts だけ）は書かない。
// 写真は1958年、リンダウの会議でのティセリウス（ヴィリー・プラーガー撮影、CC BY 4.0）から本人の部分を切りぬいたもの。

export const TISELIUS: NobelLaureate = {
  id: "tiselius",
  group: "world",
  name: "アルネ・ティセリウス",
  reading: "あるね・てぃせりうす",
  nameEn: "Arne Wilhelm Kaurin Tiselius",
  year: 1948,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his research on electrophoresis and adsorption analysis, especially for his discoveries concerning the complex nature of the serum proteins",
  motivationJa:
    "電気泳動と吸着分析の研究、とくに血清のタンパク質がいくつもの種類からできていることの発見に対して（単独受賞）",
  living: false,
  hitokoto:
    "電気の力で物質を動かし、動く速さのちがいで分ける「電気泳動」という方法をつくった人。血液の液体部分（血清）のタンパク質が、いくつもの種類からできていることを示した。",
  photo: {
    src: "/media/nobel/tiselius.jpg",
    width: 360,
    height: 520,
    alt: "めがねをかけた男性の白黒の写真",
    caption: "アルネ・ティセリウス（1958年）",
    credit: {
      via: "Wikimedia Commons（バーデン＝ヴュルテンベルク州立文書館）",
      author: "Willy Pragher",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Chemiker%3B_Maik%C3%A4ferrede-_Arne_Tiselius_-_LABW_-_Staatsarchiv_Freiburg_W_134_Nr._052456a.jpeg",
    },
  },
  data: [
    ["生まれ", "1902年8月10日、スウェーデンのストックホルム"],
    ["亡くなった日", "1971年10月29日"],
    ["受賞", "1948年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "ウプサラ大学（スウェーデン）"],
    ["学び", "ウプサラ大学（化学、1930年 博士）"],
    [
      "しごと",
      "1925年 スヴェドベリの研究室の助手、1938年 研究教授、のちにノーベル財団の副理事長・理事長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "電気をおびた小さな粒（分子）がまざった液に電気をかけると、粒は電気の向きにそって動きだす。では、この動きを使って、まざった物質を分けることはできないだろうか。",
      fig: "tiselius-question",
    },
    {
      title: "どう考えたか",
      body: "粒は、おびている電気の強さによって、動く速さがちがう。ティセリウスは1930年代に、この速さのちがいを使って物質を分ける「電気泳動」という方法をつくった。1937年には、その方法をさらによくした。",
      fig: "tiselius-move",
    },
    {
      title: "どう確かめられたか",
      body: "よくした方法を血液の液体部分（血清）のタンパク質に使い、血清のタンパク質がいくつもの種類からできていることを示した。電気泳動は、化学の分析の大切な道具になった。",
      fig: "tiselius-serum",
    },
  ],
  stories: [
    {
      title: "スヴェドベリの研究室で",
      body: "ウプサラ大学で化学を学び、1925年からスヴェドベリの研究室の助手になった。その後も一生、ウプサラとのつながりをたもった。",
    },
    {
      title: "ノーベル財団の理事長",
      body: "1947年にノーベル財団の副理事長、1960年に理事長になった。",
    },
    {
      title: "薬やバイオの産業に",
      body: "ティセリウスの研究室は、スウェーデンの製薬やバイオテクノロジーの産業にとって、とても大切なものになった。",
    },
  ],
  impact: {
    lead: "電気泳動は、物質を分けて調べる大切な道具になり、薬やバイオの産業にもつながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "よくした電気泳動の方法",
        value: "1937年",
        note: "血清のタンパク質の研究に使われた。",
        source: {
          label: "NobelPrize.org「Arne Tiselius – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1948/tiselius/biographical/",
        },
      },
      {
        label: "研究室のはたした役わり",
        value: "製薬・バイオ産業",
        note: "スウェーデンの製薬やバイオテクノロジーの産業にとって大切になった。",
        source: {
          label: "NobelPrize.org「Arne Tiselius – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1948/tiselius/facts/",
        },
      },
    ],
    moneyNote:
      "電気泳動の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（電流）", href: "/learn/chu-rika" },
    {
      label: "スヴェドベリ（ウプサラの研究室）",
      href: "/learn/nobel/svedberg",
    },
    { label: "高校理科（化学・物質の分離）", href: "/learn/ko-rika" },
    {
      label: "マーティン（進む速さのちがいで物質を分ける）",
      href: "/learn/nobel/amartin",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1948」",
      url: "https://www.nobelprize.org/prizes/chemistry/1948/summary/",
    },
    {
      label: "NobelPrize.org「Arne Tiselius – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1948/tiselius/facts/",
    },
    {
      label: "NobelPrize.org「Arne Tiselius – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1948/tiselius/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
