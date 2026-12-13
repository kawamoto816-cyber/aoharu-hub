import type { NobelLaureate } from "../types";

// ハーベイ・オルター（2020年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2020年 生理学・医学賞の press release、ハーベイ・オルターの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const HALTER: NobelLaureate = {
  id: "halter",
  group: "world",
  name: "ハーベイ・オルター",
  reading: "はーべい・おるたー",
  nameEn: "Harvey J. Alter",
  year: 2020,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for the discovery of Hepatitis C virus",
  motivationJa:
    "C 型肝炎ウイルスの発見に対して（マイケル・ホートン、チャールズ・ライスと3人で受賞）",
  living: true,
  hitokoto:
    "輸血でうつる、A 型でも B 型でもない肝炎があることを示したアメリカの医学者。子どものころはマンガ本を買うのが楽しみだった。",
  data: [
    ["生まれ", "1935年9月12日、アメリカのニューヨーク"],
    ["受賞", "2020年 ノーベル生理学・医学賞（ホートン、ライスと3分の1ずつ）"],
    ["受賞のときの所属", "アメリカ国立衛生研究所（ベセスダ）"],
    ["学び", "ロチェスター大学、ロチェスター大学医学部"],
    ["しごと", "1961年からアメリカ国立衛生研究所、1969年から同研究所の輸血医学の部門"],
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
      title: "ピンクのボール",
      body: "ピンクのボールをあつめたり、お菓子屋さんでマンガ本を買ったりするのが楽しみだった。",
    },
    {
      title: "肉屋さんになりたい",
      body: "子どものころ、肉屋さんが肉の脂をきれいに切るのを見て、少しのあいだ肉屋さんになりたいと思った。",
    },
  ],
  impact: {
    lead: "C 型肝炎ウイルスの発見は、多くの命を守ることにつながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "未知の病原体",
        value: "1970年代",
        note: "輸血でうつる、未知の病原体があることを示した。",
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
    { label: "マイケル・ホートン（同じ年に受賞）", href: "/learn/nobel/houghton" },
    { label: "チャールズ・ライス（同じ年に受賞）", href: "/learn/nobel/cmrice" },
    { label: "バルーク・ブランバーグ（B 型肝炎ウイルス）", href: "/learn/nobel/blumberg" },
    { label: "中学理科（消化と吸収）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2020年10月5日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2020/press-release/",
    },
    {
      label: "NobelPrize.org「Harvey J. Alter – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2020/alter/facts/",
    },
    {
      label: "NobelPrize.org「Harvey J. Alter – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2020/alter/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
