import type { NobelLaureate } from "../types";

// ジュリアン・シュウィンガー（1965年 物理学賞、3分の1。朝永振一郎、ファインマンとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1965年の summary）で確かめた（2026-12-06）。
// 「くりこみ」「電子の磁気モーメント」は facts のことば。「無限大」ということばは読んだページにないので使わない。
// 戦争中のレーダーの研究所のことは書かない。亡くなった場所は facts だけなので書かない。図の1枚目はファインマンのページと同じものを使う。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const SCHWINGER: NobelLaureate = {
  id: "schwinger",
  group: "world",
  name: "ジュリアン・シュウィンガー",
  reading: "じゅりあん・しゅうぃんがー",
  nameEn: "Julian Schwinger",
  year: 1965,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for their fundamental work in quantum electrodynamics, with deep-ploughing consequences for the physics of elementary particles",
  motivationJa:
    "量子電磁力学の基本的な研究で、素粒子の物理学に深い影響をあたえたことに対して（朝永振一郎、ファインマンとともに）",
  living: false,
  hitokoto:
    "「くりこみ」という方法で、電子の性質と理論のずれを解き、新しい量子電磁力学づくりに力をつくした、アメリカの物理学者。",
  data: [
    ["生まれ", "1918年2月12日、アメリカのニューヨーク"],
    ["亡くなった日", "1994年7月16日"],
    [
      "受賞",
      "1965年 ノーベル物理学賞（朝永振一郎、ファインマンとともに。3分の1）",
    ],
    ["受賞のときの所属", "ハーバード大学（アメリカ）"],
    ["学び", "コロンビア大学、1939年 博士"],
    ["しごと", "カリフォルニア大学バークレー校、のちにハーバード大学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "相対性理論と量子力学ができたあと、電気をもつ粒子と電磁場のやりとりを表す、はじめの理論がつくられた。",
      fig: "feynman-fields",
    },
    {
      title: "どう考えたか",
      body: "ところが、電子の「磁気モーメント」（小さな磁石としての強さ）が、理論で考えたより少し大きいことがわかった。そのため、理論をつくりなおす必要があった。",
      fig: "schwinger-magnet",
    },
    {
      title: "どう確かめられたか",
      body: "1948年、シュウィンガーは「くりこみ」という方法でこの問題を解き、新しい量子電磁力学づくりに力をつくした。",
      fig: "schwinger-renorm",
    },
  ],
  stories: [
    {
      title: "16歳のデビュー",
      body: "はじめての論文から考えると、16歳で物理学者としてデビューした。",
    },
    {
      title: "ラビのすすめ",
      body: "友人たち、とくにコロンビア大学のラビの親切なすすめで、コロンビア大学にうつり、大学の勉強を終えた。",
    },
    {
      title: "夜の研究者",
      body: "ひとりで研究するのを好み、夜に研究するスタッフになった。",
    },
  ],
  impact: {
    lead: "電子の性質と理論のずれを解き、新しい量子電磁力学につながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "くりこみ",
        value: "1948年",
        note: "電子の磁気モーメントの問題を、くりこみという方法で解いた。",
        source: {
          label: "NobelPrize.org「Julian Schwinger – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1965/schwinger/facts/",
        },
      },
      {
        label: "2種類のニュートリノ",
        value: "1957年のはじめ",
        note: "ニュートリノが2種類あることを、前もって考えた。",
        source: {
          label: "NobelPrize.org「Julian Schwinger – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1965/schwinger/biographical/",
        },
      },
    ],
    moneyNote:
      "量子電磁力学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（電流と磁界）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・電磁気と原子）", href: "/learn/ko-rika" },
    { label: "朝永振一郎（同じ年に受賞）", href: "/learn/nobel/tomonaga" },
    { label: "ファインマン（同じ年に受賞）", href: "/learn/nobel/feynman" },
    { label: "ディラック（量子力学と相対性理論）", href: "/learn/nobel/dirac" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1965」",
      url: "https://www.nobelprize.org/prizes/physics/1965/summary/",
    },
    {
      label: "NobelPrize.org「Julian Schwinger – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1965/schwinger/facts/",
    },
    {
      label: "NobelPrize.org「Julian Schwinger – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1965/schwinger/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
