import type { NobelLaureate } from "../types";

// アーサー・ショーロー（1981年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1981年 物理学賞の summary、press release、ショーローの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const SCHAWLOW: NobelLaureate = {
  id: "schawlow",
  group: "world",
  name: "アーサー・ショーロー",
  reading: "あーさー・しょーろー",
  nameEn: "Arthur L. Schawlow",
  year: 1981,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for their contribution to the development of laser spectroscopy",
  motivationJa:
    "レーザー分光学の発展に貢献したことに対して（ニコラス・ブルームバーゲンと4分の1ずつ。カイ・シーグバーンが2分の1）",
  living: false,
  hitokoto:
    "タウンズといっしょにレーザーの考え方を発表し、のちにレーザーの光で原子のエネルギーをとても正確にはかった人。ジャズのレコードが大すき。",
  data: [
    ["生まれ", "1921年5月5日、アメリカのニューヨーク州マウントバーノン"],
    ["亡くなった日", "1999年4月28日、アメリカのカリフォルニア州パロアルト"],
    ["受賞", "1981年 ノーベル物理学賞（ブルームバーゲンと4分の1ずつ）"],
    ["受賞のときの所属", "スタンフォード大学（アメリカ）"],
    ["学び", "トロント大学（数学と物理学、1941年 卒業）、のちに同じ大学で大学院"],
    [
      "しごと",
      "コロンビア大学でタウンズと研究、1951〜61年 ベル研究所、1961年からスタンフォード大学の教授（1966〜70年 物理学科の長）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子や分子の中の電子は、決まったエネルギーの段（エネルギー準位）にいる。段をうつるときに、決まった色（振動数）の光を出したり吸ったりする。だから光を調べれば、原子や分子のようすがわかる。でも、もっと細かく調べる方法が求められていた。",
      fig: "laserspec-levels",
    },
    {
      title: "どう考えたか",
      body: "1958年、ショーローはタウンズといっしょに、レーザーのもとになる考えを発表した。1960年代には、つよくて波のそろったレーザーの光を使い、原子が動くことでおこる光のずれ（ドップラー効果）をとりのぞいて、エネルギーの段をとても正確にはかった。",
      fig: "laserspec-laser",
    },
    {
      title: "どう確かめられたか",
      body: "レーザー分光学は、原子や分子をとても細かく調べる道具になった。ノーベル財団の発表は、水素の研究で大切な数（リュードベリ定数）が、ずっと正確に決められたことや、自動車のエンジンの燃え方を調べることにも使われていることをあげている。",
      fig: "laserspec-use",
    },
  ],
  stories: [
    {
      title: "図書館の本を読みつくす",
      body: "子どものころから、電気や機械や天文に興味があり、図書館にあるそうした本をほとんど読んだ。",
    },
    {
      title: "ラジオに近いから物理学",
      body: "奨学金を得てトロント大学に入った。物理学を選んだのは、ラジオの技術に近いと思ったからだという。",
    },
    {
      title: "ジャズのレコード",
      body: "昔のジャズのレコードをたくさん持っていて、その音が研究室での考えごとを助けたという。",
    },
  ],
  impact: {
    lead: "レーザー分光学は、原子や分子をとても細かく調べる道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "レーザーの考えを発表",
        value: "1958年",
        note: "タウンズといっしょに、レーザーの研究が始まるもとになった考えを発表した。",
        source: {
          label: "NobelPrize.org「Press release（1981年10月19日）」",
          url: "https://www.nobelprize.org/prizes/physics/1981/press-release/",
        },
      },
      {
        label: "スタンフォード大学",
        value: "1961年から",
        note: "スタンフォード大学で物理学の教授をつとめた。",
        source: {
          label: "NobelPrize.org「Arthur L. Schawlow – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1981/schawlow/biographical/",
        },
      },
    ],
    moneyNote:
      "分光学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "テオドール・ヘンシュ（スタンフォードの教え子）", href: "/learn/nobel/hansch" },
    { label: "ニコラス・ブルームバーゲン（同じ年に受賞）", href: "/learn/nobel/bloembergen" },
    { label: "カイ・シーグバーン（同じ年に受賞）", href: "/learn/nobel/kaisiegbahn" },
    { label: "チャールズ・タウンズ（いっしょに研究した）", href: "/learn/nobel/townes" },
    { label: "高校理科（物理・光と原子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1981」",
      url: "https://www.nobelprize.org/prizes/physics/1981/summary/",
    },
    {
      label: "NobelPrize.org「Press release（1981年10月19日）」",
      url: "https://www.nobelprize.org/prizes/physics/1981/press-release/",
    },
    {
      label: "NobelPrize.org「Arthur L. Schawlow – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1981/schawlow/facts/",
    },
    {
      label: "NobelPrize.org「Arthur L. Schawlow – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1981/schawlow/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
