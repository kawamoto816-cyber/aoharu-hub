import type { NobelLaureate } from "../types";

// ロバート・ファーチゴット（1998年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1998年 生理学・医学賞の press release、ロバート・ファーチゴットの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const FURCHGOTT: NobelLaureate = {
  id: "furchgott",
  group: "world",
  name: "ロバート・ファーチゴット",
  reading: "ろばーと・ふぁーちごっと",
  nameEn: "Robert F. Furchgott",
  year: 1998,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning nitric oxide as a signalling molecule in the cardiovascular system",
  motivationJa:
    "一酸化窒素が心臓や血管で合図を送る分子としてはたらくことを発見したことに対して（ルイス・イグナロ、フェリド・ムラドと3人で受賞）",
  living: false,
  hitokoto:
    "血管の内側の細胞が、血管をゆるめる合図を出していることを見つけた薬理学者。子どものころは貝がらあつめと野鳥観察が大すきだった。",
  data: [
    ["生まれ", "1916年6月4日、アメリカのサウスカロライナ州チャールストン"],
    ["亡くなった日", "2009年5月19日、アメリカのワシントン州シアトル"],
    ["受賞", "1998年 ノーベル生理学・医学賞（イグナロ、ムラドと3分の1ずつ）"],
    ["受賞のときの所属", "ニューヨーク州立大学 健康科学センター（ブルックリン）"],
    ["学び", "ノースカロライナ大学チャペルヒル校（化学）、1940年 ノースウェスタン大学で博士"],
    ["しごと", "コーネル大学、1949年からワシントン大学（セントルイス）、1956年からニューヨーク州立大学ブルックリン校"],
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
      title: "貝がらと野鳥",
      body: "チャールストンで育ち、貝がらあつめと野鳥観察にむちゅうになった。",
    },
    {
      title: "ガラスの上の赤血球",
      body: "スライドガラスの上で赤血球の形がかわることに気づき、ガラスにくっつく物質が原因だとつきとめた。",
    },
    {
      title: "窓からの日の光",
      body: "窓から入った日の光が当たると、実験中の血管がゆるむことに、たまたま気づいた。",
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
        label: "内側の細胞のはたらき",
        value: "1980年",
        note: "血管の内側をおおう細胞があるときだけ血管がゆるむことを見つけた。",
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
    { label: "ルイス・イグナロ（同じ年に受賞）", href: "/learn/nobel/ignarro" },
    { label: "フェリド・ムラド（同じ年に受賞）", href: "/learn/nobel/murad" },
    { label: "中学理科（体のつくりとはたらき）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1998年10月12日）」",
      url: "https://www.nobelprize.org/prizes/medicine/1998/press-release/",
    },
    {
      label: "NobelPrize.org「Robert F. Furchgott – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1998/furchgott/facts/",
    },
    {
      label: "NobelPrize.org「Robert F. Furchgott – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1998/furchgott/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
