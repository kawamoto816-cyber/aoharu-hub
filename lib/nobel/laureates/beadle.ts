import type { NobelLaureate } from "../types";

// ジョージ・ビードル（1958年 生理学・医学賞、4分の1。テータム4分の1、レーダーバーグ2分の1）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1958年の summary）で確かめた（2026-12-06）。
// 亡くなった場所は facts だけなので書かない。「一遺伝子一酵素」ということばは読んだページにないので使わない。
// 写真は、出どころと権利がはっきりした一人の肖像が見つからなかったので、のせない。

export const BEADLE: NobelLaureate = {
  id: "beadle",
  group: "world",
  name: "ジョージ・ビードル",
  reading: "じょーじ・びーどる",
  nameEn: "George Wells Beadle",
  year: 1958,
  field: "medicine",
  share: 1 / 4,
  motivationEn:
    "for their discovery that genes act by regulating definite chemical events",
  motivationJa:
    "遺伝子が、決まった化学反応を調節することによってはたらくことを発見したことに対して（テータムとともに。レーダーバーグも同じ年に受賞）",
  living: false,
  hitokoto:
    "カビを使った実験で、遺伝子が体の中の化学反応を進める「酵素」のつくりを決めていることを、テータムとともに示した人。",
  data: [
    ["生まれ", "1903年10月22日、アメリカのネブラスカ州ワフー"],
    ["亡くなった日", "1989年6月9日"],
    ["受賞", "1958年 ノーベル生理学・医学賞（テータムとともに。4分の1）"],
    ["受賞のときの所属", "カリフォルニア工科大学（アメリカ）"],
    ["学び", "1926年 ネブラスカ大学、1931年 コーネル大学で博士"],
    [
      "しごと",
      "1937年 スタンフォード大学の教授、1946年 カリフォルニア工科大学の生物学部長、1961年 シカゴ大学の学長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "細胞の中の化学の変化（代謝）は、酵素という物質が調節している。けれども、遺伝子と酵素がどうかかわっているのかは、まだはっきりしていなかった。",
      fig: "beadle-question",
    },
    {
      title: "どう考えたか",
      body: "ビードルとテータムは、アカパンカビのなかま（ニューロスポラ）というカビに X 線を当てて、遺伝子に変化（突然変異）を起こした。",
      fig: "beadle-xray",
    },
    {
      title: "どう確かめられたか",
      body: "1941年、遺伝子の変化が、決まった酵素のでき方の変化につながることを示した。それぞれの酵素は、それぞれ決まった遺伝子に対応している、という結論になった。",
      fig: "beadle-enzyme",
    },
  ],
  stories: [
    {
      title: "農家の子",
      body: "ネブラスカの農家に生まれ、自分も農家になるはずだったが、先生にすすめられて科学の道に進んだ。",
    },
    {
      title: "ショウジョウバエからカビへ",
      body: "はじめはトウモロコシやショウジョウバエで遺伝を研究した。パリでショウジョウバエの目の色を研究したことが、のちのカビの研究につながった。",
    },
    {
      title: "岩登りとスキー",
      body: "趣味は、岩登り、スキー、庭いじりだった。",
    },
  ],
  impact: {
    lead: "遺伝子が酵素を通して体の化学反応を決めていることを示し、遺伝のしくみを化学で考える道を開きました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "遺伝子と酵素",
        value: "1941年",
        note: "遺伝子が酵素のでき方を決めていることを示した。",
        source: {
          label: "NobelPrize.org「George Beadle – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1958/beadle/facts/",
        },
      },
      {
        label: "実験に使った生き物",
        value: "カビ（ニューロスポラ）",
        note: "X 線で遺伝子に変化を起こして調べた。",
        source: {
          label: "NobelPrize.org「George Beadle – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1958/beadle/biographical/",
        },
      },
    ],
    moneyNote:
      "遺伝子と酵素の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "バーバラ・マクリントック（コーネル大学の研究なかま）", href: "/learn/nobel/mcclintock" },
    { label: "中学理科（遺伝のしくみ）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・遺伝子と酵素）", href: "/learn/ko-rika" },
    {
      label: "トーマス・ハント・モーガン（ショウジョウバエの遺伝）",
      href: "/learn/nobel/morgan",
    },
    {
      label: "ハーマン・マラー（X 線と突然変異）",
      href: "/learn/nobel/muller",
    },
    { label: "ジェームズ・サムナー（酵素）", href: "/learn/nobel/sumner" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1958」",
      url: "https://www.nobelprize.org/prizes/medicine/1958/summary/",
    },
    {
      label: "NobelPrize.org「George Beadle – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1958/beadle/facts/",
    },
    {
      label: "NobelPrize.org「George Beadle – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1958/beadle/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
