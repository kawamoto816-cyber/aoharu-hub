import type { NobelLaureate } from "../types";

// ゲオルク・フォン・ベケシー（1961年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1961年の summary）で確かめた（2026-12-06）。
// 「進行波」「基底膜」ということばは読んだページにないので使わない。
// 人の耳の骨を手に入れた話と、ハトを使った話は書かない。戦争のことは書かない。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const BEKESY: NobelLaureate = {
  id: "bekesy",
  group: "world",
  name: "ゲオルク・フォン・ベケシー",
  reading: "げおるく・ふぉん・べけしー",
  nameEn: "Georg von Békésy",
  year: 1961,
  field: "medicine",
  share: 1,
  motivationEn:
    "for his discoveries of the physical mechanism of stimulation within the cochlea",
  motivationJa:
    "耳のうずまき管（蝸牛）の中で、刺激が伝わる物理的なしくみの発見に対して（単独受賞）",
  living: false,
  hitokoto:
    "電話の研究所で働きながら耳を調べ、耳のおくの「うずまき管」の中で、音がどのように振動として伝わるかを明らかにした物理学者。",
  data: [
    ["生まれ", "1899年6月3日、ハンガリーのブダペスト"],
    ["亡くなった日", "1972年6月13日"],
    ["受賞", "1961年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "ハーバード大学（アメリカ）"],
    ["学び", "スイスのベルン大学で化学、1923年 ブダペスト大学で物理学の博士"],
    [
      "しごと",
      "1946年まで ハンガリーの郵便局の研究所（電話の研究）、1939〜1946年 ブダペスト大学の教授、1947年 ハーバード大学",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "わたしたちが音を聞けるのは、まわりの音の波が、耳の中で膜や骨の振動に変わり、さらに電気の信号になって脳に伝わるからだ。けれども、耳のおくのうずまき管の中で何が起きているのかは、くわしくわかっていなかった。",
      fig: "bekesy-ear",
    },
    {
      title: "どう考えたか",
      body: "ベケシーは、電話で声を遠くに伝える研究をしていた。耳も「声を伝えるしくみ」の大事な部品だと考え、耳を調べはじめた。けんび鏡と、続けてとった写真で、膜の振動を調べた。",
      fig: "bekesy-microscope",
    },
    {
      title: "どう確かめられたか",
      body: "1940年から1960年代にかけての研究で、うずまき管の中で起きることを明らかにした。受容器の電気の変化もはかった。",
      fig: "bekesy-cochlea",
    },
  ],
  stories: [
    {
      title: "ヤスリの練習",
      body: "休みの日には、いろいろな工房で、手をいためずに長い時間ヤスリを使う練習をした。",
    },
    {
      title: "電話の研究所で",
      body: "ブダペストの郵便局の研究所で、長い距離の電話のしくみを研究した。研究所のなかよく熱心なふんいきのおかげで、耳の研究に時間をかけることができた。",
    },
    {
      title: "患者が自分で使う検査の機械",
      body: "1946年にスウェーデンにわたり、患者が自分で操作する新しい聴力検査の機械（オージオメーター）をつくった。1947年からはアメリカのハーバード大学で研究した。",
    },
  ],
  impact: {
    lead: "音が耳のおくでどう伝わるかを、物理のしくみとして明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "うずまき管の研究",
        value: "1940〜1960年代",
        note: "けんび鏡と続けてとった写真で、膜の振動を調べた。",
        source: {
          label: "NobelPrize.org「Georg von Békésy – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1961/bekesy/facts/",
        },
      },
      {
        label: "聴力検査の機械",
        value: "1946年ごろ",
        note: "患者が自分で操作するオージオメーターをつくった。",
        source: {
          label: "NobelPrize.org「Georg von Békésy – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1961/bekesy/biographical/",
        },
      },
    ],
    moneyNote:
      "耳のしくみの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（音の性質・耳のしくみ）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・感覚器官）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1961」",
      url: "https://www.nobelprize.org/prizes/medicine/1961/summary/",
    },
    {
      label: "NobelPrize.org「Georg von Békésy – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1961/bekesy/facts/",
    },
    {
      label: "NobelPrize.org「Georg von Békésy – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1961/bekesy/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
