import type { NobelLaureate } from "../types";

// ヘンリー・デール（1936年 生理学・医学賞、レーヴィと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1936年の summary）で確かめた（2026-12-05）。
// 動物を使った実験のくわしいことは書かない。戦争中の仕事は書かない。亡くなった場所は facts だけなので書かない。
// 写真は、ノーベル財団の肖像の撮影者（Howard Coster）の著作権が切れているか確かめられないので、
// ウェルカム・コレクションの CC BY 4.0 の写真（1936年の授賞式）を使う。

export const DALE: NobelLaureate = {
  id: "dale",
  group: "world",
  name: "ヘンリー・デール",
  reading: "へんりー・でーる",
  nameEn: "Henry Hallett Dale",
  year: 1936,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries relating to chemical transmission of nerve impulses",
  motivationJa:
    "神経の信号が化学物質で伝えられることについての発見に対して（レーヴィと半分ずつ）",
  living: false,
  hitokoto:
    "神経の信号は、電気だけでなく「化学物質」でも伝えられることを明らかにした人のひとり。アセチルコリンという物質のはたらきを調べた。",
  photo: {
    src: "/media/nobel/dale.jpg",
    width: 395,
    height: 465,
    alt: "あく手をする2人の男性の白黒写真",
    caption:
      "スウェーデン国王からノーベル賞を受けるヘンリー・デール（右、1936年）",
    credit: {
      via: "Wikimedia Commons（ウェルカム・コレクション）",
      author: "作者不明",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Henry_Hallett_Dale_1936.jpg",
    },
  },
  data: [
    ["生まれ", "1875年6月9日、イギリスのロンドン"],
    ["亡くなった日", "1968年7月23日"],
    ["受賞", "1936年 ノーベル生理学・医学賞（レーヴィと半分ずつ）"],
    ["受賞のときの所属", "国立医学研究所（ロンドン）"],
    [
      "学び",
      "ケンブリッジ大学トリニティ・カレッジ（1894年 入学）、1909年 医学博士",
    ],
    [
      "しごと",
      "1906年 ウェルカム生理学研究所の所長、1928年 国立医学研究所の所長、1940〜1945年 王立協会の会長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "20世紀のはじめ、神経の信号は電気の信号で伝わることがわかっていた。でも、信号が化学物質によっても伝えられているのかは、はっきりしなかった。",
      fig: "dale-question",
    },
    {
      title: "どう考えたか",
      body: "デールは1914年、アセチルコリンという物質が、神経の一部（副交感神経）ではたらいて刺激を生み出すことを見つけた。副交感神経は、心臓のはたらきなどをおさえる役目をもつ。",
      fig: "dale-ach",
    },
    {
      title: "どう確かめられたか",
      body: "そのあと、友人のレーヴィが、アセチルコリンが神経と体の器官のあいだで「伝令」としてはたらくことを示した。デールたちは、神経の中でのアセチルコリンの役目を、さらにくわしく明らかにした。",
      fig: "dale-messenger",
    },
  ],
  stories: [
    {
      title: "一生の友だち・レーヴィ",
      body: "若いころ、ロンドンのスターリングの研究室で、オットー・レーヴィと出会い、一生の友だちになった。2人は1936年、いっしょにノーベル賞を受けた。",
    },
    {
      title: "エールリッヒのもとでも",
      body: "1903年には、ドイツのフランクフルトで、エールリッヒのもとで4か月研究した。",
    },
    {
      title: "研究をささえる仕事",
      body: "王立協会の会長などをつとめ、のちにはウェルカム財団で、医学の研究や奨学金をささえる仕事をした。",
    },
  ],
  impact: {
    lead: "神経が化学物質で信号を伝えるという発見は、神経のはたらきの理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "アセチルコリンのはたらき",
        value: "1914年",
        note: "副交感神経ではたらいて刺激を生み出すことを見つけた。",
        source: {
          label: "NobelPrize.org「Sir Henry Dale – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1936/dale/facts/",
        },
      },
      {
        label: "名誉博士",
        value: "20以上",
        note: "世界の大学から名誉博士の学位を受けた。",
        source: {
          label: "NobelPrize.org「Sir Henry Dale – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1936/dale/biographical/",
        },
      },
    ],
    moneyNote:
      "神経の化学伝達の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（刺激と反応）", href: "/learn/chu-rika" },
    { label: "シェリントン（反射のしくみ）", href: "/learn/nobel/sherrington" },
    { label: "エイドリアン（神経の信号）", href: "/learn/nobel/adrian" },
    { label: "エールリッヒ（先生のひとり）", href: "/learn/nobel/ehrlich" },
    { label: "トッド（むすめの夫・ヌクレオチド）", href: "/learn/nobel/todd" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1936」",
      url: "https://www.nobelprize.org/prizes/medicine/1936/summary/",
    },
    {
      label: "NobelPrize.org「Sir Henry Dale – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1936/dale/facts/",
    },
    {
      label: "NobelPrize.org「Sir Henry Dale – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1936/dale/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
