import type { NobelLaureate } from "../types";

// ニコラス・ブルームバーゲン（1981年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1981年 物理学賞の summary、press release、ブルームバーゲンの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const BLOEMBERGEN: NobelLaureate = {
  id: "bloembergen",
  group: "world",
  name: "ニコラス・ブルームバーゲン",
  reading: "にこらす・ぶるーむばーげん",
  nameEn: "Nicolaas Bloembergen",
  year: 1981,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for their contribution to the development of laser spectroscopy",
  motivationJa:
    "レーザー分光学の発展に貢献したことに対して（アーサー・ショーローと4分の1ずつ。カイ・シーグバーンが2分の1）",
  living: false,
  hitokoto:
    "レーザーの光を使って原子や分子をくわしく調べる方法を広げた人。3つのレーザーの光を組み合わせて、4つ目の光をつくった。",
  data: [
    ["生まれ", "1920年3月11日、オランダのドルドレヒト"],
    ["亡くなった日", "2017年9月5日、アメリカのアリゾナ州トゥーソン"],
    ["受賞", "1981年 ノーベル物理学賞（ショーローと4分の1ずつ）"],
    ["受賞のときの所属", "ハーバード大学（アメリカのケンブリッジ）"],
    [
      "学び",
      "1938年 ユトレヒト大学に入学、1943年 修士にあたる学位、1948年 ライデン大学で博士",
    ],
    [
      "しごと",
      "1945年からハーバード大学（1951年 准教授、1957年 教授）、1990年に退職",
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
      body: "1960年代、ブルームバーゲンは、波がそろっていて1つの波長だけをもつレーザーの光を使い、エネルギーの段をとても正確に調べた。3つのレーザーの光を組み合わせて4つ目の光をつくり、調べられる光のはんいを広げた。",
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
      title: "いちばんむずかしい科目を選ぶ",
      body: "物理と化学をよく教わったのは中学・高校の終わりのころだった。物理学を選んだのは、自分にとっていちばんむずかしい科目だったからだという。",
    },
    {
      title: "スポーツもたくさん",
      body: "カヌー、ヨット、水泳、ボート、スケート、ホッケーなどのスポーツをした。のちにもテニスや山歩き、スキーを楽しんだ。",
    },
    {
      title: "学生のうちに初めての論文",
      body: "ユトレヒト大学の学生のとき、大学院生の研究を手伝い、1940年に初めての論文がのった。",
    },
  ],
  impact: {
    lead: "レーザー分光学は、原子や分子をとても細かく調べる道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "4つ目の光をつくる",
        value: "1960年代",
        note: "3つのレーザーの光を組み合わせて4つ目の光をつくり、調べられる光のはんいを広げた。",
        source: {
          label: "NobelPrize.org「Nicolaas Bloembergen – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1981/bloembergen/facts/",
        },
      },
      {
        label: "ハーバード大学",
        value: "1945〜1990年",
        note: "ハーバード大学で研究し、応用物理学などの教授をつとめた。",
        source: {
          label: "NobelPrize.org「Nicolaas Bloembergen – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1981/bloembergen/biographical/",
        },
      },
    ],
    moneyNote:
      "分光学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "アーサー・ショーロー（同じ年に受賞）", href: "/learn/nobel/schawlow" },
    { label: "カイ・シーグバーン（同じ年に受賞）", href: "/learn/nobel/kaisiegbahn" },
    { label: "チャールズ・タウンズ（メーザーとレーザー）", href: "/learn/nobel/townes" },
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
      label: "NobelPrize.org「Nicolaas Bloembergen – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1981/bloembergen/facts/",
    },
    {
      label: "NobelPrize.org「Nicolaas Bloembergen – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1981/bloembergen/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
