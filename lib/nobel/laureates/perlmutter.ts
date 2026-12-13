import type { NobelLaureate } from "../types";

// ソール・パールマッター（2011年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2011年 物理学賞の press release、ソール・パールマッターの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const PERLMUTTER: NobelLaureate = {
  id: "perlmutter",
  group: "world",
  name: "ソール・パールマッター",
  reading: "そーる・ぱーるまったー",
  nameEn: "Saul Perlmutter",
  year: 2011,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for the discovery of the accelerating expansion of the Universe through observations of distant supernovae",
  motivationJa:
    "遠くの超新星の観測から、宇宙の膨張が加速していることを発見したことに対して（受賞の2分の1。残りはシュミットとリース）",
  living: true,
  hitokoto:
    "遠くの超新星を調べ、宇宙の膨張が速くなっていることを発見したアメリカの物理学者。バイオリンもひく。",
  data: [
    ["生まれ", "1959年、アメリカのイリノイ州シャンペーン・アーバナ"],
    ["受賞", "2011年 ノーベル物理学賞（受賞の2分の1）"],
    ["受賞のときの所属", "ローレンス・バークレー国立研究所、カリフォルニア大学バークレー校（アメリカ）"],
    ["学び", "1981年 ハーバード大学（物理学）、1986年 カリフォルニア大学バークレー校で博士"],
    ["しごと", "カリフォルニア大学バークレー校の物理学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "宇宙は大きくなりつづけている（膨張している）。重力のはたらきで、その広がる速さはだんだんおそくなっていると考えられていた。",
      fig: "accel-expand",
    },
    {
      title: "どう考えたか",
      body: "パールマッターのチーム（1988年から）とシュミットのチーム（1994年の終わりから）は、遠くの星の大爆発（Ia型超新星）を調べた。この超新星は、銀河まるごとと同じくらい明るく光る。遠くの超新星は、予想より暗かった。",
      fig: "accel-sn",
    },
    {
      title: "どう確かめられたか",
      body: "1998年、2つのチームは、宇宙の膨張がおそくなるどころか、速くなっていると発表した。ノーベル財団の発表は、その原因と考えられる「ダークエネルギー」が宇宙の約4分の3をしめると書いている。",
      fig: "accel-dark",
    },
  ],
  stories: [
    {
      title: "遊び心の研究室",
      body: "研究グループでは毎週、思いきったアイデアを発表しあい、机の上にのる小さな加速器なども仲間とつくった。",
    },
    {
      title: "ロボット望遠鏡",
      body: "学生のとき、グループのロボット望遠鏡を使って、太陽に見えない仲間の星があるかを調べた。",
    },
    {
      title: "物理と音楽",
      body: "バイオリンをひき、大学生のための「物理と音楽」の授業もつくった。",
    },
  ],
  impact: {
    lead: "宇宙の加速膨張の発見は、宇宙の見方を大きく変えました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "チームの観測",
        value: "1988年から",
        note: "遠くの超新星を調べるチームの研究をはじめた。",
        source: {
          label: "NobelPrize.org「Press release（2011年10月4日）」",
          url: "https://www.nobelprize.org/prizes/physics/2011/press-release/",
        },
      },
      {
        label: "宇宙の加速膨張",
        value: "1998年",
        note: "遠くの超新星の観測から、宇宙の膨張が速くなっていることを発表した。",
        source: {
          label: "NobelPrize.org「Press release（2011年10月4日）」",
          url: "https://www.nobelprize.org/prizes/physics/2011/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ブライアン・シュミット（同じ年に受賞）", href: "/learn/nobel/bschmidt" },
    { label: "アダム・リース（同じ年に受賞）", href: "/learn/nobel/riess" },
    { label: "アルベルト・アインシュタイン（重力の理論）", href: "/learn/nobel/einstein" },
    { label: "中学理科（地球と宇宙）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2011年10月4日）」",
      url: "https://www.nobelprize.org/prizes/physics/2011/press-release/",
    },
    {
      label: "NobelPrize.org「Saul Perlmutter – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2011/perlmutter/facts/",
    },
    {
      label: "NobelPrize.org「Saul Perlmutter – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2011/perlmutter/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
