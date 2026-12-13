import type { NobelLaureate } from "../types";

// トーマス・スードフ（2013年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（トーマス・スードフの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const SUDHOF: NobelLaureate = {
  id: "sudhof",
  group: "world",
  name: "トーマス・スードフ",
  reading: "とーます・すーどふ",
  nameEn: "Thomas C. Südhof",
  year: 2013,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries of machinery regulating vesicle traffic, a major transport system in our cells",
  motivationJa:
    "細胞の中の大切な運送システムである、小胞の運送を調節するしくみの発見に対して（ジェームズ・ロスマン、ランディ・シェクマンと3人で受賞）",
  living: true,
  hitokoto:
    "神経の細胞で、小胞が合図をすぐ出せるように待機するしくみを明らかにしたドイツ生まれの科学者。ファゴットを習った。",
  data: [
    ["生まれ", "1955年12月22日、ドイツのゲッティンゲン"],
    ["受賞", "2013年 ノーベル生理学・医学賞（ロスマン、シェクマンと3分の1ずつ）"],
    ["受賞のときの所属", "スタンフォード大学、ハワード・ヒューズ医学研究所（アメリカ）"],
    ["学び", "アーヘン、ハーバード、ゲッティンゲンで学ぶ、1982年 マックス・プランク生物物理化学研究所で博士"],
    ["しごと", "1983年からテキサス大学サウスウェスタン医療センター、ドイツのマックス・プランク研究所、2008年からスタンフォード大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "細胞の中では、ホルモンや神経の合図を伝える物質などが、小さなふくろ（小胞）に入れられて運ばれる。小胞がどうやって正しい場所に正しいときにとどくのかは、なぞだった。",
      fig: "ves-question",
    },
    {
      title: "どう考えたか",
      body: "1970年代、シェクマンは、運ぶしくみがこわれた酵母を調べ、小胞の運送にかかわる遺伝子を見つけた。1980〜90年代、ロスマンは、小胞が目的の膜とぴったり合わさるしくみを明らかにした。1990年代、スードフは、神経の細胞で小胞が合図をすぐ出せるように待機するしくみを示した。",
      fig: "ves-machine",
    },
    {
      title: "どう確かめられたか",
      body: "こうして、細胞の中の大切な運送のしくみが明らかになった。ノーベル財団は、この発見が、細胞の中の運送システムを理解するための大きな発見だと紹介している。",
      fig: "ves-nerve",
    },
  ],
  stories: [
    {
      title: "バイオリンからファゴットへ",
      body: "バイオリンを習ったがやめ、そのあとオペラ劇場のファゴット奏者からファゴットを習った。音楽から、努力することと創造することを学んだという。",
    },
    {
      title: "運動ずき",
      body: "10代のころは学校の体育が好きではなかったが、のちに毎日の運動がやめられないほど大すきになった。",
    },
  ],
  impact: {
    lead: "小胞の運送のしくみの発見は、細胞のはたらきの理解を深めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "待機する小胞",
        value: "1990年代",
        note: "神経の細胞で、小胞が合図をすぐ出せるように待機するしくみを示した。",
        source: {
          label: "NobelPrize.org「Thomas C. Südhof – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/2013/sudhof/facts/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジェームズ・ロスマン（同じ年に受賞）", href: "/learn/nobel/rothman" },
    { label: "ランディ・シェクマン（同じ年に受賞）", href: "/learn/nobel/schekman" },
    { label: "バーナード・カッツ（神経の合図の物質）", href: "/learn/nobel/katz" },
    { label: "ジョージ・パラーデ（細胞の中の運送）", href: "/learn/nobel/palade" },
    { label: "中学理科（生物のからだと細胞）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Thomas C. Südhof – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2013/sudhof/facts/",
    },
    {
      label: "NobelPrize.org「Thomas C. Südhof – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2013/sudhof/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
