import type { NobelLaureate } from "../types";

// カール・アンダーソン（1936年 物理学賞、ヘスと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1936年の summary）で確かめた（2026-12-05）。
// ミュー粒子（メソトロン）は読んだページにないので書かない。1941〜1945年の戦争中の仕事は書かない。
// 亡くなった場所は facts だけなので書かない。

export const CANDERSON: NobelLaureate = {
  id: "canderson",
  group: "world",
  name: "カール・アンダーソン",
  reading: "かーる・あんだーそん",
  nameEn: "Carl David Anderson",
  year: 1936,
  field: "physics",
  share: 1 / 2,
  motivationEn: "for his discovery of the positron",
  motivationJa: "陽電子の発見に対して（ヘスと半分ずつ）",
  living: false,
  hitokoto:
    "宇宙線が霧箱に残す「すじ」を調べて、電子と同じ重さで電気がプラスのつぶ「陽電子」を見つけた人。実験で確かめられた、はじめての「反粒子」だった。",
  photo: {
    src: "/media/nobel/canderson.jpg",
    width: 250,
    height: 414,
    alt: "たくさんの電線がつながった実験装置の前に立つ男性の白黒写真",
    caption: "実験装置とカール・アンダーソン（1937年）",
    credit: {
      via: "Wikimedia Commons（ローレンス・バークレー国立研究所の資料）",
      author: "アメリカ合衆国エネルギー省",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Carl_anderson.1937.jpg",
    },
  },
  data: [
    ["生まれ", "1905年9月3日、アメリカのニューヨーク"],
    ["亡くなった日", "1991年1月11日"],
    ["受賞", "1936年 ノーベル物理学賞（ヘスと半分ずつ）"],
    ["受賞のときの所属", "カリフォルニア工科大学"],
    [
      "学び",
      "カリフォルニア工科大学（1927年 物理学と工学の学位、1930年 博士）",
    ],
    ["しごと", "1933年 カリフォルニア工科大学の助教授、1939年 物理学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ディラックは量子力学の理論から、すべての物質には「鏡にうつしたような」相手（反物質）がある、と予言していた。そんなつぶは、本当にあるのだろうか。",
      fig: "canderson-question",
    },
    {
      title: "どう考えたか",
      body: "アンダーソンは1930年、ミリカンといっしょに宇宙線の研究を始めた。霧箱という装置を使うと、宇宙線のつぶが通ったあとが「すじ」になって見える。アンダーソンは、このすじを調べた。",
      fig: "canderson-chamber",
    },
    {
      title: "どう確かめられたか",
      body: "1932年、電子と同じくらいの重さで、電気がプラスのつぶのすじを見つけた。これは実験で確かめられた、はじめての反粒子で、「陽電子」と名づけられた。",
      fig: "canderson-positron",
    },
  ],
  stories: [
    {
      title: "スウェーデン系の家族",
      body: "ニューヨークで生まれた。両親はスウェーデン系だった。",
    },
    {
      title: "同じ大学で学び、教える",
      body: "カリフォルニア工科大学で学位と博士をとり、そのまま研究員、助教授、教授になった。",
    },
    {
      title: "陽電子が生まれるところも",
      body: "1933年、ネッダーマイヤーといっしょに、ガンマ線が物質を通るときに陽電子が生まれることを、はじめて直接示した。",
    },
  ],
  impact: {
    lead: "陽電子の発見は、ディラックが予言した「反物質」が本当にあることを、実験で示しました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "陽電子の発見",
        value: "1932年",
        note: "霧箱で、宇宙線のつぶのすじを調べて見つけた。",
        source: {
          label: "NobelPrize.org「Carl D. Anderson – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1936/anderson/facts/",
        },
      },
      {
        label: "宇宙線の研究を始める",
        value: "1930年",
        note: "ミリカンといっしょに始めた。",
        source: {
          label: "NobelPrize.org「Carl D. Anderson – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1936/anderson/biographical/",
        },
      },
    ],
    moneyNote:
      "陽電子の発見の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
    { label: "ディラック（陽電子の予言）", href: "/learn/nobel/dirac" },
    { label: "ヘス（宇宙線）", href: "/learn/nobel/hess" },
    { label: "C・T・R・ウィルソン（霧箱）", href: "/learn/nobel/ctrwilson" },
    { label: "ブラケット（陽電子を確かめた）", href: "/learn/nobel/blackett" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1936」",
      url: "https://www.nobelprize.org/prizes/physics/1936/summary/",
    },
    {
      label: "NobelPrize.org「Carl D. Anderson – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1936/anderson/facts/",
    },
    {
      label: "NobelPrize.org「Carl D. Anderson – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1936/anderson/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
