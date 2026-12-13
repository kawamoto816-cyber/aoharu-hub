import type { NobelLaureate } from "../types";

// チャールズ・ライス（2020年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2020年 生理学・医学賞の press release、チャールズ・ライスの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const CMRICE: NobelLaureate = {
  id: "cmrice",
  group: "world",
  name: "チャールズ・ライス",
  reading: "ちゃーるず・らいす",
  nameEn: "Charles M. Rice",
  year: 2020,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for the discovery of Hepatitis C virus",
  motivationJa:
    "C 型肝炎ウイルスの発見に対して（ハーベイ・オルター、マイケル・ホートンと3人で受賞）",
  living: true,
  hitokoto:
    "C 型肝炎ウイルスだけで肝炎が起こることを確かめたアメリカの科学者。学生のころ、ウニの卵が育つようすに感動した。",
  data: [
    ["生まれ", "1952年8月25日、アメリカのカリフォルニア州サクラメント"],
    ["受賞", "2020年 ノーベル生理学・医学賞（オルター、ホートンと3分の1ずつ）"],
    ["受賞のときの所属", "ロックフェラー大学（アメリカ）"],
    ["学び", "1974年 カリフォルニア大学デービス校（動物学）、1981年 カリフォルニア工科大学で博士"],
    ["しごと", "1986年からワシントン大学医学部（セントルイス）、2001年からロックフェラー大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "血液を通してうつる肝炎には、A 型でも B 型でもないものがあった。肝炎は長くつづくと、肝硬変や肝臓がんになることがある。",
      fig: "hcv-question",
    },
    {
      title: "どう考えたか",
      body: "1970年代、オルターは輸血でうつる未知の病原体があることを示した。1989年、ホートンのチームはそのウイルスの遺伝子をとり出し、C 型肝炎ウイルスと名づけた。1997年、ライスのチームは、このウイルスだけで肝炎が起こることを確かめた。",
      fig: "hcv-found",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、この発見で、とても感度の高い血液検査ができ、世界の多くの地域で輸血による肝炎がほぼなくなり、くすりでこの病気を治せるようになったと書いている。",
      fig: "hcv-cure",
    },
  ],
  stories: [
    {
      title: "生物の試験",
      body: "大学1年の生物の持ち帰り試験がきっかけで、生物をもっと深く学びたくなった。",
    },
    {
      title: "21歳の夏",
      body: "21歳の誕生日を、海の生物の研究所の夏の授業ですごした。",
    },
    {
      title: "ウニの卵",
      body: "ムラサキウニの卵が育っていくようすを顕微鏡で見て、「すばらしい」と感じた。",
    },
  ],
  impact: {
    lead: "C 型肝炎ウイルスの発見は、多くの命を守ることにつながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ウイルスだけで肝炎",
        value: "1997年",
        note: "C 型肝炎ウイルスだけで肝炎が起こることを確かめた。",
        source: {
          label: "NobelPrize.org「Press release（2020年10月5日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2020/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ハーベイ・オルター（同じ年に受賞）", href: "/learn/nobel/halter" },
    { label: "マイケル・ホートン（同じ年に受賞）", href: "/learn/nobel/houghton" },
    { label: "バルーク・ブランバーグ（B 型肝炎ウイルス）", href: "/learn/nobel/blumberg" },
    { label: "中学理科（消化と吸収）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2020年10月5日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2020/press-release/",
    },
    {
      label: "NobelPrize.org「Charles M. Rice – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2020/rice/facts/",
    },
    {
      label: "NobelPrize.org「Charles M. Rice – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2020/rice/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
