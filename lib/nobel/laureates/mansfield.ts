import type { NobelLaureate } from "../types";

// ピーター・マンスフィールド（2003年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2003年 生理学・医学賞の press release、ピーター・マンスフィールドの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const MANSFIELD: NobelLaureate = {
  id: "mansfield",
  group: "world",
  name: "ピーター・マンスフィールド",
  reading: "ぴーたー・まんすふぃーるど",
  nameEn: "Peter Mansfield",
  year: 2003,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries concerning magnetic resonance imaging",
  motivationJa:
    "磁気共鳴画像（MRI）についての発見に対して（ポール・ラウターバーと2分の1ずつ）",
  living: false,
  hitokoto:
    "核磁気共鳴の信号をすばやく画像にする方法を開発したイギリスの物理学者。15歳で学校を出て働き、のちに大学で学んだ。",
  data: [
    ["生まれ", "1933年10月9日、イギリスのロンドン"],
    ["亡くなった日", "2017年2月8日"],
    ["受賞", "2003年 ノーベル生理学・医学賞（ラウターバーと2分の1ずつ）"],
    ["受賞のときの所属", "ノッティンガム大学（イギリス）"],
    ["学び", "15歳で学校を出て働く、1956年からロンドン大学クイーン・メアリー・カレッジ、博士"],
    ["しごと", "ロケットの研究所、1962〜64年 イリノイ大学、1964年からノッティンガム大学"],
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
      title: "ロケットが大すき",
      body: "子どものころからロケットに興味があり、それが最初の仕事につながった。",
    },
    {
      title: "地球の磁場をはかる",
      body: "大学生のとき、持ち運べる NMR の装置をつくって、地球の磁場をはかった。",
    },
    {
      title: "まぶたがシャリシャリ",
      body: "アメリカのイリノイで、マイナス20度ほどの朝に歩いていると、まばたきでまぶたがシャリシャリ音をたてた。",
    },
  ],
  impact: {
    lead: "MRI は、体を切らずに中のようすを見る大切な検査になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "すばやい画像化",
        value: "1970年代はじめ",
        note: "信号をすばやく計算して画像にする方法を開発した。",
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
    { label: "ポール・ラウターバー（同じ年に受賞）", href: "/learn/nobel/lauterbur" },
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
      label: "NobelPrize.org「Peter Mansfield – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2003/mansfield/facts/",
    },
    {
      label: "NobelPrize.org「Peter Mansfield – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2003/mansfield/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
