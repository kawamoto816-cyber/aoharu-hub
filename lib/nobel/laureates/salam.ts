import type { NobelLaureate } from "../types";

// アブドゥス・サラム（1979年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1979年 物理学賞のサラムの facts、biographical）で確かめた（2026-12-11）。研究の説明は facts のことばだけ。政治、宗教、家族のことは書かない。

export const SALAM: NobelLaureate = {
  id: "salam",
  group: "world",
  name: "アブドゥス・サラム",
  reading: "あぶどぅす・さらむ",
  nameEn: "Abdus Salam",
  year: 1979,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for their contributions to the theory of the unified weak and electromagnetic interaction between elementary particles, including, inter alia, the prediction of the weak neutral current",
  motivationJa:
    "素粒子のあいだの「弱い力」と「電磁気の力」を1つにまとめる理論への貢献、とくに「弱い中性カレント」を予言したことに対して（シェルドン・グラショー、スティーヴン・ワインバーグと3人で受賞）",
  living: false,
  hitokoto:
    "電磁気の力と弱い力を1つにまとめる理論をつくった1人。世界の研究者が集まる国際理論物理学センターをつくり、所長をつとめた。",
  data: [
    ["生まれ", "1926年1月29日、インドのジャン・マギアナ（いまのパキスタン）"],
    ["亡くなった日", "1996年11月21日、イギリスのオックスフォード"],
    ["受賞", "1979年 ノーベル物理学賞（グラショー、ワインバーグと3分の1ずつ）"],
    [
      "受賞のときの所属",
      "国際理論物理学センター（イタリアのトリエステ）、インペリアル・カレッジ（イギリスのロンドン）",
    ],
    [
      "学び",
      "1946年 パンジャブ大学で修士、1949年 ケンブリッジ大学 卒業（数学と物理学）、のちにケンブリッジで博士",
    ],
    [
      "しごと",
      "1951年 ラホールの大学で数学を教える、1957年からロンドンのインペリアル・カレッジの教授、1964年から国際理論物理学センターの所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "自然界には4つの基本的な力がある。そのうちの「電磁気の力」と、原子核の中ではたらく「弱い力」は、まったく別のものに見えていた。",
      fig: "ew-forces",
    },
    {
      title: "どう考えたか",
      body: "1968年ごろまでに、グラショー、サラム、ワインバーグの3人の研究によって、電磁気の力と弱い力は、1つの「電弱相互作用」としてまとめられた。",
      fig: "ew-unify",
    },
    {
      title: "どう確かめられたか",
      body: "この理論は、弱い力によっておこる「弱い中性カレント」という現象を予言した。そして、のちの実験でたしかめられた。",
      fig: "ew-neutral",
    },
  ],
  stories: [
    {
      title: "町じゅうでおむかえ",
      body: "14歳のとき、パンジャブ大学の入学のための試験で、それまでで一番の点をとった。自転車で家に帰ると、町じゅうの人がむかえに出た。",
    },
    {
      title: "ケンブリッジで2つの1番",
      body: "ケンブリッジ大学では、数学と物理学の両方で最高の成績をとった。",
    },
    {
      title: "研究者が集まる場所をつくる",
      body: "イタリアのトリエステに国際理論物理学センターをつくり、1964年から所長をつとめた。世界の研究者が集まって学べるしくみもつくった。",
    },
  ],
  impact: {
    lead: "電弱統一理論は、自然界の力を1つにまとめて理解する道を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "電弱統一理論",
        value: "1968年",
        note: "電磁気の力と弱い力を1つにまとめる理論に貢献した。",
        source: {
          label: "NobelPrize.org「Abdus Salam – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1979/salam/facts/",
        },
      },
      {
        label: "国際理論物理学センターの所長",
        value: "1964年から",
        note: "トリエステの国際理論物理学センターをつくり、所長をつとめた。",
        source: {
          label: "NobelPrize.org「Abdus Salam – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1979/salam/biographical/",
        },
      },
    ],
    moneyNote:
      "素粒子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "シェルドン・グラショー（同じ年に受賞）",
      href: "/learn/nobel/glashow",
    },
    {
      label: "スティーヴン・ワインバーグ（同じ年に受賞）",
      href: "/learn/nobel/weinberg",
    },
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1979」",
      url: "https://www.nobelprize.org/prizes/physics/1979/summary/",
    },
    {
      label: "NobelPrize.org「Abdus Salam – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1979/salam/facts/",
    },
    {
      label: "NobelPrize.org「Abdus Salam – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1979/salam/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
