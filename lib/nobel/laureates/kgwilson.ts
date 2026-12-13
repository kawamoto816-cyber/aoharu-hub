import type { NobelLaureate } from "../types";

// ケネス・ウィルソン（1982年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1982年 物理学賞の press release、ウィルソンの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const KGWILSON: NobelLaureate = {
  id: "kgwilson",
  group: "world",
  name: "ケネス・ウィルソン",
  reading: "けねす・うぃるそん",
  nameEn: "Kenneth G. Wilson",
  year: 1982,
  field: "physics",
  share: 1,
  motivationEn:
    "for his theory for critical phenomena in connection with phase transitions",
  motivationJa:
    "物質の状態がかわる「相転移」のときにおこる、臨界現象の理論に対して（単独受賞）",
  living: false,
  hitokoto:
    "水が湯気になるような、物質の状態がかわる点のふしぎを、むずかしい問題を小さな問題に分けて1つずつ解く方法で説明した人。",
  data: [
    ["生まれ", "1936年6月8日、アメリカのマサチューセッツ州ウォルサム"],
    ["亡くなった日", "2013年6月15日、アメリカのメイン州サコ"],
    ["受賞", "1982年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "コーネル大学（アメリカのイサカ）"],
    [
      "学び",
      "1952年 ハーバード大学に入学（数学を専攻）、カリフォルニア工科大学の大学院（ゲルマンのもとで博士論文）",
    ],
    [
      "しごと",
      "1963年からコーネル大学（1971年 教授）、1988年からオハイオ州立大学",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "物質は、固体・液体・気体などの状態（相）が、ある点（臨界点）でかわる。臨界点のちかくでは、とても大きなゆらぎから、とても小さなゆらぎまでが同時におこる。それまでの理論では、計算すると答えが無限大になってしまい、うまく説明できなかった。",
      fig: "phase-critical",
    },
    {
      title: "どう考えたか",
      body: "1971年、ウィルソンは、むずかしい問題を、よりかんたんな問題のならびに分けて、1つずつ解いていく方法（くりこみ群の方法を作りかえたもの）で、この問題を解いた。",
      fig: "phase-steps",
    },
    {
      title: "どう確かめられたか",
      body: "この理論で、液体、まぜた液体、磁石、合金などが、臨界点のちかくでは同じようなふるまいをすることが説明できた。ノーベル財団の発表は、気体や液体の乱れた流れや、素粒子の研究にもつながると書いている。",
      fig: "phase-universal",
    },
  ],
  stories: [
    {
      title: "本で微積分を学ぶ",
      body: "数学の本を読んで、微分積分を自分で学んだ。そのころ、物理学者になると決めた。",
    },
    {
      title: "陸上と数学コンテスト",
      body: "ハーバード大学では、陸上部で1マイル走をし、数学のコンテストにも出た。夏には海洋研究所で研究を始めた。",
    },
    {
      title: "フォークダンスが決め手",
      body: "大学院生のころからフォークダンスが趣味で、1963年にコーネル大学を選んだのは、よいフォークダンスのグループがあると聞いたからでもあったという。",
    },
  ],
  impact: {
    lead: "臨界現象の理論は、物質の状態がかわるしくみの理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "臨界現象の理論",
        value: "1971年",
        note: "問題をかんたんな問題のならびに分けて解く方法で、臨界点のちかくのふるまいを説明した。",
        source: {
          label: "NobelPrize.org「Kenneth G. Wilson – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1982/wilson/facts/",
        },
      },
      {
        label: "同じふるまい",
        value: "液体・磁石・合金",
        note: "ノーベル財団の発表は、ちがう物質でも臨界点のちかくでは同じようにふるまうことが示されたと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1982年10月18日）」",
          url: "https://www.nobelprize.org/prizes/physics/1982/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の理論の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "マレー・ゲルマン（博士論文の先生）", href: "/learn/nobel/gellmann" },
    { label: "高校理科（物理・熱と状態変化）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1982年10月18日）」",
      url: "https://www.nobelprize.org/prizes/physics/1982/press-release/",
    },
    {
      label: "NobelPrize.org「Kenneth G. Wilson – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1982/wilson/facts/",
    },
    {
      label: "NobelPrize.org「Kenneth G. Wilson – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1982/wilson/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
