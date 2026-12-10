import type { NobelLaureate } from "../types";

// ベン・モッテルソン（1975年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1975年 物理学賞のモッテルソンの facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts のことばだけ（オーゲ・ボーアのページと同じ共同の研究なので、図も同じものを使う）。戦争、家族のことは書かない。

export const MOTTELSON: NobelLaureate = {
  id: "mottelson",
  group: "world",
  name: "ベン・モッテルソン",
  reading: "べん・もってるそん",
  nameEn: "Ben R. Mottelson",
  year: 1975,
  field: "physics",
  share: 1 / 3,
  motivationEn: "for the discovery of the connection between collective motion and particle motion in atomic nuclei and the development of the theory of the structure of the atomic nucleus based on this connection",
  motivationJa:
    "原子核の中で、核全体の動きと、1つ1つのつぶの動きとのつながりを見つけ、それをもとに原子核のつくりの理論を進めたことに対して（オーゲ・ボーア、ジェームズ・レインウォーターと3人で受賞）",
  living: false,
  hitokoto:
    "アメリカからデンマークのコペンハーゲンにわたり、オーゲ・ボーアといっしょに、原子核の形がゆがむことを実験で裏づけた人。",
  data: [
    ["生まれ", "1926年7月9日、アメリカのイリノイ州シカゴ"],
    ["亡くなった日", "2022年5月13日"],
    ["受賞", "1975年 ノーベル物理学賞（ボーア、レインウォーターと3分の1ずつ）"],
    ["受賞のときの所属", "ノルディタ（北欧理論原子物理学研究所、デンマークのコペンハーゲン）"],
    ["学び", "1947年 パデュー大学 卒業、1950年 ハーバード大学で博士（シュウィンガーのもとで研究）"],
    [
      "しごと",
      "1950年 コペンハーゲンの理論物理学研究所へ、1957年 ノルディタができたときから教授",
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
      body: "1952年から53年にかけて、モッテルソンはオーゲ・ボーアといっしょに研究し、この考えが正しいことを実験で裏づけた。",
      fig: "abohr-team",
    },
  ],
  stories: [
    {
      title: "何でも話せる家",
      body: "シカゴで生まれた。家では、科学のことも、世の中のことも、自由に話し合っていた。",
    },
    {
      title: "コペンハーゲンへ",
      body: "1950年、ハーバード大学の奨学金で、コペンハーゲンの理論物理学研究所（のちのニールス・ボーア研究所）にわたった。",
    },
    {
      title: "1951年からの共同研究",
      body: "1951年から、オーゲ・ボーアとの共同研究が始まった。そのままコペンハーゲンにとどまり、1957年にノルディタができると、その教授になった。",
    },
  ],
  impact: {
    lead: "原子核の形がゆがむという考えは、原子核のつくりの理論を進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "原子核の形の研究",
        value: "1952〜1953年",
        note: "オーゲ・ボーアとともに、原子核の形がゆがむという考えを実験で裏づけた。",
        source: {
          label: "NobelPrize.org「Ben R. Mottelson – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1975/mottelson/facts/",
        },
      },
      {
        label: "ノルディタの教授",
        value: "1957年から",
        note: "コペンハーゲンの北欧理論原子物理学研究所（ノルディタ）ができたときから教授をつとめた。",
        source: {
          label: "NobelPrize.org「Ben R. Mottelson – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1975/mottelson/biographical/",
        },
      },
    ],
    moneyNote:
      "原子核の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "オーゲ・ボーア（同じ年に受賞・共同研究）", href: "/learn/nobel/abohr" },
    { label: "ジェームズ・レインウォーター（同じ年に受賞）", href: "/learn/nobel/rainwater" },
    { label: "ジュリアン・シュウィンガー（博士の研究の先生）", href: "/learn/nobel/schwinger" },
    { label: "高校理科（物理・原子核）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1975」",
      url: "https://www.nobelprize.org/prizes/physics/1975/summary/",
    },
    {
      label: "NobelPrize.org「Ben R. Mottelson – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1975/mottelson/facts/",
    },
    {
      label: "NobelPrize.org「Ben R. Mottelson – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1975/mottelson/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
