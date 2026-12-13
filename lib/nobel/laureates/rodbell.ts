import type { NobelLaureate } from "../types";

// マーティン・ロッドベル（1994年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1994年 生理学・医学賞の press release、マーティン・ロッドベルの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const RODBELL: NobelLaureate = {
  id: "rodbell",
  group: "world",
  name: "マーティン・ロッドベル",
  reading: "まーてぃん・ろっどべる",
  nameEn: "Martin Rodbell",
  year: 1994,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discovery of G-proteins and the role of these proteins in signal transduction in cells",
  motivationJa:
    "G たんぱく質と、細胞の中で知らせを伝えるそのはたらきの発見に対して（アルフレッド・ギルマンと2分の1ずつ）",
  living: false,
  hitokoto:
    "細胞が知らせを受けとるには、受けとる・伝える・強める、の3つの部品があることを示した人。",
  data: [
    ["生まれ", "1925年12月1日、アメリカのメリーランド州ボルチモア"],
    ["亡くなった日", "1998年12月7日、アメリカのノースカロライナ州チャペルヒル"],
    ["受賞", "1994年 ノーベル生理学・医学賞（ギルマンと2分の1ずつ）"],
    ["受賞のときの所属", "アメリカ国立環境衛生科学研究所（ノースカロライナ州）"],
    ["学び", "ボルチモア・シティ・カレッジ（高校）、ジョンズ・ホプキンス大学、1954年 ワシントン大学で生化学の博士"],
    ["しごと", "イリノイ大学をへて、アメリカ国立衛生研究所（アンフィンセンの研究室など）、1981〜83年 スイスのジュネーブ大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ホルモンなどの「手紙」は、細胞の表面の受容体にとどく。でも、その知らせが細胞の中へどうやって伝わるのかは、わかっていなかった。",
      fig: "g-signal",
    },
    {
      title: "どう考えたか",
      body: "1960年代の終わりから70年代のはじめ、ロッドベルは、細胞が知らせを受けとるには、受けとる部品（受容体）、伝える部品、強める部品の3つが必要で、伝えるには GTP という物質がいることを示した。",
      fig: "g-three",
    },
    {
      title: "どう確かめられたか",
      body: "G たんぱく質は、知らせをオンやオフにするスイッチのようにはたらく。ノーベル財団の発表は、目で見る、においをかぐ、味を感じるしくみにもかかわり、コレラのような病気では、このスイッチがオンのままになることを書いている。",
      fig: "g-use",
    },
  ],
  stories: [
    {
      title: "化学とフランス語",
      body: "高校の化学の先生は、化学者ラボアジエを知っているかのように話した。はじめはフランス語などのことばにも心をひかれていた。",
    },
    {
      title: "数学と化学の友だち",
      body: "近所の2人の友だちと、小学校のころから数学や化学をきそい合って学んだ。",
    },
    {
      title: "ういてくる脂肪の細胞",
      body: "1960年代のはじめ、酵素で脂肪の細胞をとり出すと、上にういてくることを見つけ、そこから研究が進んだ。",
    },
  ],
  impact: {
    lead: "G たんぱく質の発見は、細胞が知らせを受けとるしくみの理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "知らせを伝える3つの部品",
        value: "1970年ごろ",
        note: "受けとる、伝える、強める、の3つの部品と、GTP の役わりを示した。",
        source: {
          label: "NobelPrize.org「Martin Rodbell – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1994/rodbell/facts/",
        },
      },
      {
        label: "脂肪の細胞の研究",
        value: "1960年代",
        note: "脂肪の細胞で、ホルモンのはたらきを調べた。",
        source: {
          label: "NobelPrize.org「Martin Rodbell – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1994/rodbell/biographical/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "アルフレッド・ギルマン（同じ年に受賞）", href: "/learn/nobel/agilman" },
    { label: "クリスチャン・アンフィンセン（研究室で研究した）", href: "/learn/nobel/anfinsen" },
    { label: "アール・サザーランド（サイクリック AMP）", href: "/learn/nobel/sutherland" },
    { label: "高校理科（生物・神経とホルモン）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1994年10月10日）」",
      url: "https://www.nobelprize.org/prizes/medicine/1994/press-release/",
    },
    {
      label: "NobelPrize.org「Martin Rodbell – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1994/rodbell/facts/",
    },
    {
      label: "NobelPrize.org「Martin Rodbell – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1994/rodbell/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
