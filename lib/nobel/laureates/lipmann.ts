import type { NobelLaureate } from "../types";

// フリッツ・リップマン（1953年 生理学・医学賞、半分。のこり半分はクレブス）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical）で確かめた（2026-12-06）。
// 亡くなった場所は facts だけなので書かない。「高エネルギーリン酸結合」は読んだページにないので書かない。
// 写真は1953年の受賞のときの肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン、ノーベル財団）。

export const LIPMANN: NobelLaureate = {
  id: "lipmann",
  group: "world",
  name: "フリッツ・リップマン",
  reading: "ふりっつ・りっぷまん",
  nameEn: "Fritz Albert Lipmann",
  year: 1953,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for his discovery of co-enzyme A and its importance for intermediary metabolism",
  motivationJa:
    "補酵素Aを発見し、それが体の中の物質の変化（中間代謝）に大切であることを示したことに対して（クレブスと半分ずつ）",
  living: false,
  hitokoto:
    "細胞が栄養をエネルギーに変える反応で、酵素を助ける大切な物質「補酵素A（コエンザイムA）」を見つけて名前をつけた人。",
  photo: {
    src: "/media/nobel/lipmann.jpg",
    width: 400,
    height: 702,
    alt: "スーツを着た男性の白黒の肖像写真と、その下のサイン",
    caption: "フリッツ・リップマン（1953年）",
    credit: {
      via: "Wikimedia Commons",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Fritz_Lipmann.jpg",
    },
  },
  data: [
    ["生まれ", "1899年6月12日、ドイツのケーニヒスベルク"],
    ["亡くなった日", "1986年7月24日"],
    ["受賞", "1953年 ノーベル生理学・医学賞（クレブスとともに。半分）"],
    [
      "受賞のときの所属",
      "ハーバード大学医学部、マサチューセッツ総合病院（アメリカ）",
    ],
    [
      "学び",
      "ケーニヒスベルク・ベルリン・ミュンヘンの大学で医学（1917〜1922年）、1924年 医学博士、1927年 ベルリンで博士（Ph.D.）",
    ],
    [
      "しごと",
      "1926年 マイヤーホフの研究室の助手、1932年 コペンハーゲン、1939年 コーネル大学医学部、1941年 マサチューセッツ総合病院、1949年 ハーバード大学医学部の教授、1957年 ロックフェラー研究所",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1937年、クレブスは、栄養がエネルギーをたくさんもつ物質に変わる「クエン酸回路」の全体を示した。けれども、その大切な一歩を進める、ある物質がまだ見つかっていなかった。",
      fig: "lipmann-question",
    },
    {
      title: "どう考えたか",
      body: "細胞の中の反応は、酵素というタンパク質が助けている。その物質は、タンパク質といっしょになって酵素としてはたらき、反応の大切な一歩を進めているはずだった。",
      fig: "lipmann-coa",
    },
    {
      title: "どう確かめられたか",
      body: "1946年、リップマンはその物質を見つけ、はたらきを説明して「補酵素A（コエンザイムA）」と名づけた。この発見で、多くの新しい研究の問題が開かれた。",
      fig: "krebs-cycle",
    },
  ],
  stories: [
    {
      title: "化学の授業に引きこまれて",
      body: "医学を学びはじめたころ、ケーニヒスベルク大学で受けた化学の授業に強い印象を受けた。1923年、医学から生化学へ進んだ。",
    },
    {
      title: "マイヤーホフの研究室で",
      body: "1926年から、ベルリンのマイヤーホフの研究室で助手になり、1927年には先生とともにハイデルベルクへ移って、筋肉の化学を研究した。",
    },
    {
      title: "いくつもの国の研究室",
      body: "ニューヨークのロックフェラー研究所、コペンハーゲンのカールスバーグ財団の研究所など、いくつもの国の研究室で研究をつづけた。",
    },
  ],
  impact: {
    lead: "細胞が栄養からエネルギーをとり出す反応を助ける物質を見つけ、多くの研究の出発点になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "補酵素A",
        value: "1946年",
        note: "クエン酸回路の大切な一歩を進める物質を見つけ、名前をつけた。",
        source: {
          label: "NobelPrize.org「Fritz Lipmann – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1953/lipmann/facts/",
        },
      },
      {
        label: "広がった研究",
        value: "1940年代末〜1950年代はじめ",
        note: "補酵素Aの発見で開かれた多くの問題が、注目を集めた。",
        source: {
          label: "NobelPrize.org「Fritz Lipmann – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1953/lipmann/biographical/",
        },
      },
    ],
    moneyNote:
      "補酵素Aの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（呼吸とエネルギー）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・呼吸と代謝、酵素）", href: "/learn/ko-rika" },
    {
      label: "クレブス（クエン酸回路。いっしょに受賞）",
      href: "/learn/nobel/krebs",
    },
    {
      label: "マイヤーホフ（助手をつとめた研究室の先生）",
      href: "/learn/nobel/meyerhof",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Fritz Lipmann – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1953/lipmann/facts/",
    },
    {
      label: "NobelPrize.org「Fritz Lipmann – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1953/lipmann/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
