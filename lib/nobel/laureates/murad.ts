import type { NobelLaureate } from "../types";

// フェリド・ムラド（1998年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1998年 生理学・医学賞の press release、フェリド・ムラドの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const MURAD: NobelLaureate = {
  id: "murad",
  group: "world",
  name: "フェリド・ムラド",
  reading: "ふぇりど・むらど",
  nameEn: "Ferid Murad",
  year: 1998,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning nitric oxide as a signalling molecule in the cardiovascular system",
  motivationJa:
    "一酸化窒素が心臓や血管で合図を送る分子としてはたらくことを発見したことに対して（ロバート・ファーチゴット、ルイス・イグナロと3人で受賞）",
  living: false,
  hitokoto:
    "心臓のくすりのニトログリセリンが一酸化窒素を出してはたらくことを見つけた医学者。中学生のころから医師になりたいと考えていた。",
  data: [
    ["生まれ", "1936年9月14日、アメリカのインディアナ州ホワイティング"],
    ["亡くなった日", "2023年9月4日、アメリカのメンロパーク"],
    ["受賞", "1998年 ノーベル生理学・医学賞（ファーチゴット、イグナロと3分の1ずつ）"],
    ["受賞のときの所属", "テキサス大学 ヒューストン校 医学部（アメリカ）"],
    ["学び", "1958年 デポー大学、1965年 ウェスタン・リザーブ大学で医学の学位と博士"],
    ["しごと", "マサチューセッツ総合病院、アメリカ国立衛生研究所、1970年からバージニア大学、1981年からスタンフォード大学、1997年からテキサス大学ヒューストン校"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "血管は、ゆるんだりしまったりして血の流れを調節する。1980年、ファーチゴットは、血管の内側をおおう細胞があるときだけ、血管がゆるむことを見つけた。その細胞から何かが出ていると考えた。",
      fig: "no-question",
    },
    {
      title: "どう考えたか",
      body: "1986年、ファーチゴットとイグナロは、その「何か」が一酸化窒素という気体であることを示した。ムラドは1977年に、心臓のくすりのニトログリセリンが一酸化窒素を出すことを見つけていた。気体が細胞から細胞へ合図を送るという、まったく新しいしくみだった。",
      fig: "no-gas",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、この発見が、心臓や血管の新しいくすり、赤ちゃんの肺の血圧をさげるための一酸化窒素の吸入、ぜんそくの診断などにつながったと書いている。",
      fig: "no-use",
    },
  ],
  stories: [
    {
      title: "中学2年の3つの夢",
      body: "中学2年のとき、なりたい仕事の上位3つは、医師、先生、薬剤師だった。医師になった。",
    },
    {
      title: "ミュージカルの主役",
      body: "高校3年のとき、学校のオペレッタでいくつも主役をつとめた。",
    },
    {
      title: "暗算のとくい",
      body: "10代のころ、たくさんのお客さんの注文をおぼえ、お会計を頭の中で計算した。",
    },
  ],
  impact: {
    lead: "一酸化窒素の発見は、心臓や血管の病気の理解と治療を進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "一酸化窒素の合図",
        value: "1986年",
        note: "血管をゆるめる物質が、一酸化窒素という気体だとわかった。",
        source: {
          label: "NobelPrize.org「Press release（1998年10月12日）」",
          url: "https://www.nobelprize.org/prizes/medicine/1998/press-release/",
        },
      },
      {
        label: "ニトログリセリンのしくみ",
        value: "1977年",
        note: "心臓のくすりのニトログリセリンが一酸化窒素を出すことを見つけた。",
        source: {
          label: "NobelPrize.org「Press release（1998年10月12日）」",
          url: "https://www.nobelprize.org/prizes/medicine/1998/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ロバート・ファーチゴット（同じ年に受賞）", href: "/learn/nobel/furchgott" },
    { label: "ルイス・イグナロ（同じ年に受賞）", href: "/learn/nobel/ignarro" },
    { label: "中学理科（体のつくりとはたらき）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1998年10月12日）」",
      url: "https://www.nobelprize.org/prizes/medicine/1998/press-release/",
    },
    {
      label: "NobelPrize.org「Ferid Murad – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1998/murad/facts/",
    },
    {
      label: "NobelPrize.org「Ferid Murad – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1998/murad/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
