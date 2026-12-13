import type { NobelLaureate } from "../types";

// ポール・グリーンガード（2000年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2000年 生理学・医学賞の press release、ポール・グリーンガードの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const GREENGARD: NobelLaureate = {
  id: "greengard",
  group: "world",
  name: "ポール・グリーンガード",
  reading: "ぽーる・ぐりーんがーど",
  nameEn: "Paul Greengard",
  year: 2000,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning signal transduction in the nervous system",
  motivationJa:
    "神経の中で合図が伝わるしくみについての発見に対して（アルビド・カールソン、エリック・カンデルと3人で受賞）",
  living: false,
  hitokoto:
    "神経の合図を受けとった細胞の中で、たんぱく質のはたらきがどう変わるのかを明らかにした科学者。数学と物理から研究をはじめた。",
  data: [
    ["生まれ", "1925年12月11日、アメリカのニューヨーク"],
    ["亡くなった日", "2019年4月13日、アメリカのニューヨーク"],
    ["受賞", "2000年 ノーベル生理学・医学賞（カールソン、カンデルと3分の1ずつ）"],
    ["受賞のときの所属", "ロックフェラー大学（アメリカのニューヨーク）"],
    ["学び", "1948年 ハミルトン大学（数学と物理学）、1953年 ジョンズ・ホプキンス大学で博士"],
    ["しごと", "ロンドン、ケンブリッジ、アムステルダムで研究、1967年まで製薬会社、イェール大学の教授を15年、1983年からロックフェラー大学"],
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
      title: "講演に心をうごかされて",
      body: "神経の電気のしくみについての講演を聞き、物理と生化学を組み合わせた研究をしようと決めた。",
    },
    {
      title: "寒い家",
      body: "しばらくイギリスで研究したが、暖房のない寒い家もあって、アメリカにもどった。",
    },
    {
      title: "研究室ごと引っこし",
      body: "先生が別の大学の学長になったとき、研究グループのみんなでいっしょにうつった。",
    },
  ],
  impact: {
    lead: "脳の合図のしくみの発見は、脳の病気の理解と治療を進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "たんぱく質のリン酸化",
        value: "1960年代のおわりから",
        note: "合図を受けた細胞の中で、たんぱく質にリン酸がついたりはずれたりすることを示した。",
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
      label: "NobelPrize.org「Paul Greengard – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2000/greengard/facts/",
    },
    {
      label: "NobelPrize.org「Paul Greengard – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2000/greengard/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
