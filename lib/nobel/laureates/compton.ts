import type { NobelLaureate } from "../types";

// アーサー・コンプトン（1927年 物理学賞、C・T・R・ウィルソンと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1927年の summary）で確かめた（2026-12-05）。
// 発見の年は、読んだページの言い方（1922年）で書く。光のつぶの運動量や、波長の変わり方の式は読んだページにないので書かない。
// 原子力の研究にかかわった話は、戦争の場面をさけて1行だけにする。

export const COMPTON: NobelLaureate = {
  id: "compton",
  group: "world",
  name: "アーサー・コンプトン",
  reading: "あーさー・こんぷとん",
  nameEn: "Arthur Holly Compton",
  year: 1927,
  field: "physics",
  share: 1 / 2,
  motivationEn: "for his discovery of the effect named after him",
  motivationJa:
    "自分の名前がついた効果（コンプトン効果）の発見に対して（C・T・R・ウィルソンと半分ずつ）",
  living: false,
  hitokoto:
    "X線を電子にあてると、はねかえったX線の波長がのびることを見つけた人。光が「つぶ」としてふるまうことを、はっきり示した。",
  photo: {
    src: "/media/nobel/compton.jpg",
    width: 280,
    height: 396,
    alt: "男性の白黒の肖像写真",
    caption: "アーサー・コンプトン（1927年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Arthur_Compton.jpg",
    },
  },
  data: [
    ["生まれ", "1892年9月10日、アメリカのオハイオ州ウースター"],
    ["亡くなった日", "1962年3月15日、アメリカのカリフォルニア州バークレー"],
    ["受賞", "1927年 ノーベル物理学賞（C・T・R・ウィルソンと半分ずつ）"],
    ["受賞のときの所属", "シカゴ大学"],
    ["学び", "ウースター大学（1913年 卒業）、プリンストン大学（1916年 博士）"],
    [
      "しごと",
      "1920年 ワシントン大学（セントルイス）の教授、1923年 シカゴ大学の教授、1945年 セントルイスにもどり総長（チャンセラー）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "アインシュタインは、光は「光子」という小さなつぶ（光の量子）でできていると考えた。けれど、光はふつう波としてふるまう。X線のような光は、本当につぶとしてもふるまうのだろうか。",
      fig: "compton-question",
    },
    {
      title: "どう考えたか",
      body: "コンプトンは、1918年からX線が物にあたってちらばるようすを研究した。1922年、X線を電子にあてて、はねかえったX線をくわしく調べた。",
      fig: "compton-hit",
    },
    {
      title: "どう確かめられたか",
      body: "はねかえったX線は、波長が長くなっていた。X線の光子のエネルギーの一部が、電子にわたったからだ。光子が、力学の法則にしたがってぶつかることが確かめられた。この現象は「コンプトン効果」とよばれる。",
      fig: "compton-wave",
    },
  ],
  stories: [
    {
      title: "霧箱で見えた電子",
      body: "いっしょに受賞したC・T・R・ウィルソンは、霧箱という装置で、はねとばされた電子の通り道を見えるようにして、コンプトン効果をささえた。",
    },
    {
      title: "宇宙線を世界中で調べる",
      body: "1930〜1940年、宇宙からふりそそぐ「宇宙線」の強さが場所によってどうちがうかを、世界中で調べた。強さは、地図の緯度ではなく、地球の磁石の緯度（地磁気緯度）にそって変わることを示した。",
    },
    {
      title: "兄と趣味",
      body: "兄のカールは、マサチューセッツ工科大学（MIT）の学長をつとめた。のちにコンプトンは、原子力の研究にもかかわった。趣味は、テニス、天文学、写真、音楽だった。",
    },
  ],
  impact: {
    lead: "コンプトン効果は、光が波であり、つぶでもあることを示す大切な実験になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "コンプトン効果の発見",
        value: "1922年",
        note: "X線を電子にあてると、波長がのびることを見つけた。",
        source: {
          label: "NobelPrize.org「Arthur H. Compton – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1927/compton/facts/",
        },
      },
      {
        label: "宇宙線の世界調査",
        value: "1930〜1940年",
        note: "宇宙線の強さが地磁気緯度で変わることを示した。",
        source: {
          label: "NobelPrize.org「Arthur H. Compton – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1927/compton/biographical/",
        },
      },
    ],
    moneyNote:
      "コンプトン効果の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（物理・光の粒子性）", href: "/learn/ko-rika" },
    {
      label: "アインシュタイン（光の量子）",
      href: "/learn/nobel/einstein",
    },
    { label: "バークラ（X線のちらばり）", href: "/learn/nobel/barkla" },
    { label: "C・T・R・ウィルソン（霧箱）", href: "/learn/nobel/ctrwilson" },
    { label: "ド・ブロイ（電子の波）", href: "/learn/nobel/broglie" },
    {
      label: "ボーテ（同時計数法でコンプトン効果を調べた）",
      href: "/learn/nobel/bothe",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1927」",
      url: "https://www.nobelprize.org/prizes/physics/1927/summary/",
    },
    {
      label: "NobelPrize.org「Arthur H. Compton – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1927/compton/facts/",
    },
    {
      label: "NobelPrize.org「Arthur H. Compton – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1927/compton/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
