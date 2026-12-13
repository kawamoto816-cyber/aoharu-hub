import type { NobelLaureate } from "../types";

// ロジャー・コーンバーグ（2006年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2006年 化学賞の press release、ロジャー・コーンバーグの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const RDKORNBERG: NobelLaureate = {
  id: "rdkornberg",
  group: "world",
  name: "ロジャー・コーンバーグ",
  reading: "ろじゃー・こーんばーぐ",
  nameEn: "Roger D. Kornberg",
  year: 2006,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his studies of the molecular basis of eukaryotic transcription",
  motivationJa:
    "核をもつ細胞で、遺伝子の情報が写しとられる（転写）しくみを分子のレベルで研究したことに対して（単独受賞）",
  living: true,
  hitokoto:
    "DNA の情報が RNA に写しとられるようすを、原子のレベルまで写真のように明らかにしたアメリカの生化学者。",
  data: [
    ["生まれ", "1947年4月24日、アメリカのミズーリ州セントルイス"],
    ["受賞", "2006年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "スタンフォード大学（アメリカ）"],
    ["学び", "ハーバード大学（化学）、1972年 スタンフォード大学で博士"],
    ["しごと", "1972年からイギリスのケンブリッジの分子生物学研究所、1976年からハーバード大学医学部、1978年からスタンフォード大学医学部"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "遺伝子の情報は DNA にある。たんぱく質をつくるには、まず DNA の情報を「メッセンジャー RNA」に写しとる必要がある（転写）。核をもつ細胞で、転写がどのように行われているのかはよくわかっていなかった。",
      fig: "rnap-question",
    },
    {
      title: "どう考えたか",
      body: "コーンバーグは、酵母を使って転写にかかわる分子をとり出し、2000年以降、X 線を使って、DNA から RNA がつくられていくようすを、原子のレベルまで写した立体の像を明らかにした。",
      fig: "rnap-image",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、転写のしくみの理解が、がんや心臓病、炎症などの病気や、幹細胞がいろいろな細胞に分かれていくしくみの理解につながると書いている。",
      fig: "rnap-use",
    },
  ],
  stories: [
    {
      title: "酵母でできた",
      body: "酵母は研究に向かないと思われていたが、大学院生が実験の材料を少しかえる工夫をして成功した。",
    },
    {
      title: "図書館でのよろこび",
      body: "自分が予想した DNA の長さが、図書館で見つけた論文の結果と合っていることを知り、大よろこびした。",
    },
  ],
  impact: {
    lead: "転写のしくみの解明は、生命の基本を理解する大きな一歩になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "転写の立体像",
        value: "2000年以降",
        note: "DNA から RNA がつくられるようすを原子のレベルで明らかにした。",
        source: {
          label: "NobelPrize.org「Press release（2006年10月4日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2006/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "アーロン・クルーグ（ケンブリッジの研究所）", href: "/learn/nobel/klug" },
    { label: "中学理科（遺伝の規則性と遺伝子）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2006年10月4日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2006/press-release/",
    },
    {
      label: "NobelPrize.org「Roger D. Kornberg – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2006/kornberg/facts/",
    },
    {
      label: "NobelPrize.org「Roger D. Kornberg – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2006/kornberg/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
