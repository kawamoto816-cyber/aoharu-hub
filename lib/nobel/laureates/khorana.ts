import type { NobelLaureate } from "../types";

// ハー・ゴビンド・コラナ（1968年 生理学・医学賞、3分の1。ホリー、ニーレンバーグとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1968年の summary）で確かめた（2026-12-06）。
// 「くりかえしのならび」「遺伝子の合成」は読んだページにないので書かない。
// 生まれた場所は、国境の話にふれず「パンジャブ地方の小さな村ライプル」と書く。生まれた日は「書類上」と書く。
// 亡くなった場所は facts だけなので書かない。図の1枚目はニーレンバーグのページと同じものを使う。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const KHORANA: NobelLaureate = {
  id: "khorana",
  group: "world",
  name: "ハー・ゴビンド・コラナ",
  reading: "はー・ごびんど・こらな",
  nameEn: "Har Gobind Khorana",
  year: 1968,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their interpretation of the genetic code and its function in protein synthesis",
  motivationJa:
    "遺伝暗号の解読と、タンパク質がつくられるときのそのはたらきについて（ホリー、ニーレンバーグとともに）",
  living: false,
  hitokoto:
    "酵素を使っていろいろな RNA のくさりをつくり、そこからできるタンパク質を調べて、遺伝暗号ののこりのなぞを解いた、インド生まれのアメリカの生化学者。",
  data: [
    [
      "生まれ",
      "1922年1月9日（書類上の日付）、パンジャブ地方の小さな村ライプル",
    ],
    ["亡くなった日", "2011年11月9日"],
    ["受賞", "1968年 ノーベル生理学・医学賞（3分の1）"],
    ["受賞のときの所属", "ウィスコンシン大学（アメリカ）"],
    ["学び", "パンジャブ大学で修士、1945年 イギリスのリバプール大学へ（博士）"],
    [
      "しごと",
      "1952年 カナダのバンクーバー、1960年 ウィスコンシン大学、1970年 マサチューセッツ工科大学",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1950年代に、遺伝の情報は DNA から RNA、タンパク質へと伝わり、3つのヌクレオチドのならびが1つのアミノ酸に対応することがわかった。ニーレンバーグが最初のピースを見つけたあと、のこりの暗号をどう解くかが問題だった。",
      fig: "nirenberg-flow",
    },
    {
      title: "どう考えたか",
      body: "コラナは、酵素の助けをかりて、いろいろな RNA のくさりをつくった。",
      fig: "khorana-enzyme",
    },
    {
      title: "どう確かめられたか",
      body: "つくった RNA から、酵素を使ってタンパク質をつくった。そのタンパク質のアミノ酸のならびを調べることで、遺伝暗号ののこりのなぞが解けていった。",
      fig: "khorana-protein",
    },
  ],
  stories: [
    {
      title: "村でただ一つ字が読める家",
      body: "5人きょうだいの末っ子。父は貧しかったが子どもの教育に熱心で、約100人の村で、字の読み書きができるほぼただ一つの家族だった。",
    },
    {
      title: "大きな影響の先生",
      body: "高校の先生ラタン・ラルから、大きな影響を受けた。",
    },
    {
      title: "「すべての自由」",
      body: "1952年、カナダのバンクーバーの研究所にまねかれ、「世界のすべての自由」がある研究の場をあたえられた。",
    },
  ],
  impact: {
    lead: "人の手でつくった RNA から、遺伝暗号ののこりを解き明かす道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "RNA のくさりをつくる",
        value: "酵素を使って",
        note: "いろいろな RNA のくさりを、酵素の助けをかりてつくった。",
        source: {
          label: "NobelPrize.org「Har Gobind Khorana – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1968/khorana/facts/",
        },
      },
      {
        label: "のこりの暗号",
        value: "アミノ酸のならびから",
        note: "つくったタンパク質のアミノ酸のならびから、のこりのなぞを解いた。",
        source: {
          label: "NobelPrize.org「Har Gobind Khorana – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1968/khorana/facts/",
        },
      },
    ],
    moneyNote:
      "遺伝暗号の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "マイケル・スミス（バンクーバーで研究した）", href: "/learn/nobel/msmith" },
    { label: "中学理科（遺伝のしくみ）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・遺伝情報とタンパク質）", href: "/learn/ko-rika" },
    { label: "ニーレンバーグ（同じ年に受賞）", href: "/learn/nobel/nirenberg" },
    { label: "ホリー（同じ年に受賞）", href: "/learn/nobel/holley" },
    { label: "トッド（ケンブリッジでの先生）", href: "/learn/nobel/todd" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1968」",
      url: "https://www.nobelprize.org/prizes/medicine/1968/summary/",
    },
    {
      label: "NobelPrize.org「Har Gobind Khorana – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1968/khorana/facts/",
    },
    {
      label: "NobelPrize.org「Har Gobind Khorana – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1968/khorana/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
