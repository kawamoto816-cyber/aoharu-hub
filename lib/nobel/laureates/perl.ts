import type { NobelLaureate } from "../types";

// マーティン・パール（1995年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1995年 物理学賞の press release、マーティン・パールの facts、biographical）で確かめた（2026-12-13）。戦争、核実験、家族のことは書かない。

export const PERL: NobelLaureate = {
  id: "perl",
  group: "world",
  name: "マーティン・パール",
  reading: "まーてぃん・ぱーる",
  nameEn: "Martin L. Perl",
  year: 1995,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for the discovery of the tau lepton",
  motivationJa:
    "タウ粒子（タウ・レプトン）を発見したことに対して（受賞の2分の1。残りはライネス）",
  living: false,
  hitokoto:
    "電子のなかまで、電子より約3500倍重い「タウ粒子」を見つけ、物質のもとになる粒子に3つめの家族があることを示した人。",
  data: [
    ["生まれ", "1927年6月24日、アメリカのニューヨーク"],
    ["亡くなった日", "2014年9月30日、アメリカのカリフォルニア州パロアルト"],
    ["受賞", "1995年 ノーベル物理学賞（受賞の2分の1）"],
    ["受賞のときの所属", "スタンフォード大学（アメリカ）"],
    ["学び", "1942年 ジェームズ・マディソン高校 卒業、1948年 ブルックリン工科大学（化学工学）、1955年 コロンビア大学で物理学の博士"],
    ["しごと", "電機会社で技術者、1955年からミシガン大学、のちにスタンフォードの加速器センター"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "物質のもとになる小さな粒子は、家族のように組になっている。電子の家族とミューオンの家族の2つが知られていたが、ほかにもあるのだろうか。",
      fig: "lep-family",
    },
    {
      title: "どう考えたか",
      body: "1974年から77年にかけて、パールとなかまは、スタンフォードの加速器で電子と陽電子をぶつける実験をし、新しい粒子「タウ」を見つけた。タウは電子のなかまだが、約3500倍も重い。",
      fig: "lep-tau",
    },
    {
      title: "どう確かめられたか",
      body: "タウの発見は、物質のもとになる粒子に、3つめの家族があることを示す初めてのしるしになった。",
      fig: "lep-third",
    },
  ],
  stories: [
    {
      title: "組み立てるのが大すき",
      body: "1930年代、機械やものづくりが大すきだった。組み立ておもちゃはもてなかったが、木でおもちゃや模型をつくった。",
    },
    {
      title: "図書館で6さつ",
      body: "図書館に行くたびに、借りられるいっぱいの6さつを借りた。わからない微分積分の本を書き写したこともある。",
    },
    {
      title: "化学ではなく物理",
      body: "23歳ごろ、物理の先生に「きみが興味をもっているのは化学ではなく物理だ」と言われ、物理学に進んだ。",
    },
  ],
  impact: {
    lead: "タウ粒子の発見は、物質のもとになる粒子の家族の理解を広げました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "タウ粒子の発見",
        value: "1974〜1977年の実験",
        note: "電子のなかまで、約3500倍重い新しい粒子を見つけた。",
        source: {
          label: "NobelPrize.org「Martin L. Perl – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1995/perl/facts/",
        },
      },
      {
        label: "3つめの家族",
        value: "初めてのしるし",
        note: "ノーベル財団の発表は、タウが3つめの家族の初めてのしるしになったと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1995年10月11日）」",
          url: "https://www.nobelprize.org/prizes/physics/1995/press-release/",
        },
      },
    ],
    moneyNote:
      "素粒子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "フレデリック・ライネス（同じ年に受賞）", href: "/learn/nobel/reines" },
    { label: "レオン・レーダーマン（ミュー・ニュートリノ）", href: "/learn/nobel/lederman" },
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1995年10月11日）」",
      url: "https://www.nobelprize.org/prizes/physics/1995/press-release/",
    },
    {
      label: "NobelPrize.org「Martin L. Perl – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1995/perl/facts/",
    },
    {
      label: "NobelPrize.org「Martin L. Perl – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1995/perl/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
