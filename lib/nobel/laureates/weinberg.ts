import type { NobelLaureate } from "../types";

// スティーヴン・ワインバーグ（1979年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1979年 物理学賞のワインバーグの facts、biographical）で確かめた（2026-12-11）。研究の説明は facts のことばだけ。家族のことは書かない。
// 高校がグラショーと同じことは、グラショーの biographical による。

export const WEINBERG: NobelLaureate = {
  id: "weinberg",
  group: "world",
  name: "スティーヴン・ワインバーグ",
  reading: "すてぃーう゛ん・わいんばーぐ",
  nameEn: "Steven Weinberg",
  year: 1979,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for their contributions to the theory of the unified weak and electromagnetic interaction between elementary particles, including, inter alia, the prediction of the weak neutral current",
  motivationJa:
    "素粒子のあいだの「弱い力」と「電磁気の力」を1つにまとめる理論への貢献、とくに「弱い中性カレント」を予言したことに対して（シェルドン・グラショー、アブドゥス・サラムと3人で受賞）",
  living: false,
  hitokoto:
    "電磁気の力と弱い力を1つにまとめる理論をつくった1人。宇宙の研究にも取り組み、本も書いた。",
  data: [
    ["生まれ", "1933年5月3日、アメリカのニューヨーク"],
    ["亡くなった日", "2021年7月23日、アメリカのテキサス州オースティン"],
    ["受賞", "1979年 ノーベル物理学賞（グラショー、サラムと3分の1ずつ）"],
    ["受賞のときの所属", "ハーバード大学（アメリカ）"],
    [
      "学び",
      "1954年 コーネル大学 卒業、コペンハーゲンの理論物理学研究所で1年、1957年 プリンストン大学で博士",
    ],
    [
      "しごと",
      "1959〜66年 カリフォルニア大学バークレー校、1969年 マサチューセッツ工科大学の教授、1973年 ハーバード大学の教授、1982年からテキサス大学オースティン校",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "自然界には4つの基本的な力がある。そのうちの「電磁気の力」と、原子核の中ではたらく「弱い力」は、まったく別のものに見えていた。",
      fig: "ew-forces",
    },
    {
      title: "どう考えたか",
      body: "1968年ごろまでに、グラショー、サラム、ワインバーグの3人の研究によって、電磁気の力と弱い力は、1つの「電弱相互作用」としてまとめられた。",
      fig: "ew-unify",
    },
    {
      title: "どう確かめられたか",
      body: "この理論は、弱い力によっておこる「弱い中性カレント」という現象を予言した。そして、のちの実験でたしかめられた。",
      fig: "ew-neutral",
    },
  ],
  stories: [
    {
      title: "父がそだてた科学の心",
      body: "科学への興味は、父にはげまされて育った。15、6歳のころには、理論物理学に進もうと決めていた。",
    },
    {
      title: "宇宙にも夢中",
      body: "1961年ごろから宇宙の研究にも心をひかれ、重力と宇宙についての本を書いた。",
    },
    {
      title: "高校の友だち",
      body: "グラショーによると、2人はブロンクス科学高校の友だちで、いっしょに物理を学んだ。",
    },
  ],
  impact: {
    lead: "電弱統一理論は、自然界の力を1つにまとめて理解する道を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "電弱統一理論",
        value: "1968年",
        note: "電磁気の力と弱い力を1つにまとめる理論に貢献した。",
        source: {
          label: "NobelPrize.org「Steven Weinberg – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1979/weinberg/facts/",
        },
      },
      {
        label: "ハーバード大学の教授",
        value: "1973年から",
        note: "ハーバード大学で物理学の教授をつとめた。",
        source: {
          label: "NobelPrize.org「Steven Weinberg – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1979/weinberg/biographical/",
        },
      },
    ],
    moneyNote:
      "素粒子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "トホーフト、フェルトマン（電弱理論を計算できる形に）", href: "/learn/nobel/thooft" },
    {
      label: "シェルドン・グラショー（同じ年に受賞・高校の友だち）",
      href: "/learn/nobel/glashow",
    },
    { label: "アブドゥス・サラム（同じ年に受賞）", href: "/learn/nobel/salam" },
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1979」",
      url: "https://www.nobelprize.org/prizes/physics/1979/summary/",
    },
    {
      label: "NobelPrize.org「Steven Weinberg – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1979/weinberg/facts/",
    },
    {
      label: "NobelPrize.org「Steven Weinberg – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1979/weinberg/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
