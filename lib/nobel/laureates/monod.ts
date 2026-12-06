import type { NobelLaureate } from "../types";

// ジャック・モノー（1965年 生理学・医学賞、3分の1。ジャコブ、ルウォフとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1965年の summary）で確かめた（2026-12-06）。
// 大腸菌、乳糖、「オペロン」「mRNA」ということばは読んだページにないので使わない。
// 戦争の勲章のことは書かない。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const MONOD: NobelLaureate = {
  id: "monod",
  group: "world",
  name: "ジャック・モノー",
  reading: "じゃっく・ものー",
  nameEn: "Jacques Monod",
  year: 1965,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning genetic control of enzyme and virus synthesis",
  motivationJa:
    "酵素とウイルスがつくられるときの、遺伝子による調節についての発見に対して（ジャコブ、ルウォフとともに）",
  living: false,
  hitokoto:
    "遺伝子の情報が「使い（メッセンジャー）」によってタンパク質づくりに運ばれること、遺伝子がはたらいたり止まったりするしくみを、ジャコブとともに明らかにした人。",
  data: [
    ["生まれ", "1910年2月9日、フランスのパリ"],
    ["亡くなった日", "1976年5月31日"],
    [
      "受賞",
      "1965年 ノーベル生理学・医学賞（ジャコブ、ルウォフとともに。3分の1）",
    ],
    ["受賞のときの所属", "パスツール研究所（フランスのパリ）"],
    ["学び", "1931年 パリの理学部で学位、1941年 理学博士"],
    [
      "しごと",
      "1934年 理学部の講師、1954年 パスツール研究所の細胞生化学部長、1971年 パスツール研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "細胞の中で起きる化学のはたらきは、DNA の中の遺伝子が決めている。けれども、遺伝子の情報が、どうやってタンパク質づくりに伝わるのかは、わかっていなかった。",
      fig: "monod-question",
    },
    {
      title: "どう考えたか",
      body: "モノーとジャコブは、遺伝子の情報は「使い（メッセンジャー）」によって運ばれ、タンパク質がつくられることを示した。この使いは、今わたしたちが RNA とよんでいる物質だった。",
      fig: "monod-messenger",
    },
    {
      title: "どう確かめられたか",
      body: "1960年代のはじめ、モノーとジャコブは、遺伝子がはたらいたり止まったりするしくみが、遺伝子そのものによって調節されていることを明らかにした。",
      fig: "monod-switch",
    },
  ],
  stories: [
    {
      title: "父とダーウィン",
      body: "父は画家だった。ダーウィンを読んでいた父のえいきょうで、小さいころから生物に興味をもった。",
    },
    {
      title: "南フランス育ち",
      body: "1917年に家族で南フランスに移り、そこで子ども時代をすごした。自分のことを、パリの人というより「南の人」だと思っていた。",
    },
    {
      title: "音楽とヨット",
      body: "好きな楽しみは、音楽とヨットだった。",
    },
  ],
  impact: {
    lead: "遺伝子の情報の伝わり方と、遺伝子のスイッチのしくみを明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "遺伝子のスイッチ",
        value: "1960年代のはじめ",
        note: "遺伝子がはたらくか止まるかが、自分で調節されるしくみを明らかにした。",
        source: {
          label: "NobelPrize.org「Jacques Monod – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1965/monod/facts/",
        },
      },
      {
        label: "パスツール研究所",
        value: "1971年 所長",
        note: "研究所の所長として研究を率いた。",
        source: {
          label: "NobelPrize.org「Jacques Monod – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1965/monod/biographical/",
        },
      },
    ],
    moneyNote:
      "遺伝子の調節の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（遺伝のしくみ）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・遺伝子の発現）", href: "/learn/ko-rika" },
    {
      label: "クリック、ワトソン、ウィルキンス（DNAの二重らせん）",
      href: "/learn/nobel/dna",
    },
    { label: "オチョア（RNA・DNAのつくられ方）", href: "/learn/nobel/ochoa" },
    { label: "ジャコブ（いっしょに研究）", href: "/learn/nobel/jacob" },
    { label: "ルヴォフ（同じ年に受賞）", href: "/learn/nobel/lwoff" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1965」",
      url: "https://www.nobelprize.org/prizes/medicine/1965/summary/",
    },
    {
      label: "NobelPrize.org「Jacques Monod – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1965/monod/facts/",
    },
    {
      label: "NobelPrize.org「Jacques Monod – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1965/monod/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
