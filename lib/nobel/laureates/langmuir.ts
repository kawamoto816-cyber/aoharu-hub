import type { NobelLaureate } from "../types";

// アーヴィング・ラングミュア（1932年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1932年の summary）で確かめた（2026-12-05）。
// 「ラングミュアの吸着等温式」、プラズマという言葉、雲の種まきの研究は読んだページにないので書かない。
// 亡くなった場所は facts だけなので書かない。

export const LANGMUIR: NobelLaureate = {
  id: "langmuir",
  group: "world",
  name: "アーヴィング・ラングミュア",
  reading: "あーゔぃんぐ・らんぐみゅあ",
  nameEn: "Irving Langmuir",
  year: 1932,
  field: "chemistry",
  share: 1,
  motivationEn: "for his discoveries and investigations in surface chemistry",
  motivationJa: "表面の化学での発見と研究に対して（単独受賞）",
  living: false,
  hitokoto:
    "物の表面にできる、原子1つ分の厚さの層を研究した人。会社の研究所で働き、ガスを入れた電球の発明にもつながった。",
  photo: {
    src: "/media/nobel/langmuir.jpg",
    width: 280,
    height: 396,
    alt: "男性の白黒の肖像写真",
    caption: "アーヴィング・ラングミュア（1932年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Langmuir.jpg",
    },
  },
  data: [
    ["生まれ", "1881年1月31日、アメリカのニューヨーク・ブルックリン"],
    ["亡くなった日", "1957年8月16日"],
    ["受賞", "1932年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "ゼネラル・エレクトリック社（研究所）"],
    [
      "学び",
      "コロンビア大学（1903年 卒業）、ドイツのゲッティンゲン大学でネルンストのもと（1906年 博士）",
    ],
    [
      "しごと",
      "スティーブンス工科大学で化学を教える、1909年 ゼネラル・エレクトリック社の研究所へ",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "化学反応は、固体と気体のように、ちがうものがふれあう表面で、おこりやすいことが多い。それはなぜなのだろうか。",
      fig: "langmuir-question",
    },
    {
      title: "どう考えたか",
      body: "ラングミュアは、うすい水素を入れた電球を調べ、電球の内がわに、原子1つ分の厚さの水素の層ができることを見つけた。水の上にうかぶ油の膜も調べ、表面にできる膜の理論をまとめた。",
      fig: "langmuir-layer",
    },
    {
      title: "どう確かめられたか",
      body: "1917年、表面は「チェス盤」のようなもので、1つのマスには1つの原子や分子しか入れない、という考えを示した。そのため、となりあう原子や分子どうしが反応しやすくなる。",
      fig: "langmuir-chess",
    },
  ],
  stories: [
    {
      title: "会社の研究所で",
      body: "1909年からゼネラル・エレクトリック社の研究所で働いた。電球のフィラメントのまわりのガスの研究から、ガスを入れた白熱電球が発明され、原子のままの水素（原子状水素）も見つかった。",
    },
    {
      title: "山とスキーと空",
      body: "趣味は登山、スキー、飛行機の操縦だった。そして何より、身近な自然のしくみを理解することが好きだった。",
    },
    {
      title: "化学結合の考え",
      body: "原子どうしが電子を出しあって結びつく、というルイスの考えを発展させることにも力をつくした。",
    },
  ],
  impact: {
    lead: "表面の化学の研究は、電球をはじめ、多くの技術の発展につながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "表面の理論",
        value: "1917年",
        note: "表面をチェス盤のようなものと考えた。",
        source: {
          label: "NobelPrize.org「Irving Langmuir – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1932/langmuir/facts/",
        },
      },
      {
        label: "会社の研究所での研究",
        value: "1909年から",
        note: "ゼネラル・エレクトリック社の研究所で研究を続けた。",
        source: {
          label: "NobelPrize.org「Irving Langmuir – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1932/langmuir/biographical/",
        },
      },
    ],
    moneyNote:
      "表面の化学の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（化学・化学結合）", href: "/learn/ko-rika" },
    { label: "ネルンスト（ラングミュアの先生）", href: "/learn/nobel/nernst" },
    {
      label: "ポーリング（化学結合を量子力学で説明）",
      href: "/learn/nobel/pauling",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1932」",
      url: "https://www.nobelprize.org/prizes/chemistry/1932/summary/",
    },
    {
      label: "NobelPrize.org「Irving Langmuir – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1932/langmuir/facts/",
    },
    {
      label: "NobelPrize.org「Irving Langmuir – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1932/langmuir/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
