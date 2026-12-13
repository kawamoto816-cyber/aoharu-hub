import type { NobelLaureate } from "../types";

// マーシャル・ニーレンバーグ（1968年 生理学・医学賞、3分の1。ホリー、コラナとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1968年の summary）で確かめた（2026-12-06）。
// 「コドン」「UUU」「フェニルアラニン」は読んだページにないので書かない。facts のことば（1種類のヌクレオチドの RNA → 1種類のアミノ酸）にする。
// 亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const NIRENBERG: NobelLaureate = {
  id: "nirenberg",
  group: "world",
  name: "マーシャル・ニーレンバーグ",
  reading: "まーしゃる・にーれんばーぐ",
  nameEn: "Marshall W. Nirenberg",
  year: 1968,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their interpretation of the genetic code and its function in protein synthesis",
  motivationJa:
    "遺伝暗号の解読と、タンパク質がつくられるときのそのはたらきについて（ホリー、コラナとともに）",
  living: false,
  hitokoto:
    "1種類の部品だけでつくった RNA から、1種類のアミノ酸だけのくさりができることを示し、遺伝暗号を解く最初の手がかりを見つけた、アメリカの生化学者。",
  data: [
    ["生まれ", "1927年4月10日、アメリカのニューヨーク"],
    ["亡くなった日", "2010年1月15日"],
    ["受賞", "1968年 ノーベル生理学・医学賞（3分の1）"],
    ["受賞のときの所属", "アメリカ国立衛生研究所（NIH）"],
    ["学び", "1952年 フロリダ大学で修士、1957年 ミシガン大学で博士"],
    ["しごと", "1957年から 国立衛生研究所、1962年 生化学遺伝学部門の長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1950年代に、遺伝の情報は DNA から RNA、そしてタンパク質へと伝わることがわかった。DNA の3つのヌクレオチドのならびが、タンパク質の中の1つのアミノ酸に対応している。では、その「暗号」はどう読むのか。",
      fig: "nirenberg-flow",
    },
    {
      title: "どう考えたか",
      body: "1959年から、ニーレンバーグは DNA・RNA・タンパク質をつなぐ段階を調べはじめた。マッテイとともに、人工の RNA を使って暗号を読み解こうとした。",
      fig: "nirenberg-triplet",
    },
    {
      title: "どう確かめられたか",
      body: "1種類のヌクレオチドだけでできた長い RNA をつくると、1種類のアミノ酸だけでできた長いくさりができた。これで、遺伝暗号のなぞの最初のピースがはまった。のこりの暗号は、そのあとの年に明らかにされていった。",
      fig: "nirenberg-single",
    },
  ],
  stories: [
    {
      title: "フロリダへ",
      body: "1939年、家族でフロリダ州のオーランドにうつった。早くから生物学に興味をもった。",
    },
    {
      title: "トビケラの研究",
      body: "修士論文は、水辺の虫トビケラの、生活や分類についての研究だった。",
    },
    {
      title: "化学者の妻",
      body: "1961年に、ブラジルの大学で化学を学んだペローラ・ザルツマンと結婚した。",
    },
  ],
  impact: {
    lead: "遺伝暗号を解く最初の手がかりを見つけ、そのあとの暗号の解読につながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "人工の RNA で暗号を解く",
        value: "マッテイとともに",
        note: "人工の RNA を使って、遺伝暗号のいろいろな面を解けることを示した。",
        source: {
          label: "NobelPrize.org「Marshall W. Nirenberg – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1968/nirenberg/biographical/",
        },
      },
      {
        label: "最初のピース",
        value: "1種類の RNA → 1種類のアミノ酸",
        note: "遺伝暗号のなぞの最初のピースがはまった。",
        source: {
          label: "NobelPrize.org「Marshall W. Nirenberg – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1968/nirenberg/facts/",
        },
      },
    ],
    moneyNote:
      "遺伝暗号の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "アルフレッド・ギルマン（研究室で学んだ）", href: "/learn/nobel/agilman" },
    { label: "ジョセフ・ゴールドスタイン（研究所で教えた）", href: "/learn/nobel/goldstein" },
    { label: "中学理科（遺伝のしくみ）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・遺伝情報とタンパク質）", href: "/learn/ko-rika" },
    { label: "DNA の構造の発見", href: "/learn/nobel/dna" },
    { label: "ジャコブ（メッセンジャー RNA）", href: "/learn/nobel/jacob" },
    { label: "ホリー（同じ年に受賞）", href: "/learn/nobel/holley" },
    { label: "コラナ（同じ年に受賞）", href: "/learn/nobel/khorana" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1968」",
      url: "https://www.nobelprize.org/prizes/medicine/1968/summary/",
    },
    {
      label: "NobelPrize.org「Marshall W. Nirenberg – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1968/nirenberg/facts/",
    },
    {
      label: "NobelPrize.org「Marshall W. Nirenberg – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1968/nirenberg/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
