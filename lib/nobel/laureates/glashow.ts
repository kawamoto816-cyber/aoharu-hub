import type { NobelLaureate } from "../types";

// シェルドン・グラショー（1979年 物理学賞）。「世界の受賞者」。公式サイトに亡くなった日の記載がないので living: true。
// 事実は nobelprize.org（1979年 物理学賞のグラショーの facts、biographical）で確かめた（2026-12-11）。研究の説明は facts のことばだけ。家族のことは書かない。

export const GLASHOW: NobelLaureate = {
  id: "glashow",
  group: "world",
  name: "シェルドン・グラショー",
  reading: "しぇるどん・ぐらしょー",
  nameEn: "Sheldon Glashow",
  year: 1979,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for their contributions to the theory of the unified weak and electromagnetic interaction between elementary particles, including, inter alia, the prediction of the weak neutral current",
  motivationJa:
    "素粒子のあいだの「弱い力」と「電磁気の力」を1つにまとめる理論への貢献、とくに「弱い中性カレント」を予言したことに対して（アブドゥス・サラム、スティーヴン・ワインバーグと3人で受賞）",
  living: true,
  hitokoto:
    "電磁気の力と、原子核の中ではたらく弱い力を、1つの力としてまとめる理論をつくった1人。高校では、のちに同じ賞を受けるワインバーグと友だちだった。",
  data: [
    ["生まれ", "1932年12月5日、アメリカのニューヨーク"],
    ["受賞", "1979年 ノーベル物理学賞（サラム、ワインバーグと3分の1ずつ）"],
    ["受賞のときの所属", "ハーバード大学（アメリカ）"],
    ["学び", "1954年 コーネル大学 卒業、1959年 ハーバード大学で博士"],
    [
      "しごと",
      "1961〜62年 スタンフォード大学、1962〜66年 カリフォルニア大学バークレー校、1966〜82年 ハーバード大学の教授",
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
      title: "兄が教えた落下の法則",
      body: "10歳ごろ、兄にものが落ちるときの法則を教わり、科学に心をひかれた。小さいころから、科学者になると決めていた。",
    },
    {
      title: "地下室の実験室",
      body: "15歳のころには、家の地下室に化学の実験室をつくっていた。",
    },
    {
      title: "地下鉄で物理を学ぶ",
      body: "ブロンクス科学高校では、友だちのワインバーグたちと、通学の地下鉄の中で物理を学んだ。",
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
          label: "NobelPrize.org「Sheldon Glashow – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1979/glashow/facts/",
        },
      },
      {
        label: "ハーバード大学の教授",
        value: "1966〜1982年",
        note: "ハーバード大学で物理学の教授をつとめた。",
        source: {
          label: "NobelPrize.org「Sheldon Glashow – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1979/glashow/biographical/",
        },
      },
    ],
    moneyNote:
      "素粒子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ルビア、ファンデルメール（W と Z を見つけた）", href: "/learn/nobel/rubbia" },
    {
      label: "スティーヴン・ワインバーグ（同じ年に受賞・高校の友だち）",
      href: "/learn/nobel/weinberg",
    },
    { label: "アブドゥス・サラム（同じ年に受賞）", href: "/learn/nobel/salam" },
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1979」",
      url: "https://www.nobelprize.org/prizes/physics/1979/summary/",
    },
    {
      label: "NobelPrize.org「Sheldon Glashow – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1979/glashow/facts/",
    },
    {
      label: "NobelPrize.org「Sheldon Glashow – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1979/glashow/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
