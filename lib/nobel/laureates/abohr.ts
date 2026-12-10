import type { NobelLaureate } from "../types";

// オーゲ・ボーア（1975年 物理学賞）。「世界の受賞者」。父はニールス・ボーア（1922年 物理学賞、id: bohr）。
// 事実は nobelprize.org（1975年 物理学賞の summary、オーゲ・ボーアの facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts のことばだけ。戦争、家族のこと（父との関係のほか）は書かない。

export const ABOHR: NobelLaureate = {
  id: "abohr",
  group: "world",
  name: "オーゲ・ボーア",
  reading: "おーげ・ぼーあ",
  nameEn: "Aage N. Bohr",
  year: 1975,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for the discovery of the connection between collective motion and particle motion in atomic nuclei and the development of the theory of the structure of the atomic nucleus based on this connection",
  motivationJa:
    "原子核の中で、核全体の動きと、1つ1つのつぶの動きとのつながりを見つけ、それをもとに原子核のつくりの理論を進めたことに対して（ベン・モッテルソン、ジェームズ・レインウォーターと3人で受賞）",
  living: false,
  hitokoto:
    "原子核はまるい球だと考えられていたが、じつは形がゆがむことがあると、理論と実験で示した人。父のニールス・ボーアもノーベル物理学賞を受けている。",
  data: [
    ["生まれ", "1922年6月19日、デンマークのコペンハーゲン"],
    ["亡くなった日", "2009年9月8日、デンマークのコペンハーゲン"],
    ["受賞", "1975年 ノーベル物理学賞（モッテルソン、レインウォーターと3分の1ずつ）"],
    ["受賞のときの所属", "ニールス・ボーア研究所（デンマーク）"],
    ["学び", "1940年 コペンハーゲン大学で物理学を学びはじめる、1946年 修士"],
    [
      "しごと",
      "1949〜50年 アメリカのコロンビア大学、1956年 コペンハーゲン大学 物理学の教授、1962〜70年 ニールス・ボーア研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子のまん中にある原子核は、むかしは、まるい球の形だと考えられていた。でも、その考えでは、うまく説明できないことがあった。",
      fig: "abohr-sphere",
    },
    {
      title: "どう考えたか",
      body: "1950年、レインウォーターは、原子核の外がわのつぶが動き、内がわのつぶとはたらき合うことで、原子核の形がゆがむことがあると考えた。オーゲ・ボーアも、べつに同じ考えにたどりついた。",
      fig: "abohr-deform",
    },
    {
      title: "どう確かめられたか",
      body: "1952年から53年にかけて、ボーアはベン・モッテルソンといっしょに研究し、この考えが正しいことを実験で裏づけた。",
      fig: "abohr-team",
    },
  ],
  stories: [
    {
      title: "研究所で育つ",
      body: "小さいころ、家族は理論物理学研究所の建物にすんでいた。研究所をたずねてくる科学者たちは、子どもたちにとって「おじさん」のような人たちだった。",
    },
    {
      title: "父の手伝い",
      body: "1940年ごろから、父ニールス・ボーアの手紙や論文、物理学の研究を手伝った。",
    },
    {
      title: "モッテルソンとの長い共同研究",
      body: "コロンビア大学からコペンハーゲンにもどってまもなく、モッテルソンとの共同研究が始まり、そのあとも長くつづいた。2人で原子核についての本も書き、1969年と1975年に出した。",
    },
  ],
  impact: {
    lead: "原子核の形がゆがむという考えは、原子核のつくりの理論を進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "原子核の形の研究",
        value: "1952〜1953年",
        note: "モッテルソンとともに、原子核の形がゆがむという考えを実験で裏づけた。",
        source: {
          label: "NobelPrize.org「Aage N. Bohr – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1975/bohr/facts/",
        },
      },
      {
        label: "ニールス・ボーア研究所の所長",
        value: "1962〜1970年",
        note: "父の名前がついた研究所の所長をつとめた。",
        source: {
          label: "NobelPrize.org「Aage N. Bohr – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1975/bohr/biographical/",
        },
      },
    ],
    moneyNote:
      "原子核の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ニールス・ボーア（父・1922年 物理学賞）", href: "/learn/nobel/bohr" },
    { label: "ベン・モッテルソン（同じ年に受賞・共同研究）", href: "/learn/nobel/mottelson" },
    { label: "ジェームズ・レインウォーター（同じ年に受賞）", href: "/learn/nobel/rainwater" },
    { label: "中学理科（原子と分子）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子核）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1975」",
      url: "https://www.nobelprize.org/prizes/physics/1975/summary/",
    },
    {
      label: "NobelPrize.org「Aage N. Bohr – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1975/bohr/facts/",
    },
    {
      label: "NobelPrize.org「Aage N. Bohr – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1975/bohr/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
