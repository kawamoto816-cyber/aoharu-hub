import type { NobelLaureate } from "../types";

// バルーク・ブランバーグ（1976年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1976年 生理学・医学賞のブランバーグの facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts のことばだけ。戦争、家族のことは書かない。biographical の後半（1989年より後）は読みきれていないので使わない。
// 同じ年のもう1人の受賞者のページは作らない（ページは作らず、名前もここではふれない）。

export const BLUMBERG: NobelLaureate = {
  id: "blumberg",
  group: "world",
  name: "バルーク・ブランバーグ",
  reading: "ばるーく・ぶらんばーぐ",
  nameEn: "Baruch S. Blumberg",
  year: 1976,
  field: "medicine",
  share: 1 / 2,
  motivationEn: "for their discoveries concerning new mechanisms for the origin and dissemination of infectious diseases",
  motivationJa: "感染症がおこり、広がる新しいしくみについての発見に対して（2人で受賞）",
  living: false,
  hitokoto:
    "世界のいろいろな地域の人の血液を調べるうちに、B型肝炎のウイルスにつながる手がかりを思いがけず見つけた人。それはワクチンや検査につながった。",
  data: [
    ["生まれ", "1925年7月28日、アメリカのニューヨーク"],
    ["亡くなった日", "2011年4月5日、アメリカのカリフォルニア州モフェット・フィールド"],
    ["受賞", "1976年 ノーベル生理学・医学賞（2分の1）"],
    ["受賞のときの所属", "がん研究所（アメリカのフィラデルフィア）"],
    ["学び", "ユニオン大学（物理学）、1947年 コロンビア大学の医学部、1955〜57年 オックスフォード大学で生化学の博士"],
    ["しごと", "1951〜53年 ベルビュー病院、1957〜64年 アメリカ国立衛生研究所（NIH）、1964年 フィラデルフィアのがん研究所"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "黄疸（皮ふなどが黄色くなること）は、肝臓の炎症からおこり、いくつかの種類の肝炎の症状の1つだ。では、肝炎は何によっておこり、どのように広がるのだろうか。",
      fig: "blumberg-liver",
    },
    {
      title: "どう考えたか",
      body: "1969年ごろ、ブランバーグは、世界のいろいろな地域の人の血液のタンパク質を調べていた。そのとき、思いがけず、B型肝炎をうつすもとを見つけた。",
      fig: "blumberg-blood",
    },
    {
      title: "どう確かめられたか",
      body: "ブランバーグは、それを、それまで知られていなかった種類のウイルスと結びつけた。このウイルスは、もっていても病気にならない人もいる。この発見から、ワクチンと、輸血で病気が広がるのをふせぐ検査が生まれた。",
      fig: "blumberg-vaccine",
    },
  ],
  stories: [
    {
      title: "物理学から医学へ",
      body: "大学では物理学を学び、そのあと数学の大学院にも進んだ。1947年からコロンビア大学の医学部で学んだ。",
    },
    {
      title: "世界をめぐる研究",
      body: "医学生のころに南アメリカのスリナムで研究したのをはじめに、ナイジェリア、インド、日本、オーストラリアなど、世界の多くの地域で研究した。",
    },
    {
      title: "走ること、山を歩くこと",
      body: "中距離走、スカッシュ、カヌー、山歩きが好きだった。",
    },
  ],
  impact: {
    lead: "B型肝炎のウイルスの発見は、ワクチンと、輸血のときの検査につながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "B型肝炎のもとの発見",
        value: "1969年ごろ",
        note: "血液のタンパク質の研究から、B型肝炎をうつすもとを見つけ、ワクチンと検査につながった。",
        source: {
          label: "NobelPrize.org「Baruch S. Blumberg – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1976/blumberg/facts/",
        },
      },
      {
        label: "フィラデルフィアのがん研究所",
        value: "1964年から",
        note: "がん研究所で研究グループをひきいた。",
        source: {
          label: "NobelPrize.org「Baruch S. Blumberg – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1976/blumberg/biographical/",
        },
      },
    ],
    moneyNote:
      "B型肝炎の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（ヒトの体・血液）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・免疫）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1976」",
      url: "https://www.nobelprize.org/prizes/medicine/1976/summary/",
    },
    {
      label: "NobelPrize.org「Baruch S. Blumberg – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1976/blumberg/facts/",
    },
    {
      label: "NobelPrize.org「Baruch S. Blumberg – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1976/blumberg/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
