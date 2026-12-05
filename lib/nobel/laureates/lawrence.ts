import type { NobelLaureate } from "../types";

// アーネスト・ローレンス（1939年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1939年の summary）で確かめた（2026-12-05）。
// 戦争・原子爆弾・兵器に関わることは書かない。最初の装置の大きさは読んだページにないので書かない。
// 写真は、ドナルド・クックシーが撮った肖像（ローレンス・バークレー国立研究所、パブリックドメイン）。

export const LAWRENCE: NobelLaureate = {
  id: "lawrence",
  group: "world",
  name: "アーネスト・ローレンス",
  reading: "あーねすと・ろーれんす",
  nameEn: "Ernest Orlando Lawrence",
  year: 1939,
  field: "physics",
  share: 1,
  motivationEn:
    "for the invention and development of the cyclotron and for results obtained with it, especially with regard to artificial radioactive elements",
  motivationJa:
    "サイクロトロンの発明と発展、そしてそれで得られた成果、とくに人工の放射性元素についての成果に対して（単独受賞）",
  living: false,
  hitokoto:
    "電気と磁石の力で、小さなつぶを渦まきのようにぐるぐる回しながら速くする装置「サイクロトロン」を発明した人。",
  photo: {
    src: "/media/nobel/lawrence.jpg",
    width: 400,
    height: 460,
    alt: "めがねをかけ、作業着を着て、器具を手に持つ男性の白黒写真",
    caption: "アーネスト・ローレンス",
    credit: {
      via: "Wikimedia Commons（ローレンス・バークレー国立研究所）",
      author: "Donald Cooksey",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Ernest_O._Lawrence.jpg",
    },
  },
  data: [
    ["生まれ", "1901年8月8日、アメリカのサウスダコタ州カントン"],
    ["亡くなった日", "1958年8月27日、アメリカのカリフォルニア州パロアルト"],
    ["受賞", "1939年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "カリフォルニア大学バークレー校"],
    [
      "学び",
      "サウスダコタ大学（1922年 化学の学位）、ミネソタ大学、シカゴ大学、イェール大学（1925年 博士）",
    ],
    [
      "しごと",
      "1928年 カリフォルニア大学バークレー校の准教授、1930年 教授、1936年から放射線研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子核に小さなつぶ（粒子）をぶつけると、原子核が変わることがある。つぶが速いほど、原子核に入りこみやすい。でも、つぶをとても速くするには、とても高い電圧が必要だった。",
      fig: "lawrence-question",
    },
    {
      title: "どう考えたか",
      body: "ローレンスは1929年、電気の力（電場）と磁石の力（磁場）を使って、陽子を渦まきのような道すじで回しながら少しずつ速くしていく装置を考えた。これがサイクロトロンだ。高い電圧を使わずに、つぶをとても速くできる。",
      fig: "lawrence-spiral",
    },
    {
      title: "どう確かめられたか",
      body: "速くしたつぶを原子にぶつけることで、知られている元素の放射性同位体が何百種類も見つかった。ローレンスは、もっと大きく強力なサイクロトロンを次々に作った。",
      fig: "lawrence-isotopes",
    },
  ],
  stories: [
    {
      title: "バークレーでいちばん若い教授",
      body: "1930年、カリフォルニア大学バークレー校の教授になった。バークレーでいちばん若い教授だった。",
    },
    {
      title: "きょうだいと医学へ",
      body: "きょうだいのジョン・ローレンスは、バークレーの医学物理学の研究所の所長になり、サイクロトロンを医学や生物学に使う研究をいっしょに進めた。",
    },
    {
      title: "ボートとテニス",
      body: "ボート、テニス、アイススケート、音楽が趣味だった。",
    },
  ],
  impact: {
    lead: "サイクロトロンは、原子核や新しい放射性同位体の研究を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "見つかった放射性同位体",
        value: "数百種類",
        note: "サイクロトロンで速くしたつぶを原子にぶつけて見つかった。",
        source: {
          label: "NobelPrize.org「Ernest Lawrence – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1939/lawrence/biographical/",
        },
      },
      {
        label: "書いた論文（1924〜1940年）",
        value: "56本",
        note: "おもに「フィジカル・レビュー」などの学術誌にのせた。",
        source: {
          label: "NobelPrize.org「Ernest Lawrence – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1939/lawrence/biographical/",
        },
      },
    ],
    moneyNote:
      "サイクロトロンの経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（物理・原子と原子核）", href: "/learn/ko-rika" },
    { label: "ラザフォード（原子核の発見）", href: "/learn/nobel/rutherford" },
    {
      label: "ジョリオ＝キュリー（人工の放射性元素）",
      href: "/learn/nobel/joliotcurie",
    },
    { label: "チャドウィック（中性子）", href: "/learn/nobel/chadwick" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1939」",
      url: "https://www.nobelprize.org/prizes/physics/1939/summary/",
    },
    {
      label: "NobelPrize.org「Ernest Lawrence – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1939/lawrence/facts/",
    },
    {
      label: "NobelPrize.org「Ernest Lawrence – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1939/lawrence/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
