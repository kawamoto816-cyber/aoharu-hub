import type { NobelLaureate } from "../types";

// アーサー・アシュキン（2018年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2018年 物理学賞の press release、アーサー・アシュキンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const ASHKIN: NobelLaureate = {
  id: "ashkin",
  group: "world",
  name: "アーサー・アシュキン",
  reading: "あーさー・あしゅきん",
  nameEn: "Arthur Ashkin",
  year: 2018,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for the optical tweezers and their application to biological systems",
  motivationJa:
    "光ピンセットと、その生物への応用に対して（受賞の2分の1。残りはムールーとストリックランド）",
  living: false,
  hitokoto:
    "レーザーの光で小さなつぶや細菌をつかむ「光ピンセット」を開発した物理学者。96歳での受賞は、当時最高齢だった。",
  data: [
    ["生まれ", "1922年9月2日、アメリカのニューヨーク"],
    ["亡くなった日", "2020年9月21日、アメリカのニュージャージー州ラムソン"],
    ["受賞", "2018年 ノーベル物理学賞（受賞の2分の1）"],
    ["受賞のときの所属", "ベル研究所（アメリカ）"],
    ["学び", "1940年 コロンビア大学に入学、1952年 コーネル大学で博士"],
    ["しごと", "ベル研究所でずっと研究"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "レーザーの光は、とても小さなものを動かしたり、とても強い光をつくったりする道具になる。でも、生きた細胞をこわさずにつかんだり、光を強くしすぎて装置をこわさずに強いパルスをつくったりするのはむずかしかった。",
      fig: "laser-tools",
    },
    {
      title: "どう考えたか",
      body: "アシュキンは、レーザーの光で小さなつぶを光の中心に引きよせてつかむ「光ピンセット」を開発し、1987年には生きた細菌をこわさずにつかまえた。ムールーとストリックランドは、光のパルスを時間的にのばして弱め、強めてから、また短くちぢめる方法（チャープパルス増幅）を考え、1985年に発表した。",
      fig: "laser-tweezer",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、光ピンセットが生き物のしくみの研究に広く使われ、チャープパルス増幅が毎年何百万件もの目の矯正手術に使われていると書いている。",
      fig: "laser-use",
    },
  ],
  stories: [
    {
      title: "くるくる回る羽根",
      body: "10歳ごろ、薬局の窓で光を当てると回る羽根の装置（ラジオメーター）を見て手に入れた。外であたためると、逆に回ったのでおどろいた。",
    },
    {
      title: "「とにかく出してみて」",
      body: "1970年の論文は、研究所の中で一度反対されたが、上司に「とにかく出してみて」と言われて投稿すると、すぐに受け入れられた。",
    },
    {
      title: "96歳の受賞",
      body: "受賞のとき96歳で、もっとも年をとったノーベル賞受賞者だった。",
    },
  ],
  impact: {
    lead: "レーザー物理学の発明は、生命科学や医療に新しい道具をもたらしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "光ピンセット",
        value: "1987年",
        note: "レーザーの光で、生きた細菌をこわさずにつかまえた。",
        source: {
          label: "NobelPrize.org「Press release（2018年10月2日）」",
          url: "https://www.nobelprize.org/prizes/physics/2018/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジェラール・ムールー（同じ年に受賞）", href: "/learn/nobel/mourou" },
    { label: "ドナ・ストリックランド（同じ年に受賞）", href: "/learn/nobel/strickland" },
    { label: "スティーブン・チュー（光で原子をつかまえる）", href: "/learn/nobel/schu" },
    { label: "チャールズ・タウンズ（レーザーの発明）", href: "/learn/nobel/townes" },
    { label: "高校理科（物理・波と光）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2018年10月2日）」",
      url: "https://www.nobelprize.org/prizes/physics/2018/press-release/",
    },
    {
      label: "NobelPrize.org「Arthur Ashkin – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2018/ashkin/facts/",
    },
    {
      label: "NobelPrize.org「Arthur Ashkin – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2018/ashkin/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
