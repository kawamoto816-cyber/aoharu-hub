import type { NobelLaureate } from "../types";

// ブライアン・シュミット（2011年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2011年 物理学賞の press release、ブライアン・シュミットの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// biographical に本人の文章がないため、エピソードは press release と facts に書かれている研究のできごとからえらんだ。

export const BSCHMIDT: NobelLaureate = {
  id: "bschmidt",
  group: "world",
  name: "ブライアン・シュミット",
  reading: "ぶらいあん・しゅみっと",
  nameEn: "Brian P. Schmidt",
  year: 2011,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for the discovery of the accelerating expansion of the Universe through observations of distant supernovae",
  motivationJa:
    "遠くの超新星の観測から、宇宙の膨張が加速していることを発見したことに対して（アダム・リースと4分の1ずつ。残りの2分の1はパールマッター）",
  living: true,
  hitokoto:
    "もう1つのチームを率いて、宇宙の膨張が速くなっていることを発見した物理学者。アメリカで生まれ、オーストラリアで研究している。",
  data: [
    ["生まれ", "1967年2月24日、アメリカのモンタナ州ミズーラ"],
    ["受賞", "2011年 ノーベル物理学賞（リースと4分の1ずつ）"],
    ["受賞のときの所属", "オーストラリア国立大学"],
    ["学び", "1993年 ハーバード大学で博士"],
    ["しごと", "1994年からオーストラリア、オーストラリア国立大学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "宇宙は大きくなりつづけている（膨張している）。重力のはたらきで、その広がる速さはだんだんおそくなっていると考えられていた。",
      fig: "accel-expand",
    },
    {
      title: "どう考えたか",
      body: "パールマッターのチーム（1988年から）とシュミットのチーム（1994年の終わりから）は、遠くの星の大爆発（Ia型超新星）を調べた。この超新星は、銀河まるごとと同じくらい明るく光る。遠くの超新星は、予想より暗かった。",
      fig: "accel-sn",
    },
    {
      title: "どう確かめられたか",
      body: "1998年、2つのチームは、宇宙の膨張がおそくなるどころか、速くなっていると発表した。ノーベル財団の発表は、その原因と考えられる「ダークエネルギー」が宇宙の約4分の3をしめると書いている。",
      fig: "accel-dark",
    },
  ],
  stories: [
    {
      title: "チームを率いる",
      body: "1994年の終わりから、遠くの超新星を調べるもう1つのチームを率いた。",
    },
    {
      title: "オーストラリアへ",
      body: "1994年にオーストラリアへうつり、研究をつづけた。",
    },
  ],
  impact: {
    lead: "宇宙の加速膨張の発見は、宇宙の見方を大きく変えました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "宇宙の加速膨張",
        value: "1998年",
        note: "遠くの超新星の観測から、宇宙の膨張が速くなっていることを発表した。",
        source: {
          label: "NobelPrize.org「Press release（2011年10月4日）」",
          url: "https://www.nobelprize.org/prizes/physics/2011/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ソール・パールマッター（同じ年に受賞）", href: "/learn/nobel/perlmutter" },
    { label: "アダム・リース（同じ年に受賞）", href: "/learn/nobel/riess" },
    { label: "アルベルト・アインシュタイン（重力の理論）", href: "/learn/nobel/einstein" },
    { label: "中学理科（地球と宇宙）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2011年10月4日）」",
      url: "https://www.nobelprize.org/prizes/physics/2011/press-release/",
    },
    {
      label: "NobelPrize.org「Brian P. Schmidt – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2011/schmidt/facts/",
    },
    {
      label: "NobelPrize.org「Brian P. Schmidt – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2011/schmidt/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
