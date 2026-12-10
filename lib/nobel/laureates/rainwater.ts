import type { NobelLaureate } from "../types";

// ジェームズ・レインウォーター（1975年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1975年 物理学賞のレインウォーターの facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts のことばだけ（オーゲ・ボーアのページと同じ共同の研究なので、図も同じものを使う）。戦争、家族のことは書かない。

export const RAINWATER: NobelLaureate = {
  id: "rainwater",
  group: "world",
  name: "ジェームズ・レインウォーター",
  reading: "じぇーむず・れいんうぉーたー",
  nameEn: "James Rainwater",
  year: 1975,
  field: "physics",
  share: 1 / 3,
  motivationEn: "for the discovery of the connection between collective motion and particle motion in atomic nuclei and the development of the theory of the structure of the atomic nucleus based on this connection",
  motivationJa:
    "原子核の中で、核全体の動きと、1つ1つのつぶの動きとのつながりを見つけ、それをもとに原子核のつくりの理論を進めたことに対して（オーゲ・ボーア、ベン・モッテルソンと3人で受賞）",
  living: false,
  hitokoto:
    "原子核はまるい球ではなく、形がゆがむことがある、という考えを1950年に出した人。",
  data: [
    ["生まれ", "1917年12月9日、アメリカのアイダホ州カウンシル"],
    ["亡くなった日", "1986年5月31日、アメリカのニューヨーク州ヨンカーズ"],
    ["受賞", "1975年 ノーベル物理学賞（ボーア、モッテルソンと3分の1ずつ）"],
    ["受賞のときの所属", "コロンビア大学（アメリカ）"],
    ["学び", "1939年 カリフォルニア工科大学 卒業（物理学）、そのあとコロンビア大学の大学院"],
    ["しごと", "1939年からコロンビア大学（教育助手、講師をへて、1952年 教授）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子のまん中にある原子核は、むかしは、まるい球の形だと考えられていた。でも、その考えでは、うまく説明できないことがあった。",
      fig: "abohr-sphere",
    },
    {
      title: "どう考えたか",
      body: "1950年、レインウォーターは、原子核の外がわのつぶが動き、内がわのつぶとはたらき合うことで、原子核の形がゆがむことがあると考えた。",
      fig: "abohr-deform",
    },
    {
      title: "どう確かめられたか",
      body: "同じ考えにべつにたどりついたオーゲ・ボーアが、1952年から53年にかけてベン・モッテルソンといっしょに研究し、この考えが正しいことを実験で裏づけた。",
      fig: "abohr-team",
    },
  ],
  stories: [
    {
      title: "化学のコンテストから大学へ",
      body: "学校では、とくに化学・物理・数学がよくできた。だれでも参加できる化学のコンテストの成績で、カリフォルニア工科大学に入学した。",
    },
    {
      title: "生物の授業も",
      body: "大学では、のちのノーベル賞学者トーマス・ハント・モーガンのもとで、生物学の短い授業も受けた。",
    },
    {
      title: "コロンビア大学ひとすじ",
      body: "1939年に教育助手としてコロンビア大学の大学院に入り、そのまま大学にとどまって、1952年に教授になった。",
    },
  ],
  impact: {
    lead: "原子核の形がゆがむという考えは、原子核のつくりの理論を進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "原子核の形の考え",
        value: "1950年",
        note: "原子核の外がわのつぶの動きで、原子核の形がゆがむことがあると考えた。",
        source: {
          label: "NobelPrize.org「James Rainwater – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1975/rainwater/facts/",
        },
      },
      {
        label: "アーネスト・ローレンス賞",
        value: "1963年",
        note: "物理学のアーネスト・オーランド・ローレンス賞を受けた。",
        source: {
          label: "NobelPrize.org「James Rainwater – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1975/rainwater/biographical/",
        },
      },
    ],
    moneyNote:
      "原子核の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "オーゲ・ボーア（同じ年に受賞・同じ考えにたどりついた）", href: "/learn/nobel/abohr" },
    { label: "ベン・モッテルソン（同じ年に受賞）", href: "/learn/nobel/mottelson" },
    { label: "トーマス・ハント・モーガン（大学で生物学の授業を受けた）", href: "/learn/nobel/morgan" },
    { label: "高校理科（物理・原子核）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1975」",
      url: "https://www.nobelprize.org/prizes/physics/1975/summary/",
    },
    {
      label: "NobelPrize.org「James Rainwater – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1975/rainwater/facts/",
    },
    {
      label: "NobelPrize.org「James Rainwater – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1975/rainwater/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
