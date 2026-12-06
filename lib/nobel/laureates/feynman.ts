import type { NobelLaureate } from "../types";

// リチャード・ファインマン（1965年 物理学賞、3分の1。朝永振一郎、シュウィンガーとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1965年の summary）で確かめた（2026-12-06）。
// 「電子」「光子」「無限大」ということばは読んだページにないので使わない。ページのことば（電気をもつ粒子と電磁場）にする。
// 読んだページにない戦争中のしごとは書かない。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const FEYNMAN: NobelLaureate = {
  id: "feynman",
  group: "world",
  name: "リチャード・ファインマン",
  reading: "りちゃーど・ふぁいんまん",
  nameEn: "Richard P. Feynman",
  year: 1965,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for their fundamental work in quantum electrodynamics, with deep-ploughing consequences for the physics of elementary particles",
  motivationJa:
    "量子電磁力学の基本的な研究で、素粒子の物理学に深い影響をあたえたことに対して（朝永振一郎、シュウィンガーとともに）",
  living: false,
  hitokoto:
    "粒子どうしのいろいろなやりとりを、絵で表す「ファインマン図」を考え、新しい量子電磁力学づくりに力をつくした、アメリカの物理学者。",
  data: [
    ["生まれ", "1918年5月11日、アメリカのニューヨーク"],
    ["亡くなった日", "1988年2月15日"],
    [
      "受賞",
      "1965年 ノーベル物理学賞（朝永振一郎、シュウィンガーとともに。3分の1）",
    ],
    ["受賞のときの所属", "カリフォルニア工科大学（アメリカ）"],
    [
      "学び",
      "1939年 マサチューセッツ工科大学を卒業、1942年 プリンストン大学で博士",
    ],
    [
      "しごと",
      "1945〜1950年 コーネル大学の教授、1950年から カリフォルニア工科大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "相対性理論と量子力学ができたあと、電気をもつ粒子と電磁場のやりとりを表す、はじめの理論がつくられた。しかし、この理論はつくりなおす必要があった。",
      fig: "feynman-fields",
    },
    {
      title: "どう考えたか",
      body: "1948年、ファインマンは、いろいろな粒子のあいだのやりとりを、絵で表す方法を考えた。これが「ファインマン図」である。",
      fig: "feynman-diagram",
    },
    {
      title: "どう確かめられたか",
      body: "ファインマン図を使うと、粒子どうしのやりとりが起こる確率を計算しやすくなった。こうして、新しい量子電磁力学づくりに力をつくした。",
      fig: "feynman-probability",
    },
  ],
  stories: [
    {
      title: "2つの大学で学ぶ",
      body: "1939年にマサチューセッツ工科大学を卒業し、1942年にプリンストン大学で博士になった。",
    },
    {
      title: "アインシュタイン賞",
      body: "1954年に、アルバート・アインシュタイン賞を受けた。",
    },
    {
      title: "イギリスの王立協会",
      body: "ノーベル賞と同じ1965年に、イギリスの王立協会の外国会員にえらばれた。",
    },
  ],
  impact: {
    lead: "粒子のやりとりを絵で表す方法は、確率の計算を助けました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ファインマン図",
        value: "1948年",
        note: "粒子どうしのいろいろなやりとりを、絵で表した。",
        source: {
          label: "NobelPrize.org「Richard P. Feynman – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1965/feynman/facts/",
        },
      },
      {
        label: "確率の計算",
        value: "やりやすく",
        note: "ファインマン図は、やりとりが起こる確率の計算をしやすくした。",
        source: {
          label: "NobelPrize.org「Richard P. Feynman – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1965/feynman/facts/",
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
    { label: "ディラック（量子力学と相対性理論）", href: "/learn/nobel/dirac" },
    { label: "ラム（水素の原子のエネルギーの段）", href: "/learn/nobel/lamb" },
    { label: "シュウィンガー（同じ年に受賞）", href: "/learn/nobel/schwinger" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1965」",
      url: "https://www.nobelprize.org/prizes/physics/1965/summary/",
    },
    {
      label: "NobelPrize.org「Richard P. Feynman – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1965/feynman/facts/",
    },
    {
      label: "NobelPrize.org「Richard P. Feynman – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1965/feynman/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
