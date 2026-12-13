import type { NobelLaureate } from "../types";

// マリオ・モリーナ（1995年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1995年 化学賞の press release、マリオ・モリーナの facts、biographical）で確かめた（2026-12-13）。戦争、核実験、家族のことは書かない。
// facts に亡くなった日の記載がないので、biographical の日を書いた。亡くなった場所の記載はない。

export const MOLINA: NobelLaureate = {
  id: "molina",
  group: "world",
  name: "マリオ・モリーナ",
  reading: "まりお・もりーな",
  nameEn: "Mario J. Molina",
  year: 1995,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for their work in atmospheric chemistry, particularly concerning the formation and decomposition of ozone",
  motivationJa:
    "大気の化学、とくにオゾンができたりこわれたりするしくみの研究に対して（パウル・クルッツェン、シャーウッド・ローランドと3人で受賞）",
  living: false,
  hitokoto:
    "スプレーなどに使われたフロンがオゾン層をこわすことを、ローランドといっしょに示したメキシコ生まれの化学者。バイオリンもひいた。",
  data: [
    ["生まれ", "1943年3月19日、メキシコのメキシコシティ"],
    ["亡くなった日", "2020年10月7日"],
    ["受賞", "1995年 ノーベル化学賞（クルッツェン、ローランドと3分の1ずつ）"],
    ["受賞のときの所属", "マサチューセッツ工科大学（アメリカ）"],
    ["学び", "1960年からメキシコ国立自治大学（化学工学）、ドイツのフライブルク、1972年 カリフォルニア大学バークレー校で博士"],
    ["しごと", "1973年からカリフォルニア大学アーバイン校（ローランドのもと）、1982年 ジェット推進研究所、1989年からマサチューセッツ工科大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "空の高いところにあるオゾン層は、太陽からの有害な紫外線をほとんど吸いとってくれる。地上の気圧におしちぢめると、厚さはたった3ミリほどしかない。何がオゾンをつくり、こわすのだろうか。",
      fig: "oz-layer",
    },
    {
      title: "どう考えたか",
      body: "1974年、モリーナとローランドは、スプレーや冷蔵庫に使われていたガス（フロン）が空の高いところまでのぼり、紫外線でこわれて塩素を出し、その塩素がオゾンをこわすことを示した。",
      fig: "oz-cfc",
    },
    {
      title: "どう確かめられたか",
      body: "1985年、南極の上空でオゾンが大きくへった「オゾンホール」が見つかった。おもに、工業で使われたガスからの塩素や臭素のはたらきだった。1987年にモントリオール議定書が結ばれ、オゾンをこわすガスが規制された。ノーベル財団の発表は、オゾン層がもとにもどるには少なくとも100年かかると書いている。",
      fig: "oz-hole",
    },
  ],
  stories: [
    {
      title: "おもちゃの顕微鏡",
      body: "子どものころ、おもちゃの顕微鏡でゾウリムシやアメーバを見るのに夢中になり、化学の実験セットで何時間もすごした。",
    },
    {
      title: "バイオリン",
      body: "バイオリンをひき、音楽の道に進むことも本気で考えた。",
    },
    {
      title: "いちばん知らないテーマ",
      body: "1973年、ローランドが出した研究テーマの中から、自分がいちばん知らないもの、フロンが空でどうなるかを選んだ。",
    },
  ],
  impact: {
    lead: "オゾン層の研究は、オゾンをこわすガスを世界で規制することにつながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "フロンとオゾン",
        value: "1974年",
        note: "フロンが空の高いところでオゾンをこわすことを示した。",
        source: {
          label: "NobelPrize.org「Mario J. Molina – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1995/molina/facts/",
        },
      },
      {
        label: "モントリオール議定書",
        value: "1987年",
        note: "オゾンをこわすガスを規制する国際的なとりきめが結ばれた。",
        source: {
          label: "NobelPrize.org「Press release（1995年10月11日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1995/press-release/",
        },
      },
    ],
    moneyNote:
      "大気の研究の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "シャーウッド・ローランド（同じ年に受賞・共同研究）", href: "/learn/nobel/rowland" },
    { label: "パウル・クルッツェン（同じ年に受賞）", href: "/learn/nobel/crutzen" },
    { label: "中学理科（天気と大気）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1995年10月11日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1995/press-release/",
    },
    {
      label: "NobelPrize.org「Mario J. Molina – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1995/molina/facts/",
    },
    {
      label: "NobelPrize.org「Mario J. Molina – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1995/molina/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
