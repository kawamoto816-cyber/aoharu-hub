import type { NobelLaureate } from "../types";

// ロバート・ホリー（1968年 生理学・医学賞、3分の1。コラナ、ニーレンバーグとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1968年の summary）で確かめた（2026-12-06）。
// 「酵母」は読んだページにないので書かない。アラニンの tRNA は biographical のことば。
// 戦争のことは書かない。亡くなった場所は facts だけなので書かない。図の1枚目はニーレンバーグのページと同じものを使う。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const HOLLEY: NobelLaureate = {
  id: "holley",
  group: "world",
  name: "ロバート・ホリー",
  reading: "ろばーと・ほりー",
  nameEn: "Robert W. Holley",
  year: 1968,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their interpretation of the genetic code and its function in protein synthesis",
  motivationJa:
    "遺伝暗号の解読と、タンパク質がつくられるときのそのはたらきについて（コラナ、ニーレンバーグとともに）",
  living: false,
  hitokoto:
    "アミノ酸を運ぶ「運び屋」の RNA（tRNA）をはじめて取り出し、1964年にそのならびをすべて明らかにした、アメリカの生化学者。",
  data: [
    ["生まれ", "1922年1月28日、アメリカのアーバナ"],
    ["亡くなった日", "1993年2月11日"],
    ["受賞", "1968年 ノーベル生理学・医学賞（3分の1）"],
    ["受賞のときの所属", "コーネル大学（アメリカ）"],
    ["学び", "1942年 イリノイ大学で化学を卒業、1947年 コーネル大学で博士"],
    [
      "しごと",
      "1948年から コーネル大学、1962年 生化学の教授、1968年 ソーク研究所",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1950年代に、遺伝の情報は DNA から RNA、タンパク質へと伝わることがわかった。3つのヌクレオチドのならび（コドン）が、1つのアミノ酸に対応している。",
      fig: "nirenberg-flow",
    },
    {
      title: "どう考えたか",
      body: "アミノ酸を、タンパク質をつくる場所（リボソーム）へ運ぶのは、tRNA とよばれる RNA である。コドンごとに、それぞれの tRNA がある。ホリーは、この tRNA を取り出そうとした。",
      fig: "holley-trna",
    },
    {
      title: "どう確かめられたか",
      body: "ホリーは、はじめて tRNA を取り出した。アラニンを運ぶ tRNA を見つけてから10年間かけて、1964年の終わりに、そのヌクレオチドのならびをすべて明らかにした。",
      fig: "holley-sequence",
    },
  ],
  stories: [
    {
      title: "教育者の家族",
      body: "4人兄弟の1人で、両親はどちらも教育者だった。",
    },
    {
      title: "いろいろな州の学校",
      body: "イリノイ、カリフォルニア、アイダホの公立学校に通った。",
    },
    {
      title: "海と山が好き",
      body: "妻と息子の3人で、とくに海と山を楽しんだ。",
    },
  ],
  impact: {
    lead: "アミノ酸を運ぶ RNA のつくりをはじめて明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "tRNA を取り出す",
        value: "はじめて",
        note: "tRNA をはじめて取り出すことに成功した。",
        source: {
          label: "NobelPrize.org「Robert W. Holley – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1968/holley/facts/",
        },
      },
      {
        label: "ならびをすべて決める",
        value: "1964年の終わり",
        note: "アラニンを運ぶ tRNA のヌクレオチドのならびを、10年かけてすべて決めた。",
        source: {
          label: "NobelPrize.org「Robert W. Holley – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1968/holley/biographical/",
        },
      },
    ],
    moneyNote:
      "遺伝暗号の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（遺伝のしくみ）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・遺伝情報とタンパク質）", href: "/learn/ko-rika" },
    { label: "ニーレンバーグ（同じ年に受賞）", href: "/learn/nobel/nirenberg" },
    {
      label: "デュ・ヴィニョー（大学院のころの先生）",
      href: "/learn/nobel/vigneaud",
    },
    { label: "コラナ（同じ年に受賞）", href: "/learn/nobel/khorana" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1968」",
      url: "https://www.nobelprize.org/prizes/medicine/1968/summary/",
    },
    {
      label: "NobelPrize.org「Robert W. Holley – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1968/holley/facts/",
    },
    {
      label: "NobelPrize.org「Robert W. Holley – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1968/holley/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
