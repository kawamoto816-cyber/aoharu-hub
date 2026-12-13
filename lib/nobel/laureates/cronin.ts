import type { NobelLaureate } from "../types";

// ジェームズ・クローニン（1980年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1980年 物理学賞のクローニンの facts、biographical）で確かめた（2026-12-11）。研究の説明は facts のことばだけ。家族のことは書かない。

export const CRONIN: NobelLaureate = {
  id: "cronin",
  group: "world",
  name: "ジェームズ・クローニン",
  reading: "じぇーむず・くろーにん",
  nameEn: "James W. Cronin",
  year: 1980,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for the discovery of violations of fundamental symmetry principles in the decay of neutral K-mesons",
  motivationJa:
    "中性K中間子がこわれるときに、基本的な対称性がやぶれていることを発見したことに対して（ヴァル・フィッチと2分の1ずつ）",
  living: false,
  hitokoto:
    "物質と反物質を入れかえたときの対称性が、自然の中でやぶれていることを、フィッチといっしょに見つけた物理学者。",
  data: [
    ["生まれ", "1931年9月29日、アメリカのイリノイ州シカゴ"],
    ["亡くなった日", "2016年8月25日、アメリカのミネソタ州セントポール"],
    ["受賞", "1980年 ノーベル物理学賞（フィッチと2分の1ずつ）"],
    ["受賞のときの所属", "シカゴ大学（アメリカ）"],
    [
      "学び",
      "1951年 サザンメソジスト大学 卒業（物理学と数学）、1955年 シカゴ大学で博士",
    ],
    [
      "しごと",
      "1955〜58年 ブルックヘブン国立研究所、1958〜71年 プリンストン大学、1971年からシカゴ大学",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "物理学者は長いあいだ、自然には「対称性」があると考えてきた。左右を入れかえ、物質と反物質を入れかえた「鏡の世界」でも、物理の法則は変わらないはずだと考えられていた。左右の対称性がやぶれることは、すでにわかっていた。",
      fig: "cp-mirror",
    },
    {
      title: "どう考えたか",
      body: "1964年、クローニンとフィッチは、中性K中間子という粒子がこわれるようすを調べ、物質と反物質の対称性がやぶれていることを見つけた。",
      fig: "cp-kaon",
    },
    {
      title: "どう確かめられたか",
      body: "この実験は、時間を逆にしても同じになる、という対称性も成り立たないことを示した。時間を逆にして進めた反応は、前に進めた反応とまったく同じではない。",
      fig: "cp-time",
    },
  ],
  stories: [
    {
      title: "高校の物理の先生",
      body: "高校の物理の先生にはげまされて、科学に心をひかれた。",
    },
    {
      title: "名だたる先生たち",
      body: "シカゴ大学の大学院では、フェルミやマリア・メイヤー、ゲルマンなど、のちのノーベル賞学者の授業を受けた。",
    },
    {
      title: "フランス語で講義",
      body: "1964〜65年にフランスの研究所ですごし、フランス語とフランスの文化を学んだ。のちにフランス語で講義もした。",
    },
  ],
  impact: {
    lead: "対称性がやぶれていることの発見は、自然の基本的なしくみの理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "対称性のやぶれの発見",
        value: "1964年",
        note: "中性K中間子がこわれるようすから、物質と反物質の対称性がやぶれていることを見つけた。",
        source: {
          label: "NobelPrize.org「James W. Cronin – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1980/cronin/facts/",
        },
      },
      {
        label: "シカゴ大学",
        value: "1971年から",
        note: "シカゴ大学の物理学の教授になった。",
        source: {
          label: "NobelPrize.org「James W. Cronin – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1980/cronin/biographical/",
        },
      },
    ],
    moneyNote:
      "素粒子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "カルロ・ルビア（このあと対称性のやぶれを研究）", href: "/learn/nobel/rubbia" },
    {
      label: "ヴァル・フィッチ（同じ年に受賞・共同研究）",
      href: "/learn/nobel/fitch",
    },
    {
      label: "マレー・ゲルマン（大学院の先生）",
      href: "/learn/nobel/gellmann",
    },
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1980」",
      url: "https://www.nobelprize.org/prizes/physics/1980/summary/",
    },
    {
      label: "NobelPrize.org「James W. Cronin – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1980/cronin/facts/",
    },
    {
      label: "NobelPrize.org「James W. Cronin – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1980/cronin/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
