import type { NobelLaureate } from "../types";

// アンドリュー・ファイアー（2006年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2006年 生理学・医学賞の press release、アンドリュー・ファイアーの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const AFIRE: NobelLaureate = {
  id: "afire",
  group: "world",
  name: "アンドリュー・ファイアー",
  reading: "あんどりゅー・ふぁいあー",
  nameEn: "Andrew Z. Fire",
  year: 2006,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discovery of RNA interference - gene silencing by double-stranded RNA",
  motivationJa:
    "RNA 干渉（2本鎖の RNA による遺伝子のはたらきの停止）の発見に対して（クレイグ・メローと2分の1ずつ）",
  living: true,
  hitokoto:
    "メローとともに、2本鎖の RNA が遺伝子のはたらきを止める「RNA 干渉」を発見した科学者。大学では数学を学んだ。",
  data: [
    ["生まれ", "1959年4月27日、アメリカのカリフォルニア州スタンフォード"],
    ["受賞", "2006年 ノーベル生理学・医学賞（メローと2分の1ずつ）"],
    ["受賞のときの所属", "スタンフォード大学医学部（アメリカ）"],
    ["学び", "1978年 カリフォルニア大学バークレー校（数学）、1983年 マサチューセッツ工科大学で生物学の博士"],
    ["しごと", "1983〜86年 イギリスのケンブリッジの分子生物学研究所、1986年からカーネギー研究所（ボルティモア）、2003年からスタンフォード大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "遺伝子の情報は、メッセンジャー RNA にうつされて、たんぱく質がつくられる。1990年ごろ、植物でふしぎなことが観察された。ペチュニアの花の色を濃くしようと遺伝子を入れたら、逆に花が白くなったのだ。",
      fig: "rnai-petunia",
    },
    {
      title: "どう考えたか",
      body: "1998年2月19日、ファイアーとメローは、線虫で、2本鎖の RNA が、同じ情報をもつメッセンジャー RNA をこわし、遺伝子のはたらきを止めることを発表した（RNA 干渉）。",
      fig: "rnai-silence",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、RNA 干渉が、遺伝子のはたらきを調べる研究の道具になり、ウイルス感染や心臓・血管の病気、がんなどの治療への応用が期待されると書いている。",
      fig: "rnai-use",
    },
  ],
  stories: [
    {
      title: "数学から生物へ",
      body: "大学では数学を学び、そのあと大学院で生物学に進んだ。",
    },
  ],
  impact: {
    lead: "RNA 干渉の発見は、遺伝子研究の新しい道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "RNA 干渉",
        value: "1998年",
        note: "2本鎖の RNA が遺伝子のはたらきを止めることを発表した。",
        source: {
          label: "NobelPrize.org「Press release（2006年10月2日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2006/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "クレイグ・メロー（同じ年に受賞）", href: "/learn/nobel/mello" },
    { label: "シドニー・ブレナー（線虫の研究）", href: "/learn/nobel/brenner" },
    { label: "中学理科（遺伝の規則性と遺伝子）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2006年10月2日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2006/press-release/",
    },
    {
      label: "NobelPrize.org「Andrew Z. Fire – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2006/fire/facts/",
    },
    {
      label: "NobelPrize.org「Andrew Z. Fire – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2006/fire/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
