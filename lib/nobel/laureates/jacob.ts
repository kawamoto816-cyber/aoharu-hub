import type { NobelLaureate } from "../types";

// フランソワ・ジャコブ（1965年 生理学・医学賞、3分の1。ルヴォフ、モノーとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1965年の summary）で確かめた（2026-12-06）。
// 戦争とけがのことは書かない。亡くなった場所は facts だけなので書かない。
// 図はモノーのページと同じものを使う（同じ研究のため）。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const JACOB: NobelLaureate = {
  id: "jacob",
  group: "world",
  name: "フランソワ・ジャコブ",
  reading: "ふらんそわ・じゃこぶ",
  nameEn: "François Jacob",
  year: 1965,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning genetic control of enzyme and virus synthesis",
  motivationJa:
    "酵素とウイルスがつくられるときの、遺伝子による調節についての発見に対して（ルヴォフ、モノーとともに）",
  living: false,
  hitokoto:
    "モノーとともに、遺伝子の情報が「使い（メッセンジャー）」によって運ばれることや、遺伝子がはたらいたり止まったりするしくみを明らかにした、フランスの生物学者。",
  data: [
    ["生まれ", "1920年6月17日、フランスのナンシー"],
    ["亡くなった日", "2013年4月19日"],
    ["受賞", "1965年 ノーベル生理学・医学賞（3分の1）"],
    ["受賞のときの所属", "パスツール研究所（フランス、パリ）"],
    [
      "学び",
      "パリ大学で医学、1947年 医学の博士論文、1954年 ソルボンヌで理学の博士",
    ],
    [
      "しごと",
      "1950年 パスツール研究所（ルヴォフのもと）、1960年 細胞遺伝学部長、1964年 コレージュ・ド・フランスの教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "細胞の中で起きる化学のはたらきは、DNA の中の遺伝子が決めている。では、遺伝子の情報は、どのようにタンパク質づくりに使われるのか。",
      fig: "monod-question",
    },
    {
      title: "どう考えたか",
      body: "ジャコブとモノーは、遺伝子の情報が「使い（メッセンジャー）」によって運ばれ、タンパク質がつくられることを示した。この使いは、今では RNA として知られている。",
      fig: "monod-messenger",
    },
    {
      title: "どう確かめられたか",
      body: "1960年代のはじめ、ジャコブとモノーは、遺伝子がはたらいたり止まったりするしくみを、自分で調節するしくみとして明らかにした。メッセンジャー RNA、調節遺伝子、オペロンなどの新しい考えを出した。",
      fig: "monod-switch",
    },
  ],
  stories: [
    {
      title: "外科医をめざして",
      body: "はじめは外科医になるつもりで、パリ大学で医学を学びはじめた。",
    },
    {
      title: "ルヴォフのもとへ",
      body: "1950年、パスツール研究所のルヴォフのもとで研究を始めた。細菌と、細菌にとりつくウイルス（バクテリオファージ）の遺伝のしくみを調べた。",
    },
    {
      title: "自分のための講座",
      body: "1964年、コレージュ・ド・フランスに、ジャコブのために細胞遺伝学の講座がつくられた。1970年には、生命と遺伝の歴史を書いた本『生命の論理』を出した。",
    },
  ],
  impact: {
    lead: "遺伝子がはたらくしくみについて、新しい考えをいくつも出しました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "新しい考え",
        value: "メッセンジャー RNA・オペロン",
        note: "モノーとともに、メッセンジャー RNA、調節遺伝子、オペロンなどの考えを出した。",
        source: {
          label: "NobelPrize.org「François Jacob – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1965/jacob/biographical/",
        },
      },
      {
        label: "遺伝子の調節",
        value: "1960年代のはじめ",
        note: "遺伝子がはたらいたり止まったりするしくみを明らかにした。",
        source: {
          label: "NobelPrize.org「François Jacob – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1965/jacob/facts/",
        },
      },
    ],
    moneyNote:
      "遺伝子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（遺伝のしくみ）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・遺伝子の発現）", href: "/learn/ko-rika" },
    { label: "モノー（いっしょに研究）", href: "/learn/nobel/monod" },
    { label: "DNA の構造の発見", href: "/learn/nobel/dna" },
    { label: "ルヴォフ（パスツール研究所の先生）", href: "/learn/nobel/lwoff" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1965」",
      url: "https://www.nobelprize.org/prizes/medicine/1965/summary/",
    },
    {
      label: "NobelPrize.org「François Jacob – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1965/jacob/facts/",
    },
    {
      label: "NobelPrize.org「François Jacob – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1965/jacob/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
