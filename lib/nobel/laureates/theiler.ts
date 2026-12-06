import type { NobelLaureate } from "../types";

// マックス・タイラー（1951年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1951年の summary）で確かめた（2026-12-05）。
// 亡くなった場所は facts だけなので書かない。動物実験は「ウイルスをネズミにうつせた」とだけ短く書く。
// ワクチンを打った人数はページにないので書かない。
// 写真は1951年の肖像（米国立肖像画美術館が CC0 で公開、撮影 Oscar White／Pach Brothers）。

export const THEILER: NobelLaureate = {
  id: "theiler",
  group: "world",
  name: "マックス・タイラー",
  reading: "まっくす・たいらー",
  nameEn: "Max Theiler",
  year: 1951,
  field: "medicine",
  share: 1,
  motivationEn:
    "for his discoveries concerning yellow fever and how to combat it",
  motivationJa:
    "黄熱という病気と、その病気とたたかう方法についての発見に対して（単独受賞）",
  living: false,
  hitokoto:
    "熱帯で多くの命をうばってきた「黄熱」のワクチン「17D」をつくった人。たくさんつくりやすく、人に使われるようになった。",
  photo: {
    src: "/media/nobel/theiler.jpg",
    width: 400,
    height: 495,
    alt: "スーツを着た男性の白黒の肖像写真",
    caption: "マックス・タイラー（1951年）",
    credit: {
      via: "Wikimedia Commons（米国立肖像画美術館）",
      author: "Oscar White（Pach Brothers）",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Max_Theiler_-_National_Portrait_Gallery.jpg",
    },
  },
  data: [
    ["生まれ", "1899年1月30日、南アフリカのプレトリア"],
    ["亡くなった日", "1972年8月11日"],
    ["受賞", "1951年 ノーベル生理学・医学賞（単独受賞）"],
    [
      "受賞のときの所属",
      "ロックフェラー財団の研究所（アメリカ・ニューヨーク）",
    ],
    [
      "学び",
      "ケープタウン大学の医学校（1916〜1918年）、ロンドンのセント・トーマス病院と熱帯医学校（1922年 医師の資格）",
    ],
    [
      "しごと",
      "1922年 ハーバード大学医学部の熱帯医学の研究室、1930年 ロックフェラー財団",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "黄熱は、熱帯でよく見られ、多くの命をうばってきた病気だ。虫などを通して人にうつる。その原因は何で、どうすれば防げるのだろうか。",
      fig: "theiler-question",
    },
    {
      title: "どう考えたか",
      body: "1927年までに、タイラーたちは、黄熱の原因が細菌ではなく、とても小さなウイルスであることを示した。さらに、ウイルスをネズミにうつせることを見つけ、研究をずっと進めやすくした。",
      fig: "theiler-virus",
    },
    {
      title: "どう確かめられたか",
      body: "ウイルスをくり返しうつすうちに、力の弱くなったウイルスが得られた。1937年には、さらに弱い「17D」というウイルスが得られ、これが人のワクチンとして使われるようになった。",
      fig: "theiler-vaccine",
    },
  ],
  stories: [
    {
      title: "動物の病気の学者の父",
      body: "父は、よく知られた獣医学の研究者だった。タイラーはスイスのバーゼルの学校にも1年通った。",
    },
    {
      title: "ロンドンで黄熱に興味",
      body: "黄熱に興味をもったのは、ロンドンで学んでいたころだった。",
    },
    {
      title: "研究の費用を大きく減らした",
      body: "それまで黄熱の研究にはサルが使われていたが、ネズミを使えるようにしたことで、研究にかかる費用を大きく減らせた。",
    },
  ],
  impact: {
    lead: "黄熱のワクチンをつくり、たくさんの人を守る道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ワクチン「17D」",
        value: "1937年",
        note: "さらに弱いウイルス「17D」を得て、人のワクチンとして使われた。",
        source: {
          label: "NobelPrize.org「Max Theiler – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1951/theiler/facts/",
        },
      },
      {
        label: "たくさんつくれる",
        value: "安全で、決まった品質",
        note: "17Dは安全で品質がそろい、たくさんつくりやすいワクチンだった。",
        source: {
          label: "NobelPrize.org「Max Theiler – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1951/theiler/biographical/",
        },
      },
    ],
    moneyNote:
      "黄熱ワクチンの経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（微生物・病原体）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・免疫）", href: "/learn/ko-rika" },
    { label: "ロス（マラリアと蚊）", href: "/learn/nobel/ross" },
    { label: "ニコル（シラミと発疹チフス）", href: "/learn/nobel/nicolle" },
    {
      label: "エンダース（ポリオのウイルスを培養でふやした）",
      href: "/learn/nobel/enders",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1951」",
      url: "https://www.nobelprize.org/prizes/medicine/1951/summary/",
    },
    {
      label: "NobelPrize.org「Max Theiler – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1951/theiler/facts/",
    },
    {
      label: "NobelPrize.org「Max Theiler – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1951/theiler/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
