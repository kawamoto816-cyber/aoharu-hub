import type { NobelLaureate } from "../types";

// メルヴィン・シュワーツ（1988年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1988年 物理学賞の press release、シュワーツの facts、biographical）で確かめた（2026-12-13）。戦争、迫害、家族のことは書かない。

export const MSCHWARTZ: NobelLaureate = {
  id: "mschwartz",
  group: "world",
  name: "メルヴィン・シュワーツ",
  reading: "めるゔぃん・しゅわーつ",
  nameEn: "Melvin Schwartz",
  year: 1988,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for the neutrino beam method and the demonstration of the doublet structure of the leptons through the discovery of the muon neutrino",
  motivationJa:
    "ニュートリノのビームをつくる方法と、ミュー・ニュートリノの発見によって、レプトンという粒子が2つずつ組になっていることを示したことに対して（レオン・レーダーマン、ジャック・スタインバーガーと3人で受賞）",
  living: false,
  hitokoto:
    "コーヒーを飲みながらの話し合いで、ニュートリノのビームをつくるアイデアを出した物理学者。",
  data: [
    ["生まれ", "1932年11月2日、アメリカのニューヨーク"],
    ["亡くなった日", "2006年8月28日、アメリカのアイダホ州ツインフォールズ"],
    ["受賞", "1988年 ノーベル物理学賞（レーダーマン、スタインバーガーと3分の1ずつ）"],
    ["受賞のときの所属", "デジタル・パスウェイズ社（アメリカのカリフォルニア州）"],
    ["学び", "ブロンクス科学高校、1949年からコロンビア大学"],
    ["しごと", "コロンビア大学（1963年 教授）、1966年からスタンフォード大学、1970年代に自分の会社をつくる、1991年 ブルックヘブン国立研究所"],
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
      title: "12歳で科学の高校へ",
      body: "12歳ごろ、ブロンクス科学高校に入り、物理学への興味が始まった。まわりの友だちからも刺激を受けた。",
    },
    {
      title: "すばらしい物理学科",
      body: "1949年にコロンビア大学に入った。そのころのコロンビア大学の物理学科は、ほかにないほどすばらしかったという。",
    },
    {
      title: "コーヒータイムのアイデア",
      body: "ノーベル財団の発表によると、ニュートリノのビームのアイデアは、コロンビア大学でのコーヒーを飲みながらの話し合いで、シュワーツが出した。",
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
          label: "NobelPrize.org「Melvin Schwartz – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1988/schwartz/facts/",
        },
      },
      {
        label: "ビームのアイデア",
        value: "1950年代の終わり",
        note: "ノーベル財団の発表は、ニュートリノのビームを使うことを提案したのはシュワーツだと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1988年10月19日）」",
          url: "https://www.nobelprize.org/prizes/physics/1988/press-release/",
        },
      },
    ],
    moneyNote:
      "素粒子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "レオン・レーダーマン（同じ年に受賞・共同研究）", href: "/learn/nobel/lederman" },
    { label: "ジャック・スタインバーガー（同じ年に受賞・共同研究）", href: "/learn/nobel/steinberger" },
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1988年10月19日）」",
      url: "https://www.nobelprize.org/prizes/physics/1988/press-release/",
    },
    {
      label: "NobelPrize.org「Melvin Schwartz – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1988/schwartz/facts/",
    },
    {
      label: "NobelPrize.org「Melvin Schwartz – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1988/schwartz/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
