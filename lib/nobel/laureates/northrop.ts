import type { NobelLaureate } from "../types";

// ジョン・ノースロップ（1946年 化学賞、4分の1。スタンリーと半分を分ける。のこり半分はサムナー）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1946年の summary）で確かめた（2026-12-05）。
// 戦争のこと（戦時の仕事）は書かない。父の亡くなった事情と、亡くなった場所（facts だけ）は書かない。
// 写真は1946年の肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン、撮影者不明）。

export const NORTHROP: NobelLaureate = {
  id: "northrop",
  group: "world",
  name: "ジョン・ノースロップ",
  reading: "じょん・のーすろっぷ",
  nameEn: "John Howard Northrop",
  year: 1946,
  field: "chemistry",
  share: 1 / 4,
  motivationEn:
    "for their preparation of enzymes and virus proteins in a pure form",
  motivationJa:
    "酵素とウイルスのタンパク質を純粋な形でつくったことに対して（スタンリーと半分を分ける。のこり半分はサムナー）",
  living: false,
  hitokoto:
    "消化を助ける酵素ペプシンやトリプシンを結晶としてとり出し、これらの酵素もタンパク質であることを示した人。",
  photo: {
    src: "/media/nobel/northrop.jpg",
    width: 280,
    height: 396,
    alt: "口ひげのある男性の白黒の肖像写真",
    caption: "ジョン・ノースロップ",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source:
        "https://commons.wikimedia.org/wiki/File:John_Howard_Northrop.jpg",
    },
  },
  data: [
    ["生まれ", "1891年7月5日、アメリカのニューヨーク州ヨンカーズ"],
    ["亡くなった日", "1987年5月27日"],
    ["受賞", "1946年 ノーベル化学賞（サムナー、スタンリーとともに。4分の1）"],
    ["受賞のときの所属", "ロックフェラー医学研究所（アメリカ）"],
    ["学び", "コロンビア大学（1912年 卒業、1915年 化学の博士）"],
    [
      "しごと",
      "1916年 ロックフェラー研究所、1949年 カリフォルニア大学の細菌学の教授、のちに生物物理学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "体の中の化学変化は、細胞がつくる酵素が進めていることがわかってきた。サムナーが酵素ウレアーゼを純粋な形でとり出したあと、ほかの酵素もとり出せるのか、それもタンパク質なのかが問題になった。",
      fig: "northrop-question",
    },
    {
      title: "どう考えたか",
      body: "ノースロップは、消化のはたらきをする酵素を調べた。1929年、消化ではたらく酵素ペプシンを、純粋な結晶としてとり出した。",
      fig: "northrop-pepsin",
    },
    {
      title: "どう確かめられたか",
      body: "同じ方法で、トリプシンやキモトリプシンなどの酵素も結晶にできた。研究から、これらの酵素もタンパク質であることがわかった。",
      fig: "northrop-enzymes",
    },
  ],
  stories: [
    {
      title: "自然観察を教えた母",
      body: "母は大学で植物学を教え、ニューヨークの公立学校に自然観察の授業を取り入れた人だった。",
    },
    {
      title: "むすめの夫もノーベル賞",
      body: "むすめのアリスは、1954年にノーベル生理学・医学賞を受けたフレデリック・ロビンズと結婚した。",
    },
    {
      title: "乗馬とヨットとサケ釣り",
      body: "乗馬やヨット、ゴルフ、テニスが好きで、サケ釣りも楽しみにしていた。",
    },
  ],
  impact: {
    lead: "いくつもの消化の酵素を結晶にしたことで、酵素がタンパク質であることがはっきりしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ペプシンの結晶",
        value: "1929年",
        note: "消化ではたらく酵素ペプシンを、純粋な結晶としてとり出した。",
        source: {
          label: "NobelPrize.org「John H. Northrop – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1946/northrop/biographical/",
        },
      },
      {
        label: "結晶にした酵素",
        value: "ペプシン・トリプシン・キモトリプシンなど",
        note: "同じ方法が、ほかの研究者にも使われた。",
        source: {
          label: "NobelPrize.org「John H. Northrop – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1946/northrop/biographical/",
        },
      },
    ],
    moneyNote:
      "酵素の結晶化の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（消化と吸収）", href: "/learn/chu-rika" },
    {
      label: "サムナー（酵素を結晶にした・同じ年の受賞）",
      href: "/learn/nobel/sumner",
    },
    { label: "ブフナー（細胞なしの発酵・酵素）", href: "/learn/nobel/buchner" },
    { label: "高校理科（生物・酵素）", href: "/learn/ko-rika" },
    {
      label: "スタンリー（ウイルスの結晶・同じ年の受賞）",
      href: "/learn/nobel/stanley",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1946」",
      url: "https://www.nobelprize.org/prizes/chemistry/1946/summary/",
    },
    {
      label: "NobelPrize.org「John H. Northrop – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1946/northrop/facts/",
    },
    {
      label: "NobelPrize.org「John H. Northrop – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1946/northrop/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
