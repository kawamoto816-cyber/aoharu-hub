import type { NobelLaureate } from "../types";

// ヘラルト・トホーフト（1999年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1999年 物理学賞の press release、ヘラルト・トホーフトの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const THOOFT: NobelLaureate = {
  id: "thooft",
  group: "world",
  name: "ヘラルト・トホーフト",
  reading: "へらると・とほーふと",
  nameEn: "Gerardus ’t Hooft",
  year: 1999,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for elucidating the quantum structure of electroweak interactions in physics",
  motivationJa:
    "物理学の電弱相互作用の量子的な構造を明らかにしたことに対して（マルティヌス・フェルトマンと2分の1ずつ）",
  living: true,
  hitokoto:
    "素粒子の力の理論を、正確に計算できる形にしたオランダの物理学者。子どものころは組み立てのおもちゃでロボットをつくった。",
  data: [
    ["生まれ", "1946年7月5日、オランダのデン・ヘルダー"],
    ["受賞", "1999年 ノーベル物理学賞（フェルトマンと2分の1ずつ）"],
    ["受賞のときの所属", "ユトレヒト大学（オランダ）"],
    ["学び", "ハーグのダルトン・リセウム、ユトレヒト大学、1972年 博士"],
    ["しごと", "欧州原子核研究機構（CERN）、1974年からユトレヒト大学"],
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
      title: "自分で考えるロボット",
      body: "組み立てのおもちゃで、ものをつかめるロボットをつくった。説明書どおりより、自分で考えた形をつくるのがすきだった。",
    },
    {
      title: "車輪とアリ",
      body: "小さいころ、車輪とアリにむちゅうになった。",
    },
    {
      title: "数学オリンピック",
      body: "16歳のとき、オランダの数学オリンピックで2位になり、ほうびに数学の本をもらった。",
    },
  ],
  impact: {
    lead: "電弱理論を計算できる形にしたことは、素粒子物理学の大切な道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "1971年の論文",
        value: "1971年",
        note: "電弱理論を計算できる形にする論文を2つ発表した。",
        source: {
          label: "NobelPrize.org「Press release（1999年10月12日）」",
          url: "https://www.nobelprize.org/prizes/physics/1999/press-release/",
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
    { label: "マルティヌス・フェルトマン（同じ年に受賞）", href: "/learn/nobel/veltman" },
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
      label: "NobelPrize.org「Gerardus ’t Hooft – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1999/thooft/facts/",
    },
    {
      label: "NobelPrize.org「Gerardus ’t Hooft – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1999/thooft/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
