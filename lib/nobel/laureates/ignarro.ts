import type { NobelLaureate } from "../types";

// ルイス・イグナロ（1998年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1998年 生理学・医学賞の press release、ルイス・イグナロの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const IGNARRO: NobelLaureate = {
  id: "ignarro",
  group: "world",
  name: "ルイス・イグナロ",
  reading: "るいす・いぐなろ",
  nameEn: "Louis J. Ignarro",
  year: 1998,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning nitric oxide as a signalling molecule in the cardiovascular system",
  motivationJa:
    "一酸化窒素が心臓や血管で合図を送る分子としてはたらくことを発見したことに対して（ロバート・ファーチゴット、フェリド・ムラドと3人で受賞）",
  living: true,
  hitokoto:
    "血管をゆるめる物質が一酸化窒素であることを示した薬理学者。8歳で化学の実験セットをもらい、たくさんの実験をした。",
  data: [
    ["生まれ", "1941年5月31日、アメリカのニューヨーク州ブルックリン"],
    ["受賞", "1998年 ノーベル生理学・医学賞（ファーチゴット、ムラドと3分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア大学ロサンゼルス校 医学部（アメリカ）"],
    ["学び", "1962年 コロンビア大学（化学と薬学）、ミネソタ大学で博士"],
    ["しごと", "アメリカ国立衛生研究所、1968年から製薬会社、1973年からチューレーン大学、1985年からカリフォルニア大学ロサンゼルス校"],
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
      title: "砂のお城",
      body: "子どものころ、海辺でぬれた砂を使ってお城をつくった。",
    },
    {
      title: "8歳の実験セット",
      body: "8歳で化学の実験セットをもらい、何十もの実験をした。",
    },
    {
      title: "分解して組み立てる",
      body: "ものを分解して、また組み立てるのが大すきだった。",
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
        label: "UCLA",
        value: "1985年から",
        note: "カリフォルニア大学ロサンゼルス校で研究をつづけた。",
        source: {
          label: "NobelPrize.org「Louis J. Ignarro – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1998/ignarro/biographical/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ロバート・ファーチゴット（同じ年に受賞）", href: "/learn/nobel/furchgott" },
    { label: "フェリド・ムラド（同じ年に受賞）", href: "/learn/nobel/murad" },
    { label: "中学理科（体のつくりとはたらき）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1998年10月12日）」",
      url: "https://www.nobelprize.org/prizes/medicine/1998/press-release/",
    },
    {
      label: "NobelPrize.org「Louis J. Ignarro – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1998/ignarro/facts/",
    },
    {
      label: "NobelPrize.org「Louis J. Ignarro – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1998/ignarro/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
