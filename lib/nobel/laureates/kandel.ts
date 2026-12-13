import type { NobelLaureate } from "../types";

// エリック・カンデル（2000年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2000年 生理学・医学賞の press release、エリック・カンデルの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const KANDEL: NobelLaureate = {
  id: "kandel",
  group: "world",
  name: "エリック・カンデル",
  reading: "えりっく・かんでる",
  nameEn: "Eric R. Kandel",
  year: 2000,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning signal transduction in the nervous system",
  motivationJa:
    "神経の中で合図が伝わるしくみについての発見に対して（アルビド・カールソン、ポール・グリーンガードと3人で受賞）",
  living: true,
  hitokoto:
    "アメフラシという海の生き物を使って、記憶が神経のつなぎ目（シナプス）の変化としてたくわえられることを示した医学者。",
  data: [
    ["生まれ", "1929年11月7日、オーストリアのウィーン"],
    ["受賞", "2000年 ノーベル生理学・医学賞（カールソン、グリーンガードと3分の1ずつ）"],
    ["受賞のときの所属", "コロンビア大学（アメリカのニューヨーク）"],
    ["学び", "ハーバード大学、1952年からニューヨーク大学医学部"],
    ["しごと", "1957年からアメリカ国立衛生研究所、1974年からコロンビア大学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "神経の細胞どうしは、つなぎ目（シナプス）で、化学物質を使って合図を送り合う。脳の中で、この合図がどのように伝わり、どのように変わるのかは、まだよくわかっていなかった。",
      fig: "syn-question",
    },
    {
      title: "どう考えたか",
      body: "1950年代のおわり、カールソンは、ドーパミンが脳の中で合図を伝える物質であることを見つけた。1960年代のおわりから、グリーンガードは、合図を受けとった細胞の中で、たんぱく質にリン酸がついたりはずれたりして、はたらきが変わることを示した。カンデルは、アメフラシという海の生き物で、記憶がシナプスの変化としてたくわえられることを示した。",
      fig: "syn-signal",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、パーキンソン病ではドーパミンが少なくなっていることがわかり、いまも治療の中心となっているくすり（L-ドーパ）が生まれたと書いている。記憶のしくみの研究は、認知症のくすりの研究につながる可能性がある。",
      fig: "syn-use",
    },
  ],
  stories: [
    {
      title: "夏の化学の授業",
      body: "ハーバード大学の夏に受けた化学の授業が、医学部に入るときの大きな助けになった。",
    },
    {
      title: "ザリガニとロブスター",
      body: "ザリガニやロブスターの神経を調べた論文を読み、小さな生き物で神経を調べることの大切さを学んだ。",
    },
  ],
  impact: {
    lead: "脳の合図のしくみの発見は、脳の病気の理解と治療を進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "アメフラシの記憶",
        value: "1970年",
        note: "アメフラシで、記憶がシナプスの変化としてたくわえられることを示しはじめた。",
        source: {
          label: "NobelPrize.org「Eric R. Kandel – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/2000/kandel/facts/",
        },
      },
      {
        label: "認知症の研究へ",
        value: "現在",
        note: "記憶のしくみの研究は、認知症のくすりの研究につながる可能性がある。",
        source: {
          label: "NobelPrize.org「Press release（2000年10月9日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2000/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "アルビド・カールソン（同じ年に受賞）", href: "/learn/nobel/acarlsson" },
    { label: "ポール・グリーンガード（同じ年に受賞）", href: "/learn/nobel/greengard" },
    { label: "バーナード・カッツ（神経の合図）", href: "/learn/nobel/katz" },
    { label: "中学理科（刺激と反応）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2000年10月9日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2000/press-release/",
    },
    {
      label: "NobelPrize.org「Eric R. Kandel – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2000/kandel/facts/",
    },
    {
      label: "NobelPrize.org「Eric R. Kandel – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2000/kandel/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
