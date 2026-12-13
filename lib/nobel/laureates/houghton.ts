import type { NobelLaureate } from "../types";

// マイケル・ホートン（2020年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2020年 生理学・医学賞の press release、マイケル・ホートンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// 生まれた年は facts の1949年にした。biographical には1951年と書かれており、資料によってちがう。

export const HOUGHTON: NobelLaureate = {
  id: "houghton",
  group: "world",
  name: "マイケル・ホートン",
  reading: "まいける・ほーとん",
  nameEn: "Michael Houghton",
  year: 2020,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for the discovery of Hepatitis C virus",
  motivationJa:
    "C 型肝炎ウイルスの発見に対して（ハーベイ・オルター、チャールズ・ライスと3人で受賞）",
  living: true,
  hitokoto:
    "C 型肝炎ウイルスの遺伝子をとり出したイギリス生まれの科学者。17歳のときパスツールの本を読んで心をうごかされた。",
  data: [
    ["生まれ", "1949年、イギリス"],
    ["受賞", "2020年 ノーベル生理学・医学賞（オルター、ライスと3分の1ずつ）"],
    ["受賞のときの所属", "アルバータ大学（カナダのエドモントン）"],
    ["学び", "1972年 イースト・アングリア大学（生物科学）、1977年 ロンドン大学キングス・カレッジで生化学の博士"],
    ["しごと", "1977〜82年 製薬会社の研究所、1982〜2000年 カイロン社、2010年からアルバータ大学"],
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
      title: "パスツールにあこがれて",
      body: "17歳のとき、パスツールについて読んで心をうごかされた。日曜の朝早く、DNA の二重らせんのテレビ番組も見た。",
    },
    {
      title: "クリケットとスカッシュ",
      body: "大学では、クリケットとスカッシュのチームでプレーした。",
    },
  ],
  impact: {
    lead: "C 型肝炎ウイルスの発見は、多くの命を守ることにつながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "C 型肝炎ウイルス",
        value: "1989年",
        note: "ウイルスの遺伝子をとり出し、C 型肝炎ウイルスと名づけた。",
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
      label: "NobelPrize.org「Michael Houghton – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2020/houghton/facts/",
    },
    {
      label: "NobelPrize.org「Michael Houghton – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2020/houghton/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
