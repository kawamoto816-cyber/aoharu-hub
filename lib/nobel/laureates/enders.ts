import type { NobelLaureate } from "../types";

// ジョン・エンダース（1954年 生理学・医学賞、3分の1。ウェラー、ロビンズとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1954年の summary）で確かめた（2026-12-06）。
// 亡くなった場所は facts だけなので書かない。戦争のこと、動物を使った実験のことは書かない。
// はしかのワクチンは読んだページに書かれていないので書かない。
// 写真は、出どころと権利がはっきりした肖像が見つからなかったので、のせない。

export const ENDERS: NobelLaureate = {
  id: "enders",
  group: "world",
  name: "ジョン・エンダース",
  reading: "じょん・えんだーす",
  nameEn: "John Franklin Enders",
  year: 1954,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discovery of the ability of poliomyelitis viruses to grow in cultures of various types of tissue",
  motivationJa:
    "ポリオ（小児まひ）のウイルスが、いろいろな種類の組織の培養の中でふえることを発見したことに対して（ウェラー、ロビンズとともに）",
  living: false,
  hitokoto:
    "実験室ではふやせないと考えられていたポリオのウイルスを、人の組織を育てた培養の中でふやすことに成功した人。ポリオのワクチンへの大切な一歩になった。",
  data: [
    ["生まれ", "1897年2月10日、アメリカのコネチカット州ウェストハートフォード"],
    ["亡くなった日", "1985年9月8日"],
    [
      "受賞",
      "1954年 ノーベル生理学・医学賞（ウェラー、ロビンズとともに。3分の1）",
    ],
    [
      "受賞のときの所属",
      "ハーバード大学医学部、ボストン小児医療センター（アメリカ）",
    ],
    [
      "学び",
      "イェール大学（1920年 卒業）、ハーバード大学で英文学と言語学、1930年 ハーバード大学で博士（細菌学・免疫学）",
    ],
    [
      "しごと",
      "1930〜1946年 ハーバード大学、1946年 ボストン小児医療センターに感染症の研究室をつくる",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "多くの感染症は、ウイルスというとても小さな粒が原因で起こる。ウイルスは自分だけではふえられず、生きた細胞に入りこんではじめてふえる。そのため長いあいだ、ウイルスは実験室では育てられないと考えられていた。",
      fig: "enders-question",
    },
    {
      title: "どう考えたか",
      body: "1946年、エンダースはボストン小児医療センターに感染症の研究室をつくった。ポリオのウイルスを、人の体の組織を育てた「培養」の中でふやす研究は、この研究室でウェラー、ロビンズとともに行われた。",
      fig: "enders-culture",
    },
    {
      title: "どう確かめられたか",
      body: "1949年、3人は、ポリオの原因となるウイルスを、人の筋肉などの組織の培養の中でふやすことに成功した。これは、ポリオのワクチンへの道の大切な一歩になった。",
      fig: "enders-vaccine",
    },
  ],
  stories: [
    {
      title: "英文学から生物学へ",
      body: "ハーバード大学では、はじめ英語の先生になるつもりで、4年間、英文学やゲルマン語・ケルト語を学んだ。",
    },
    {
      title: "先生ジンサーとの出会い",
      body: "ハーバード大学で細菌学・免疫学の主任だったハンス・ジンサーに強い影響を受け、細菌学の研究の道に進んだ。",
    },
    {
      title: "おたふくかぜの研究",
      body: "1938年から動物のウイルスの研究を始め、1941年からは仲間とおたふくかぜのウイルスを調べた。病気を見分ける検査などにつながった。",
    },
  ],
  impact: {
    lead: "ウイルスを実験室でふやす方法をひらき、ポリオのワクチンへの道をつくりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ポリオウイルスの培養",
        value: "1949年",
        note: "人の組織の培養の中で、ポリオのウイルスをふやすことに成功した。",
        source: {
          label: "NobelPrize.org「John F. Enders – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1954/enders/facts/",
        },
      },
      {
        label: "ワクチンへの一歩",
        value: "ポリオ",
        note: "ポリオのワクチンをつくる道の大切な一歩になった。",
        source: {
          label: "NobelPrize.org「John F. Enders – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1954/enders/facts/",
        },
      },
    ],
    moneyNote:
      "ウイルスの培養の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（生物と細胞）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・免疫とワクチン）", href: "/learn/ko-rika" },
    {
      label: "タイラー（黄熱のワクチン）",
      href: "/learn/nobel/theiler",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1954」",
      url: "https://www.nobelprize.org/prizes/medicine/1954/summary/",
    },
    {
      label: "NobelPrize.org「John F. Enders – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1954/enders/facts/",
    },
    {
      label: "NobelPrize.org「John F. Enders – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1954/enders/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
