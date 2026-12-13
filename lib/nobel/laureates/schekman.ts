import type { NobelLaureate } from "../types";

// ランディ・シェクマン（2013年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（ランディ・シェクマンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const SCHEKMAN: NobelLaureate = {
  id: "schekman",
  group: "world",
  name: "ランディ・シェクマン",
  reading: "らんでぃ・しぇくまん",
  nameEn: "Randy W. Schekman",
  year: 2013,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries of machinery regulating vesicle traffic, a major transport system in our cells",
  motivationJa:
    "細胞の中の大切な運送システムである、小胞の運送を調節するしくみの発見に対して（ジェームズ・ロスマン、トーマス・スードフと3人で受賞）",
  living: true,
  hitokoto:
    "酵母を使って、小胞の運送にかかわる遺伝子を見つけたアメリカの科学者。子どものころ顕微鏡で池の水の小さな生き物にむちゅうになった。",
  data: [
    ["生まれ", "1948年12月30日、アメリカのミネソタ州セントポール"],
    ["受賞", "2013年 ノーベル生理学・医学賞（ロスマン、スードフと3分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア大学バークレー校、ハワード・ヒューズ医学研究所（アメリカ）"],
    ["学び", "カリフォルニア大学ロサンゼルス校、イギリスのエディンバラ大学で1年、1975年 スタンフォード大学で博士"],
    ["しごと", "カリフォルニア大学サンディエゴ校、1976年からカリフォルニア大学バークレー校"],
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
      title: "池の水の生き物",
      body: "おもちゃの顕微鏡で小川の池の水を見て、1てきの中にたくさんの小さな生き物がいることにおどろいた。",
    },
    {
      title: "科学コンテスト",
      body: "ゾウリムシやワムシを何時間もながめ、その観察を科学コンテストで発表した。",
    },
    {
      title: "野球の中継",
      body: "毎日ラジオで野球のドジャースの中継を聞き、のちに科学コンテストのあと、その実況アナウンサーにテレビでインタビューされた。",
    },
  ],
  impact: {
    lead: "小胞の運送のしくみの発見は、細胞のはたらきの理解を深めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "運送の遺伝子",
        value: "1970年代",
        note: "運送がこわれた酵母を調べ、小胞の運送にかかわる遺伝子を見つけた。",
        source: {
          label: "NobelPrize.org「Randy W. Schekman – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/2013/schekman/facts/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジェームズ・ロスマン（同じ年に受賞）", href: "/learn/nobel/rothman" },
    { label: "トーマス・スードフ（同じ年に受賞）", href: "/learn/nobel/sudhof" },
    { label: "ジョージ・パラーデ（細胞の中の運送）", href: "/learn/nobel/palade" },
    { label: "中学理科（生物のからだと細胞）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Randy W. Schekman – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2013/schekman/facts/",
    },
    {
      label: "NobelPrize.org「Randy W. Schekman – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2013/schekman/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
