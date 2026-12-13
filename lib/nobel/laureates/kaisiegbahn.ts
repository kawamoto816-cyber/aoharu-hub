import type { NobelLaureate } from "../types";

// カイ・シーグバーン（1981年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1981年 物理学賞の summary、press release、カイ・シーグバーンの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// biographical に子どものころの話がほとんどないので、「こぼれ話」は学びとしごとの話だけにした。

export const KAISIEGBAHN: NobelLaureate = {
  id: "kaisiegbahn",
  group: "world",
  name: "カイ・シーグバーン",
  reading: "かい・しーぐばーん",
  nameEn: "Kai M. Siegbahn",
  year: 1981,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for his contribution to the development of high-resolution electron spectroscopy",
  motivationJa:
    "高い分解能の電子分光法の発展に貢献したことに対して（受賞の2分の1。残りはブルームバーゲンとショーロー）",
  living: false,
  hitokoto:
    "物質に光を当てて飛び出した電子のエネルギーをはかり、原子のようすを正確に調べる方法（ESCA）をつくった人。",
  data: [
    ["生まれ", "1918年4月20日、スウェーデンのルンド"],
    ["亡くなった日", "2007年7月20日、スウェーデンのエンゲルホルム"],
    ["受賞", "1981年 ノーベル物理学賞（受賞の2分の1）"],
    ["受賞のときの所属", "ウプサラ大学（スウェーデン）"],
    ["学び", "1936〜42年 ウプサラ大学（物理学、数学、化学）"],
    [
      "しごと",
      "1942〜51年 ノーベル物理学研究所、1951〜54年 ストックホルムの王立工科大学の教授、1954年からウプサラ大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子の中の電子は、決まったエネルギーの段にいる。アインシュタインの考えでは、エネルギーの大きい光が当たると、電子は原子から飛び出す（光電効果）。この電子を使って、原子のようすをもっと正確に調べられないだろうか。",
      fig: "esca-photon",
    },
    {
      title: "どう考えたか",
      body: "1950年代、シーグバーンはなかまといっしょに、とても細かくはかれる装置をつくった。光（X線など）を当てて飛び出した電子のエネルギーをはかり、原子のエネルギーの段をとても正確に決めた。",
      fig: "esca-measure",
    },
    {
      title: "どう確かめられたか",
      body: "電子のエネルギーは、原子がどんな分子や結晶の中にいるかで少しかわる。だから、どの原子があるかだけでなく、まわりのようすもわかる。この方法は ESCA（化学分析のための電子分光法）とよばれ、ものの表面の研究（さびなど）に使われている。",
      fig: "esca-use",
    },
  ],
  stories: [
    {
      title: "ウプサラで学ぶ",
      body: "1936年から42年まで、ウプサラ大学で物理学、数学、化学を学んだ。",
    },
    {
      title: "ノーベル物理学研究所で",
      body: "1942年から51年まで、ストックホルムのノーベル物理学研究所で研究した。",
    },
    {
      title: "ウプサラにもどる",
      body: "1954年に、学んだウプサラ大学の物理学の教授になり、物理学科をまとめた。",
    },
  ],
  impact: {
    lead: "電子分光法は、ものの中の原子のようすを調べる道具として広く使われるようになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "細かくはかれる電子分光法",
        value: "1950年代",
        note: "飛び出した電子のエネルギーをはかり、原子のエネルギーの段を正確に決める方法をつくった。",
        source: {
          label: "NobelPrize.org「Kai M. Siegbahn – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1981/siegbahn/facts/",
        },
      },
      {
        label: "ESCA の使いみち",
        value: "表面の化学",
        note: "ノーベル財団の発表は、触媒やさびなど、ものの表面の化学の研究に使われ、多くの研究所に装置があると書いている。",
        source: {
          label: "NobelPrize.org「Press release（1981年10月19日）」",
          url: "https://www.nobelprize.org/prizes/physics/1981/press-release/",
        },
      },
    ],
    moneyNote:
      "分光学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ニコラス・ブルームバーゲン（同じ年に受賞）", href: "/learn/nobel/bloembergen" },
    { label: "アーサー・ショーロー（同じ年に受賞）", href: "/learn/nobel/schawlow" },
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
      label: "NobelPrize.org「Kai M. Siegbahn – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1981/siegbahn/facts/",
    },
    {
      label: "NobelPrize.org「Kai M. Siegbahn – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1981/siegbahn/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
