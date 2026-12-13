import type { NobelLaureate } from "../types";

// クロード・コーエン＝タヌージ（1997年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1997年 物理学賞の press release、クロード・コーエン＝タヌージの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const COHENTANNOUDJI: NobelLaureate = {
  id: "cohentannoudji",
  group: "world",
  name: "クロード・コーエン＝タヌージ",
  reading: "くろーど・こーえん＝たぬーじ",
  nameEn: "Claude Cohen-Tannoudji",
  year: 1997,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for development of methods to cool and trap atoms with laser light",
  motivationJa:
    "レーザーの光で原子を冷やしてとじこめる方法を開発したことに対して（スティーブン・チュー、ウィリアム・フィリップスと3人で受賞）",
  living: true,
  hitokoto:
    "光と原子のはたらき合いの理論を深め、原子をさらに冷やすしくみを明らかにしたフランスの物理学者。",
  data: [
    ["生まれ", "1933年4月1日、アルジェリアのコンスタンティーヌ"],
    ["受賞", "1997年 ノーベル物理学賞（チュー、フィリップスと3分の1ずつ）"],
    ["受賞のときの所属", "コレージュ・ド・フランス、高等師範学校（フランスのパリ）"],
    ["学び", "アルジェの学校、1953〜57年 パリの高等師範学校（カストレールのもとで研究）、1962年 博士"],
    ["しごと", "1973年からコレージュ・ド・フランスの教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ふつうの温度の空気の中では、原子は時速約4000キロメートルというとても速さで動きまわっている。原子をくわしく調べるには、動きをおそくする、つまりとても冷やす必要があった。",
      fig: "cool-fast",
    },
    {
      title: "どう考えたか",
      body: "コーエン＝タヌージのグループは、光と原子のはたらき合いを理論で深め、原子を絶対零度より100万分の1度の約5分の1（0.18マイクロケルビン）まで冷やした。",
      fig: "cool-laser",
    },
    {
      title: "どう確かめられたか",
      body: "こうして原子は、絶対零度より100万分の1度ほどまで冷やされた。ノーベル財団の発表は、宇宙の航行などに使うさらに正確な原子時計や、重力をとても正確にはかる装置などに役立つと書いている。",
      fig: "cool-use",
    },
  ],
  stories: [
    {
      title: "パリへ",
      body: "1953年、アルジェからパリへうつり、高等師範学校で学んだ。",
    },
    {
      title: "手で平均をとる",
      body: "1955年、カストレール先生の研究室では、計器で1点ずつはかり、同じ曲線を5回はかって手で平均をとっていた。",
    },
    {
      title: "クリスマスイブの実験",
      body: "1960年のクリスマスイブ、研究室で、光が原子のエネルギーを少しずらす現象の最初の証拠をつかんだ。",
    },
  ],
  impact: {
    lead: "レーザーで原子を冷やす方法は、原子をくわしく調べる新しい道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "レーザー冷却",
        value: "1980年代",
        note: "レーザーの光で原子を冷やし、とじこめる方法を開発した。",
        source: {
          label: "NobelPrize.org「Claude Cohen-Tannoudji – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1997/cohen-tannoudji/facts/",
        },
      },
      {
        label: "0.18マイクロケルビン",
        value: "1990年代",
        note: "原子を絶対零度より100万分の1度の約5分の1まで冷やした。",
        source: {
          label: "NobelPrize.org「Press release（1997年10月15日）」",
          url: "https://www.nobelprize.org/prizes/physics/1997/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "スティーブン・チュー（同じ年に受賞）", href: "/learn/nobel/schu" },
    { label: "ウィリアム・フィリップス（同じ年に受賞）", href: "/learn/nobel/wdphillips" },
    { label: "アルフレッド・カストレール（研究の先生）", href: "/learn/nobel/kastler" },
    { label: "高校理科（物理・原子と光）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1997年10月15日）」",
      url: "https://www.nobelprize.org/prizes/physics/1997/press-release/",
    },
    {
      label: "NobelPrize.org「Claude Cohen-Tannoudji – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1997/cohen-tannoudji/facts/",
    },
    {
      label: "NobelPrize.org「Claude Cohen-Tannoudji – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1997/cohen-tannoudji/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
