import type { NobelLaureate } from "../types";

// フレデリック・ライネス（1995年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1995年 物理学賞の press release、フレデリック・ライネスの facts、biographical）で確かめた（2026-12-13）。戦争、核実験、家族のことは書かない。

export const REINES: NobelLaureate = {
  id: "reines",
  group: "world",
  name: "フレデリック・ライネス",
  reading: "ふれでりっく・らいねす",
  nameEn: "Frederick Reines",
  year: 1995,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for the detection of the neutrino",
  motivationJa:
    "ニュートリノを検出したことに対して（受賞の2分の1。残りはパール）",
  living: false,
  hitokoto:
    "あると予想されていたのに見つからなかった、つかまえにくい粒子ニュートリノを、初めて実験でとらえた物理学者。",
  data: [
    ["生まれ", "1918年3月16日、アメリカのニュージャージー州パターソン"],
    ["亡くなった日", "1998年8月26日、アメリカのカリフォルニア州オレンジ"],
    ["受賞", "1995年 ノーベル物理学賞（受賞の2分の1）"],
    ["受賞のときの所属", "カリフォルニア大学アーバイン校（アメリカ）"],
    ["学び", "1939年 スティーブンス工科大学（工学）、1941年 同大学で修士、1944年 ニューヨーク大学で物理学の博士"],
    ["しごと", "1959〜66年 ケース工科大学の物理学科の長、1966年からカリフォルニア大学アーバイン校"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子核の中の中性子が陽子にかわって電子を出すとき、エネルギーの計算が合わなかった。そこで、目に見えない小さな粒子「ニュートリノ」が出ているはずだと考えられた。でも、ほとんど何ともぶつからないので、見つけられなかった。",
      fig: "nuobs-question",
    },
    {
      title: "どう考えたか",
      body: "ライネスとカウワンは、原子炉から出るたくさんのニュートリノを、水のタンクに通して、ごくまれにおきる反応をとらえようとした。1956年、ついにニュートリノ（反ニュートリノ）をとらえた。",
      fig: "nuobs-tank",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、ニュートリノの検出器が、1950年代の半立方メートルほどの水から、1990年代には何千立方メートルにも大きくなり、太陽や星の爆発から来るニュートリノもさがされていると書いている。",
      fig: "nuobs-use",
    },
  ],
  stories: [
    {
      title: "光へのあこがれ",
      body: "子どものころ、たいくつな時間に手を丸めて望遠鏡のようにして夕方の光を見て、光の不思議に気づいた。それから光にずっと心をひかれた。",
    },
    {
      title: "ボーイスカウトとラジオ",
      body: "ボーイスカウトで最高のイーグル・スカウトになり、鉱石ラジオを一からつくった。",
    },
    {
      title: "実験室のかぎ",
      body: "高校の理科の先生が、いつでも使えるように実験室のかぎをくれた。卒業アルバムの夢は「すごい物理学者になること」だった。",
    },
  ],
  impact: {
    lead: "ニュートリノの検出は、目に見えない粒子を調べる研究の道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ニュートリノの検出",
        value: "1956年",
        note: "原子炉のニュートリノを水のタンクでとらえ、ニュートリノがあることを示した。",
        source: {
          label: "NobelPrize.org「Frederick Reines – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1995/reines/biographical/",
        },
      },
      {
        label: "大きくなる検出器",
        value: "何千立方メートル",
        note: "ノーベル財団の発表は、検出器が何千立方メートルの大きさになったと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1995年10月11日）」",
          url: "https://www.nobelprize.org/prizes/physics/1995/press-release/",
        },
      },
    ],
    moneyNote:
      "素粒子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "マーティン・パール（同じ年に受賞）", href: "/learn/nobel/perl" },
    { label: "ヴォルフガング・パウリ（ニュートリノを予言）", href: "/learn/nobel/pauli" },
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1995年10月11日）」",
      url: "https://www.nobelprize.org/prizes/physics/1995/press-release/",
    },
    {
      label: "NobelPrize.org「Frederick Reines – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1995/reines/facts/",
    },
    {
      label: "NobelPrize.org「Frederick Reines – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1995/reines/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
