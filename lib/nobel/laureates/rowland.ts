import type { NobelLaureate } from "../types";

// シャーウッド・ローランド（1995年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1995年 化学賞の press release、シャーウッド・ローランドの facts、biographical）で確かめた（2026-12-13）。戦争、核実験、家族のことは書かない。

export const ROWLAND: NobelLaureate = {
  id: "rowland",
  group: "world",
  name: "シャーウッド・ローランド",
  reading: "しゃーうっど・ろーらんど",
  nameEn: "F. Sherwood Rowland",
  year: 1995,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for their work in atmospheric chemistry, particularly concerning the formation and decomposition of ozone",
  motivationJa:
    "大気の化学、とくにオゾンができたりこわれたりするしくみの研究に対して（パウル・クルッツェン、マリオ・モリーナと3人で受賞）",
  living: false,
  hitokoto:
    "フロンがオゾン層をこわすことをモリーナといっしょに示した化学者。子どものころは町の気象観測所の記録係をした。",
  data: [
    ["生まれ", "1927年6月28日、アメリカのオハイオ州デラウェア"],
    ["亡くなった日", "2012年3月10日、アメリカのカリフォルニア州コロナ・デル・マー"],
    ["受賞", "1995年 ノーベル化学賞（クルッツェン、モリーナと3分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア大学アーバイン校（アメリカ）"],
    ["学び", "1943年 15歳で高校を卒業、オハイオ・ウェスリアン大学、1952年 シカゴ大学で化学の博士"],
    ["しごと", "1952年 プリンストン大学、1956年 カンザス大学、1964年からカリフォルニア大学アーバイン校（化学科の初代の長）"],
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
      title: "学年をとびこす",
      body: "5歳で小学校に入り、4年生をとびこして、12歳で高校に入った。",
    },
    {
      title: "町の気象観測所",
      body: "10代のはじめ、理科の先生が休みのあいだ、町の気象観測所で気温や雨の量を記録した。これが、きちんとデータをとる初めての体験だった。",
    },
    {
      title: "列車での出会い",
      body: "1970年、会議の帰りの列車で出会った人のすすめもあって、大気の研究にとりくむようになった。",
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
          label: "NobelPrize.org「F. Sherwood Rowland – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1995/rowland/facts/",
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
    { label: "マリオ・モリーナ（同じ年に受賞・共同研究）", href: "/learn/nobel/molina" },
    { label: "パウル・クルッツェン（同じ年に受賞）", href: "/learn/nobel/crutzen" },
    { label: "中学理科（天気と大気）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1995年10月11日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1995/press-release/",
    },
    {
      label: "NobelPrize.org「F. Sherwood Rowland – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1995/rowland/facts/",
    },
    {
      label: "NobelPrize.org「F. Sherwood Rowland – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1995/rowland/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
