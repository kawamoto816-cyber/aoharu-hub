import type { NobelLaureate } from "../types";

// ジェニファー・ダウドナ（2020年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（ジェニファー・ダウドナの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// 化学賞の press release とシャルパンティエの biographical は読めなかったため、ダウドナの facts と biographical で確かめた。シャルパンティエのページは保留している。

export const DOUDNA: NobelLaureate = {
  id: "doudna",
  group: "world",
  name: "ジェニファー・ダウドナ",
  reading: "じぇにふぁー・だうどな",
  nameEn: "Jennifer A. Doudna",
  year: 2020,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for the development of a method for genome editing",
  motivationJa:
    "ゲノム編集の方法を開発したことに対して（エマニュエル・シャルパンティエと2分の1ずつ）",
  living: true,
  hitokoto:
    "シャルパンティエとともに、遺伝子を正確に切りかえる「遺伝子のはさみ」CRISPR/Cas9 を開発したアメリカの化学者。ハワイで育った。",
  data: [
    ["生まれ", "1964年2月19日、アメリカのワシントン"],
    ["受賞", "2020年 ノーベル化学賞（シャルパンティエと2分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア大学バークレー校（アメリカ）"],
    ["学び", "1985年 ポモナ大学（化学）、1989年 ハーバード大学で博士（ショスタクのもとで）"],
    ["しごと", "1991年からコロラド大学ボルダー校でチェックのもとで研究、1994年からイェール大学、2002年からカリフォルニア大学バークレー校"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "細菌は、ウイルスから身を守るために、侵入した DNA を切る「CRISPR（クリスパー）」というしくみをもっている。",
      fig: "crispr-bact",
    },
    {
      title: "どう考えたか",
      body: "2012年、ダウドナとシャルパンティエは、このしくみを単純にして、好きな DNA の場所を切れる「遺伝子のはさみ」（CRISPR/Cas9）にした。論文は2012年8月17日に発表された。",
      fig: "crispr-scissors",
    },
    {
      title: "どう確かめられたか",
      body: "この方法で、遺伝子をとても正確に書きかえられるようになった。新しい科学の発見や、よりよい作物、がんや遺伝する病気の治療の研究に使われている。",
      fig: "crispr-use",
    },
  ],
  stories: [
    {
      title: "DNA の本",
      body: "小学6年のとき、DNA の二重らせんの本を読んで夢中になった。",
    },
    {
      title: "溶岩のほら穴",
      body: "ハワイ島で育ち、自然の中を歩いたり、溶岩でできたほら穴を探検したりした。",
    },
    {
      title: "大きな焼き型で",
      body: "1984年、学生のとき、土の細菌をペトリ皿ではなく大きなケーキの焼き型で育て、科学の雑誌に初めて名前がのった。",
    },
  ],
  impact: {
    lead: "遺伝子のはさみは、生命科学に大きな変化をもたらしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "CRISPR/Cas9",
        value: "2012年",
        note: "好きな DNA の場所を切れる「遺伝子のはさみ」を開発した。",
        source: {
          label: "NobelPrize.org「Jennifer A. Doudna – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/2020/doudna/biographical/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジャック・ショスタク（研究の先生）", href: "/learn/nobel/szostak" },
    { label: "トーマス・チェック（研究の先生）", href: "/learn/nobel/cech" },
    { label: "中学理科（遺伝の規則性と遺伝子）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Jennifer A. Doudna – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2020/doudna/facts/",
    },
    {
      label: "NobelPrize.org「Jennifer A. Doudna – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2020/doudna/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
