import type { NobelLaureate } from "../types";

// アルビド・カールソン（2000年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2000年 生理学・医学賞の press release、アルビド・カールソンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const ACARLSSON: NobelLaureate = {
  id: "acarlsson",
  group: "world",
  name: "アルビド・カールソン",
  reading: "あるびど・かーるそん",
  nameEn: "Arvid Carlsson",
  year: 2000,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning signal transduction in the nervous system",
  motivationJa:
    "神経の中で合図が伝わるしくみについての発見に対して（ポール・グリーンガード、エリック・カンデルと3人で受賞）",
  living: false,
  hitokoto:
    "ドーパミンが脳の中で合図を伝える物質であることを見つけ、パーキンソン病の治療につなげたスウェーデンの薬理学者。",
  data: [
    ["生まれ", "1923年1月25日、スウェーデンのウプサラ"],
    ["亡くなった日", "2018年6月29日、スウェーデンのヨーテボリ"],
    ["受賞", "2000年 ノーベル生理学・医学賞（グリーンガード、カンデルと3分の1ずつ）"],
    ["受賞のときの所属", "ヨーテボリ大学（スウェーデン）"],
    ["学び", "1941年からルンド大学で医学"],
    ["しごと", "1944年から薬理学の研究、1959年からヨーテボリ大学の薬理学の教授"],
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
      title: "骨とカルシウム",
      body: "若いころ、目印をつけたカルシウムを使って、骨がカルシウムを取りこんだり失ったりするしくみを調べた。",
    },
  ],
  impact: {
    lead: "脳の合図のしくみの発見は、脳の病気の理解と治療を進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ドーパミン",
        value: "1950年代のおわり",
        note: "ドーパミンが脳の中で合図を伝える物質であることを見つけた。",
        source: {
          label: "NobelPrize.org「Press release（2000年10月9日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2000/press-release/",
        },
      },
      {
        label: "パーキンソン病のくすり",
        value: "現在",
        note: "L-ドーパは、いまもパーキンソン病の治療の中心になっている。",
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
    { label: "ポール・グリーンガード（同じ年に受賞）", href: "/learn/nobel/greengard" },
    { label: "エリック・カンデル（同じ年に受賞）", href: "/learn/nobel/kandel" },
    { label: "バーナード・カッツ（神経の合図）", href: "/learn/nobel/katz" },
    { label: "中学理科（刺激と反応）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2000年10月9日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2000/press-release/",
    },
    {
      label: "NobelPrize.org「Arvid Carlsson – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2000/carlsson/facts/",
    },
    {
      label: "NobelPrize.org「Arvid Carlsson – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2000/carlsson/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
