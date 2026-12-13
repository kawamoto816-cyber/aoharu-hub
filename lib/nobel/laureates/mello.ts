import type { NobelLaureate } from "../types";

// クレイグ・メロー（2006年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2006年 生理学・医学賞の press release、クレイグ・メローの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const MELLO: NobelLaureate = {
  id: "mello",
  group: "world",
  name: "クレイグ・メロー",
  reading: "くれいぐ・めろー",
  nameEn: "Craig C. Mello",
  year: 2006,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discovery of RNA interference - gene silencing by double-stranded RNA",
  motivationJa:
    "RNA 干渉（2本鎖の RNA による遺伝子のはたらきの停止）の発見に対して（アンドリュー・ファイアーと2分の1ずつ）",
  living: true,
  hitokoto:
    "ファイアーとともに RNA 干渉を発見した科学者。子どものころは小川で石をひっくり返して小さな生き物をさがした。",
  data: [
    ["生まれ", "1960年10月18日、アメリカのコネチカット州ニューヘイブン"],
    ["受賞", "2006年 ノーベル生理学・医学賞（ファイアーと2分の1ずつ）"],
    ["受賞のときの所属", "マサチューセッツ大学医学部（アメリカのウースター）"],
    ["学び", "ブラウン大学（生化学と分子生物学）、コロラド大学ボルダー校とハーバード大学の大学院"],
    ["しごと", "フレッド・ハッチンソンがん研究センター、1994年からマサチューセッツ大学で自分の研究室"],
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
      title: "小川の探検",
      body: "子どものころ、小川を探検し、石をひっくり返して小さな生き物をさがすのが大すきだった。",
    },
    {
      title: "大きな望遠鏡",
      body: "大学院生のころ、大学の建物の屋上にある大きな望遠鏡を使わせてもらった。",
    },
    {
      title: "1978年の新聞記事",
      body: "細菌に人のインスリンをつくらせたという1978年の新聞記事におどろき、分子生物学の道へ進んだ。",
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
    { label: "アンドリュー・ファイアー（同じ年に受賞）", href: "/learn/nobel/afire" },
    { label: "シドニー・ブレナー（線虫の研究）", href: "/learn/nobel/brenner" },
    { label: "中学理科（遺伝の規則性と遺伝子）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2006年10月2日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2006/press-release/",
    },
    {
      label: "NobelPrize.org「Craig C. Mello – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2006/mello/facts/",
    },
    {
      label: "NobelPrize.org「Craig C. Mello – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2006/mello/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
