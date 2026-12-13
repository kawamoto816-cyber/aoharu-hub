import type { NobelLaureate } from "../types";

// ポール・ラウターバー（2003年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2003年 生理学・医学賞の press release、ポール・ラウターバーの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const LAUTERBUR: NobelLaureate = {
  id: "lauterbur",
  group: "world",
  name: "ポール・ラウターバー",
  reading: "ぽーる・らうたーばー",
  nameEn: "Paul C. Lauterbur",
  year: 2003,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries concerning magnetic resonance imaging",
  motivationJa:
    "磁気共鳴画像（MRI）についての発見に対して（ピーター・マンスフィールドと2分の1ずつ）",
  living: false,
  hitokoto:
    "磁場の強さに場所によって差をつけて、核磁気共鳴の信号から画像をつくる方法を示した化学者。10代のころはイモムシを育ててチョウやガにした。",
  data: [
    ["生まれ", "1929年5月6日、アメリカのオハイオ州シドニー"],
    ["亡くなった日", "2007年3月27日、アメリカのイリノイ州アーバナ"],
    ["受賞", "2003年 ノーベル生理学・医学賞（マンスフィールドと2分の1ずつ）"],
    ["受賞のときの所属", "イリノイ大学（アメリカのアーバナ）"],
    ["学び", "ケース工科大学（化学）、ピッツバーグ大学の大学院"],
    ["しごと", "メロン研究所、ニューヨーク州立大学ストーニーブルック校、1985年からイリノイ大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "水素の原子核は、強い磁石の中で小さな方位磁針のようにふるまう。電波を当ててたおすと、もとにもどるときに弱い信号を出す（核磁気共鳴、1946年に示された）。",
      fig: "mri-compass",
    },
    {
      title: "どう考えたか",
      body: "1970年代のはじめ、ラウターバーは、磁場の強さに場所によって差（勾配）をつけると、信号から2次元の画像をつくれることを示した。マンスフィールドは、この信号をすばやく計算して画像にする方法を開発した。",
      fig: "mri-gradient",
    },
    {
      title: "どう確かめられたか",
      body: "およそ10年後、MRI（磁気共鳴画像）は病院で使われはじめた。ノーベル財団の発表は、脳や脊髄の検査、がんの広がりの診断、手術の計画などに使われ、2002年には年に約6000万回の検査が行われたと書いている。",
      fig: "mri-use",
    },
  ],
  stories: [
    {
      title: "チェスのチャンピオンに勝つ",
      body: "高校1年でチェスをはじめ、上級生の町のチャンピオンたちに勝った。",
    },
    {
      title: "イモムシを育てる",
      body: "10代のころ、ヘビやカメ、イモムシをあつめ、イモムシをチョウやガに育てた。",
    },
    {
      title: "理科クラブの実験",
      body: "先生が、理科クラブの仲間と学校の実験室で実験できるようにしてくれた。",
    },
  ],
  impact: {
    lead: "MRI は、体を切らずに中のようすを見る大切な検査になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "勾配で画像をつくる",
        value: "1970年代はじめ",
        note: "磁場の強さに差をつけて、2次元の画像をつくれることを示した。",
        source: {
          label: "NobelPrize.org「Press release（2003年10月6日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2003/press-release/",
        },
      },
      {
        label: "MRI の検査",
        value: "2002年",
        note: "年に約6000万回の MRI 検査が行われた。",
        source: {
          label: "NobelPrize.org「Press release（2003年10月6日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2003/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ピーター・マンスフィールド（同じ年に受賞）", href: "/learn/nobel/mansfield" },
    { label: "フェリックス・ブロッホ（核磁気共鳴）", href: "/learn/nobel/bloch" },
    { label: "エドワード・パーセル（核磁気共鳴）", href: "/learn/nobel/purcell" },
    { label: "高校理科（物理・電気と磁気）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2003年10月6日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2003/press-release/",
    },
    {
      label: "NobelPrize.org「Paul C. Lauterbur – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2003/lauterbur/facts/",
    },
    {
      label: "NobelPrize.org「Paul C. Lauterbur – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2003/lauterbur/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
