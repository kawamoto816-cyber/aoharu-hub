import type { NobelLaureate } from "../types";

// カルロ・ルビア（1984年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1984年 物理学賞の press release、ルビアの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const RUBBIA: NobelLaureate = {
  id: "rubbia",
  group: "world",
  name: "カルロ・ルビア",
  reading: "かるろ・るびあ",
  nameEn: "Carlo Rubbia",
  year: 1984,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for their decisive contributions to the large project, which led to the discovery of the field particles W and Z, communicators of weak interaction",
  motivationJa:
    "弱い力をつたえる粒子 W と Z の発見につながった大きな計画に、決定的な貢献をしたことに対して（シモン・ファンデルメールと2分の1ずつ）",
  living: true,
  hitokoto:
    "陽子と反陽子を正面からぶつける実験を考えて率い、弱い力をつたえる粒子 W と Z を見つけた物理学者。",
  data: [
    ["生まれ", "1934年3月31日、イタリアのゴリツィア"],
    ["受賞", "1984年 ノーベル物理学賞（ファンデルメールと2分の1ずつ）"],
    ["受賞のときの所属", "CERN（欧州原子核研究機構、スイスのジュネーブ）"],
    ["学び", "イタリアのピサ高等師範学校（宇宙線の実験で卒業論文）"],
    ["しごと", "1958年からアメリカのコロンビア大学、1960年ごろから CERN、1970年 ハーバード大学の教授、1989年から CERN の所長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "自然には4つの基本的な力がある。その1つ「弱い力」は、原子核がこわれて電子を出す現象（ベータ崩壊）や、太陽の中の反応にかかわる。理論では、弱い力をつたえる重い粒子 W と Z があるはずだと考えられていたが、見つかっていなかった。",
      fig: "wz-forces",
    },
    {
      title: "どう考えたか",
      body: "1976年、ルビアは、陽子とその反対の粒子（反陽子）を、とても速くして正面からぶつける実験を考えた。この計画は CERN で進められ、1981年に最初の衝突がおこなわれた。",
      fig: "wz-collide",
    },
    {
      title: "どう確かめられたか",
      body: "1983年、W と Z が見つかった。10億回ほどぶつけて、やっと10個ほどができるほどの、むずかしい実験だった。ノーベル財団の発表は、この発見で新しい研究の分野がひらけると書いている。",
      fig: "wz-found",
    },
  ],
  stories: [
    {
      title: "機械や電気が大すき",
      body: "子どものころ、電気や機械にとても興味があり、手に入る本はほとんど読んだ。理論より、ものをつくることに心をひかれた。",
    },
    {
      title: "一度は入れなかった大学",
      body: "ピサ高等師範学校の物理学の試験に一度は落ちて、ミラノで工学を学び始めた。数か月後、あきができて入学でき、物理学の道に進んだ。",
    },
    {
      title: "CP のやぶれにとびつく",
      body: "1964年、フィッチとクローニンが対称性のやぶれを発表すると、それまでの研究をやめて、その研究に何年もとりくんだ。",
    },
  ],
  impact: {
    lead: "W と Z の発見は、弱い力と電磁気の力を1つにまとめる理論を実験で確かめました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "W と Z の発見",
        value: "1983年",
        note: "陽子と反陽子をぶつける実験で、弱い力をつたえる粒子を見つけた。",
        source: {
          label: "NobelPrize.org「Carlo Rubbia – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1984/rubbia/facts/",
        },
      },
      {
        label: "CERN の所長",
        value: "1989年から",
        note: "CERN の所長を5年のあいだつとめた。",
        source: {
          label: "NobelPrize.org「Carlo Rubbia – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1984/rubbia/biographical/",
        },
      },
    ],
    moneyNote:
      "素粒子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "シモン・ファンデルメール（同じ年に受賞）", href: "/learn/nobel/meer" },
    { label: "グラショー、サラム、ワインバーグ（W と Z を予言した理論）", href: "/learn/nobel/glashow" },
    { label: "クローニン、フィッチ（対称性のやぶれ）", href: "/learn/nobel/cronin" },
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1984年10月17日）」",
      url: "https://www.nobelprize.org/prizes/physics/1984/press-release/",
    },
    {
      label: "NobelPrize.org「Carlo Rubbia – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1984/rubbia/facts/",
    },
    {
      label: "NobelPrize.org「Carlo Rubbia – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1984/rubbia/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
