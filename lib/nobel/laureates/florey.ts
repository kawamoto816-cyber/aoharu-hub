import type { NobelLaureate } from "../types";

// ハワード・フローリー（1945年 生理学・医学賞、フレミング・チェインと3分の1ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1945年の summary）で確かめた（2026-12-05）。
// 戦争のことは書かない（biographical には戦時の大量生産の話があるが、のせない）。亡くなった場所は facts だけなので書かない。
// 写真はジュリアン・スミス撮影の1930年代の肖像（パブリックドメイン）。

export const FLOREY: NobelLaureate = {
  id: "florey",
  group: "world",
  name: "ハワード・フローリー",
  reading: "はわーど・ふろーりー",
  nameEn: "Howard Walter Florey",
  year: 1945,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for the discovery of penicillin and its curative effect in various infectious diseases",
  motivationJa:
    "ペニシリンの発見と、いろいろな感染症に対するその治療の効果を見つけたことに対して（フレミング、チェインと3分の1ずつ）",
  living: false,
  hitokoto:
    "チェインとともに研究チームをひきい、ペニシリンが体の中の細菌をたおす「くすり」になることを示した病理学者。オーストラリア生まれ。",
  photo: {
    src: "/media/nobel/florey.jpg",
    width: 400,
    height: 573,
    alt: "めがねをかけ、白い服で、ガラスの皿を手にもつ男性の白黒の写真",
    caption: "ハワード・フローリー（1930年代）",
    credit: {
      via: "Wikimedia Commons",
      author: "Julian Smith",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Sir_Howard_Florey.jpg",
    },
  },
  data: [
    ["生まれ", "1898年9月24日、オーストラリアのアデレード"],
    ["亡くなった日", "1968年2月21日"],
    [
      "受賞",
      "1945年 ノーベル生理学・医学賞（フレミング、チェインと3分の1ずつ）",
    ],
    ["受賞のときの所属", "オックスフォード大学（イギリス）"],
    [
      "学び",
      "アデレード大学（1921年 卒業）、オックスフォード大学（ローズ奨学生）、ケンブリッジ大学（1927年 博士）",
    ],
    [
      "しごと",
      "1931年 シェフィールド大学の病理学の教授、1935年 オックスフォード大学の病理学の教授、1960年 王立協会の会長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1928年、フレミングはペニシリンを見つけた。しかし、ペニシリンはこわれやすく、純粋な形でつくるのがむずかしかった。本当に病気をなおすくすりになるのだろうか。",
      fig: "florey-question",
    },
    {
      title: "どう考えたか",
      body: "フローリーは1938年からチェインとともに、自然の中にある細菌をおさえる物質を順に調べた。1939年には、2人でイギリスの科学者のチームをひきいた。",
      fig: "florey-team",
    },
    {
      title: "どう確かめられたか",
      body: "チームは、ペニシリンが育つ液から、少しずつくすりをつくることに成功した。1940年の報告で、ペニシリンが体の中で細菌をたおすくすりになることを示した。のちに、多くの量をつくれるようになった。",
      fig: "florey-medicine",
    },
  ],
  stories: [
    {
      title: "オーストラリアからイギリスへ",
      body: "アデレード大学で医学を学んだあと、ローズ奨学生としてオックスフォード大学に入った。",
    },
    {
      title: "最初の興味はリゾチーム",
      body: "チェインとの研究は、はじめは「リゾチーム」という物質への興味から始まり、のちに今でいう抗生物質の研究へと広がった。",
    },
    {
      title: "王立協会の会長に",
      body: "1960年から、イギリスの科学者の団体・王立協会の会長をつとめた。17の大学から名誉学位を受けた。",
    },
  ],
  impact: {
    lead: "ペニシリンが体の中で細菌をたおすくすりになると示したことで、感染症の治療が変わっていきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "くすりになると示した報告",
        value: "1940年",
        note: "ペニシリンが、体の中で細菌をたおすくすりになることを示した。",
        source: {
          label: "NobelPrize.org「Howard W. Florey – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1945/florey/biographical/",
        },
      },
      {
        label: "名誉学位",
        value: "17の大学",
        note: "多くの大学から名誉学位を受けた。",
        source: {
          label: "NobelPrize.org「Howard W. Florey – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1945/florey/biographical/",
        },
      },
    ],
    moneyNote:
      "ペニシリンの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（微生物のはたらき）", href: "/learn/chu-rika" },
    {
      label: "フレミング（ペニシリンを見つけた・同じ年の受賞）",
      href: "/learn/nobel/fleming",
    },
    {
      label: "チェイン（いっしょに研究・同じ年の受賞）",
      href: "/learn/nobel/chain",
    },
    { label: "高校理科（生物・免疫と病原体）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1945」",
      url: "https://www.nobelprize.org/prizes/medicine/1945/summary/",
    },
    {
      label: "NobelPrize.org「Howard W. Florey – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1945/florey/facts/",
    },
    {
      label: "NobelPrize.org「Howard W. Florey – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1945/florey/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
