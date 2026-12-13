import type { NobelLaureate } from "../types";

// マルティヌス・フェルトマン（1999年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1999年 物理学賞の press release、マルティヌス・フェルトマンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const VELTMAN: NobelLaureate = {
  id: "veltman",
  group: "world",
  name: "マルティヌス・フェルトマン",
  reading: "まるてぃぬす・ふぇるとまん",
  nameEn: "Martinus J.G. Veltman",
  year: 1999,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for elucidating the quantum structure of electroweak interactions in physics",
  motivationJa:
    "物理学の電弱相互作用の量子的な構造を明らかにしたことに対して（ヘラルト・トホーフトと2分の1ずつ）",
  living: false,
  hitokoto:
    "素粒子の力の理論を計算できる形にしたオランダの物理学者。計算まちがいをなくすため、式をあつかうコンピュータのプログラムを考えた。",
  data: [
    ["生まれ", "1931年6月27日、オランダのワールワイク"],
    ["亡くなった日", "2021年1月4日、オランダのビルトホーフェン"],
    ["受賞", "1999年 ノーベル物理学賞（トホーフトと2分の1ずつ）"],
    ["受賞のときの所属", "ミシガン大学 名誉教授（アメリカ）"],
    ["学び", "1948年 高校を卒業、ユトレヒト大学、1963年 博士"],
    ["しごと", "1961年から欧州原子核研究機構（CERN）、1966年からユトレヒト大学の教授、1981年からミシガン大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "電磁気の力と、原子核の中ではたらく「弱い力」は、もとは1つの力（電弱相互作用）だという理論があった。でも、その理論で計算すると、答えが無限大になってしまうなどの問題があり、正確な計算ができなかった。",
      fig: "ew-problem",
    },
    {
      title: "どう考えたか",
      body: "1970年代のはじめ、トホーフトとフェルトマンは、この理論を数学的にしっかりした形にし、正確に計算できるようにした。トホーフトは1971年に2つの論文を発表した。",
      fig: "ew-math",
    },
    {
      title: "どう確かめられたか",
      body: "この計算は、新しい粒子の性質を予想する道具になった。1983年に W と Z という粒子が見つかり、1995年にはトップクォークが見つかった。ノーベル財団の発表は、トップクォークの重さは何年も前に予想されていたと書いている。",
      fig: "ew-predict",
    },
  ],
  stories: [
    {
      title: "ラジオの修理",
      body: "10代のころ、ラジオを修理したり、町の配管屋さんといっしょに働いたりした。",
    },
    {
      title: "式を計算するプログラム",
      body: "CERN のテラスで、計算まちがいをなくすために、式をあつかうコンピュータのプログラム（スクーンシップ）を思いついた。",
    },
    {
      title: "コペンハーゲンへ",
      body: "数学の問題を相談しに、コペンハーゲンまで専門家をたずねた。",
    },
  ],
  impact: {
    lead: "電弱理論を計算できる形にしたことは、素粒子物理学の大切な道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "スクーンシップ",
        value: "1960年代",
        note: "式をあつかうコンピュータのプログラムを考えた。",
        source: {
          label: "NobelPrize.org「Martinus J.G. Veltman – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1999/veltman/biographical/",
        },
      },
      {
        label: "トップクォークの予想",
        value: "1995年",
        note: "トップクォークが見つかり、前もって予想された重さが確かめられた。",
        source: {
          label: "NobelPrize.org「Press release（1999年10月12日）」",
          url: "https://www.nobelprize.org/prizes/physics/1999/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ヘラルト・トホーフト（同じ年に受賞）", href: "/learn/nobel/thooft" },
    { label: "スティーブン・ワインバーグ（電弱理論）", href: "/learn/nobel/weinberg" },
    { label: "カルロ・ルビア（W と Z の発見）", href: "/learn/nobel/rubbia" },
    { label: "高校理科（物理・原子と原子核）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1999年10月12日）」",
      url: "https://www.nobelprize.org/prizes/physics/1999/press-release/",
    },
    {
      label: "NobelPrize.org「Martinus J.G. Veltman – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1999/veltman/facts/",
    },
    {
      label: "NobelPrize.org「Martinus J.G. Veltman – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1999/veltman/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
