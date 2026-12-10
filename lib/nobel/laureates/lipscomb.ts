import type { NobelLaureate } from "../types";

// ウィリアム・リプスコム（1976年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1976年 化学賞のリプスコムの facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts のことばだけ。戦争、家族のことは書かない。

export const LIPSCOMB: NobelLaureate = {
  id: "lipscomb",
  group: "world",
  name: "ウィリアム・リプスコム",
  reading: "うぃりあむ・りぷすこむ",
  nameEn: "William N. Lipscomb",
  year: 1976,
  field: "chemistry",
  share: 1,
  motivationEn: "for his studies on the structure of boranes illuminating problems of chemical bonding",
  motivationJa: "ボラン（ホウ素と水素の化合物）の構造を研究し、原子どうしの結びつき（化学結合）の問題を明らかにしたことに対して（単独受賞）",
  living: false,
  hitokoto:
    "ホウ素と水素でできた「ボラン」という物質の形をX線で調べ、計算とあわせて、原子どうしの結びつき方の理解を深めた化学者。クラリネットもふいた。",
  data: [
    ["生まれ", "1919年12月9日、アメリカのオハイオ州クリーブランド"],
    ["亡くなった日", "2011年4月14日、アメリカのマサチューセッツ州ケンブリッジ"],
    ["受賞", "1976年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "ハーバード大学（アメリカ）"],
    ["学び", "ケンタッキー大学、1941年 カリフォルニア工科大学の大学院（ライナス・ポーリングのもとで化学へ）"],
    ["しごと", "1946年 ミネソタ大学、1959年 ハーバード大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ボランは、ホウ素と水素でできた物質で、ほかの物質とはげしく反応し、いろいろな反応をおこすことができる。では、ボランの中で、原子はどのようにつながっているのだろうか。",
      fig: "lipscomb-borane",
    },
    {
      title: "どう考えたか",
      body: "1950年代から、リプスコムはボランが何でできているかを調べ、X線を使う方法で、その形（構造）を地図のように明らかにした。",
      fig: "lipscomb-xray",
    },
    {
      title: "どう確かめられたか",
      body: "さらに、量子力学の計算とあわせて、ボランがいろいろな条件でどう反応するかを予想した。この研究で、分子の中で原子がどう結びつくかの理解が深まった。",
      fig: "lipscomb-bond",
    },
  ],
  stories: [
    {
      title: "ケンタッキーで育つ",
      body: "オハイオ州のクリーブランドで生まれ、1920年にケンタッキー州にうつった。大学を出るまで、レキシントンでくらした。",
    },
    {
      title: "物理から化学へ",
      body: "カリフォルニア工科大学の大学院では、はじめは物理学を学んだ。1942年のはじめに、ライナス・ポーリングにひかれて化学にもどった。",
    },
    {
      title: "テニスとクラリネット",
      body: "テニスと、クラシックの室内楽が好きだった。室内楽では、クラリネットをふいた。",
    },
  ],
  impact: {
    lead: "ボランの構造の研究は、原子どうしの結びつき（化学結合）の理解を深めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ボランの構造の研究",
        value: "1950年代から",
        note: "X線を使う方法と量子力学の計算で、ボランの構造と反応を調べた。",
        source: {
          label: "NobelPrize.org「William N. Lipscomb – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1976/lipscomb/facts/",
        },
      },
      {
        label: "ハーバード大学",
        value: "1959年から",
        note: "ハーバード大学にうつり、のちに酵素の立体的な形の研究も進めた。",
        source: {
          label: "NobelPrize.org「William N. Lipscomb – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1976/lipscomb/biographical/",
        },
      },
    ],
    moneyNote:
      "ボランの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ライナス・ポーリング（大学院で化学にひきもどした）", href: "/learn/nobel/pauling" },
    { label: "高校理科（化学・化学結合）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1976」",
      url: "https://www.nobelprize.org/prizes/chemistry/1976/summary/",
    },
    {
      label: "NobelPrize.org「William N. Lipscomb – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1976/lipscomb/facts/",
    },
    {
      label: "NobelPrize.org「William N. Lipscomb – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1976/lipscomb/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
