import type { NobelLaureate } from "../types";

// レオン・レーダーマン（1988年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1988年 物理学賞の press release、レーダーマンの facts、biographical）で確かめた（2026-12-13）。戦争、迫害、家族のことは書かない。

export const LEDERMAN: NobelLaureate = {
  id: "lederman",
  group: "world",
  name: "レオン・レーダーマン",
  reading: "れおん・れーだーまん",
  nameEn: "Leon M. Lederman",
  year: 1988,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for the neutrino beam method and the demonstration of the doublet structure of the leptons through the discovery of the muon neutrino",
  motivationJa:
    "ニュートリノのビームをつくる方法と、ミュー・ニュートリノの発見によって、レプトンという粒子が2つずつ組になっていることを示したことに対して（メルヴィン・シュワーツ、ジャック・スタインバーガーと3人で受賞）",
  living: false,
  hitokoto:
    "ニュートリノのビームの実験で、2種類めのニュートリノを見つけた物理学者。のちにフェルミ国立加速器研究所の所長をつとめた。",
  data: [
    ["生まれ", "1922年7月15日、アメリカのニューヨーク"],
    ["亡くなった日", "2018年10月3日、アメリカのアイダホ州レックスバーグ"],
    ["受賞", "1988年 ノーベル物理学賞（シュワーツ、スタインバーガーと3分の1ずつ）"],
    ["受賞のときの所属", "フェルミ国立加速器研究所（アメリカのイリノイ州）"],
    ["学び", "1943年 ニューヨーク市立大学（化学）、1951年 コロンビア大学で博士"],
    ["しごと", "1951〜79年 コロンビア大学（1958年 教授）、1979年からフェルミ国立加速器研究所の所長、1989年からシカゴ大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ニュートリノは、とても小さく、ほかのものとほとんどぶつからない粒子だ。ある粒子がこわれるときに出てきて、ものにぶつかると電子が出ることがある。ニュートリノは1種類だけなのだろうか。",
      fig: "nu-question",
    },
    {
      title: "どう考えたか",
      body: "3人は、加速器を使って、ニュートリノのビーム（流れ）をつくる方法を考えた。1962年、このビームの実験で、電子ではなく、電子より約200倍重いミューオンが出てくることがあるのを見つけた。",
      fig: "nu-beam",
    },
    {
      title: "どう確かめられたか",
      body: "これは、ミューオンと組になる別の種類のニュートリノ（ミュー・ニュートリノ）があることを示した。電子やミューオン、ニュートリノなどのなかま（レプトン）は、家族のように組に分けられることがわかった。ノーベル財団の発表は、ニュートリノのビームが、陽子の中を調べる道具にもなったと書いている。",
      fig: "nu-family",
    },
  ],
  stories: [
    {
      title: "化学から物理へ",
      body: "ニューヨーク市立大学では化学を学んだが、物理学者の友だちにひかれて物理学に進んだ。",
    },
    {
      title: "霧箱づくり",
      body: "1948年、コロンビア大学の研究所の計画にくわわり、博士の研究で霧箱（粒子の通り道を見る装置）をつくった。",
    },
    {
      title: "研究所で馬とニワトリ",
      body: "のちに、フェルミ研究所の土地で、乗るための馬や、たまごのためのニワトリをかっていた。",
    },
  ],
  impact: {
    lead: "ミュー・ニュートリノの発見は、物質のもとになる粒子の分け方を明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ミュー・ニュートリノの発見",
        value: "1962年",
        note: "ニュートリノのビームの実験で、ミューオンと組になるニュートリノを見つけた。",
        source: {
          label: "NobelPrize.org「Leon M. Lederman – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1988/lederman/facts/",
        },
      },
      {
        label: "フェルミ国立加速器研究所の所長",
        value: "1979年から",
        note: "アメリカの大きな加速器の研究所の所長をつとめた。",
        source: {
          label: "NobelPrize.org「Leon M. Lederman – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1988/lederman/biographical/",
        },
      },
    ],
    moneyNote:
      "素粒子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "メルヴィン・シュワーツ（同じ年に受賞・共同研究）", href: "/learn/nobel/mschwartz" },
    { label: "ジャック・スタインバーガー（同じ年に受賞・共同研究）", href: "/learn/nobel/steinberger" },
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1988年10月19日）」",
      url: "https://www.nobelprize.org/prizes/physics/1988/press-release/",
    },
    {
      label: "NobelPrize.org「Leon M. Lederman – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1988/lederman/facts/",
    },
    {
      label: "NobelPrize.org「Leon M. Lederman – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1988/lederman/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
