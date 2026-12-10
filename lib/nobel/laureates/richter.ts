import type { NobelLaureate } from "../types";

// バートン・リヒター（1976年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1976年 物理学賞のリヒターの facts、biographical）で確かめた（2026-12-11）。
// 生まれた場所は facts の「ブルックリン」による（biographical は「ニューヨーク」）。研究の説明は facts のことばだけ。

export const RICHTER: NobelLaureate = {
  id: "richter",
  group: "world",
  name: "バートン・リヒター",
  reading: "ばーとん・りひたー",
  nameEn: "Burton Richter",
  year: 1976,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for their pioneering work in the discovery of a heavy elementary particle of a new kind",
  motivationJa:
    "新しい種類の重い素粒子を発見した、先がけとなる研究に対して（サミュエル・ティンと2人で受賞）",
  living: false,
  hitokoto:
    "粒子をとても大きなエネルギーでぶつける実験で、新しい重い素粒子を見つけ、4つめのクォークがあることを示した人。",
  data: [
    ["生まれ", "1931年3月22日、アメリカのニューヨーク州ブルックリン"],
    ["亡くなった日", "2018年7月18日、アメリカのカリフォルニア州スタンフォード"],
    ["受賞", "1976年 ノーベル物理学賞（サミュエル・ティンと2分の1ずつ）"],
    ["受賞のときの所属", "スタンフォード線形加速器センター（SLAC、アメリカ）"],
    ["学び", "1948年 マサチューセッツ工科大学（MIT）に入る、1956年 MITで博士"],
    [
      "しごと",
      "1956年ごろ スタンフォード大学の高エネルギー物理学研究所、1963年 SLAC、1984〜99年 SLACの所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1970年ごろまでに、たくさんの素粒子が見つかっていた。その多くは、2つか3つのクォークというさらに小さなつぶでできていた。では、クォークは何種類あるのだろうか。",
      fig: "richter-quarks",
    },
    {
      title: "どう考えたか",
      body: "1974年、リヒターとサミュエル・ティンは、それぞれべつに、とても大きなエネルギーで粒子をぶつける実験をした。",
      fig: "richter-collide",
    },
    {
      title: "どう確かめられたか",
      body: "そして、新しい重い素粒子「J/ψ（ジェイ・プサイ）」を見つけた。これで、4つめのクォークがあることが実験で示された。このクォークは、のちに「チャーム」と名づけられた。",
      fig: "richter-charm",
    },
  ],
  stories: [
    {
      title: "化学より物理",
      body: "MITに入った1年目に、化学ではなく物理学を選んだ。",
    },
    {
      title: "ビームをぶつける装置",
      body: "1957年から、なかまといっしょに、粒子のビームどうしをぶつける最初の装置づくりに取り組んだ。",
    },
    {
      title: "SLACの所長",
      body: "1963年にSLACにまねかれ、1984年から99年まで所長をつとめた。そのあとは、エネルギーや環境の問題に力を入れた。",
    },
  ],
  impact: {
    lead: "新しい重い素粒子の発見は、4つめのクォークがあることを実験で示しました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "J/ψ の発見",
        value: "1974年",
        note: "粒子をぶつける実験で、新しい重い素粒子を見つけた。",
        source: {
          label: "NobelPrize.org「Burton Richter – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1976/richter/facts/",
        },
      },
      {
        label: "SLACの所長",
        value: "1984〜1999年",
        note: "スタンフォード線形加速器センターの所長をつとめた。",
        source: {
          label: "NobelPrize.org「Burton Richter – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1976/richter/biographical/",
        },
      },
    ],
    moneyNote:
      "素粒子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "サミュエル・ティン（同じ年に受賞・べつに同じ発見）",
      href: "/learn/nobel/ting",
    },
    {
      label: "マレー・ゲルマン（クォークの考え）",
      href: "/learn/nobel/gellmann",
    },
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1976」",
      url: "https://www.nobelprize.org/prizes/physics/1976/summary/",
    },
    {
      label: "NobelPrize.org「Burton Richter – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1976/richter/facts/",
    },
    {
      label: "NobelPrize.org「Burton Richter – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1976/richter/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
