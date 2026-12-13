import type { NobelLaureate } from "../types";

// フレデリック・サンガー（1958年 化学賞、単独。1980年にも化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical と2005年の追記）で確かめた（2026-12-06）。
// 亡くなった場所は facts だけなので書かない。インスリンのアミノ酸の数は読んだページにないので書かない。
// 1980年の受賞の分け方・理由は読んだページにないので、「2度目の化学賞を受けた」とだけ書く。
// 写真は1958年の受賞のときの肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン）。

export const SANGER: NobelLaureate = {
  id: "sanger",
  group: "world",
  name: "フレデリック・サンガー",
  reading: "ふれでりっく・さんがー",
  nameEn: "Frederick Sanger",
  year: 1958,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his work on the structure of proteins, especially that of insulin",
  motivationJa:
    "タンパク質の構造、とくにインスリンの構造の研究に対して（単独受賞）",
  living: false,
  hitokoto:
    "血糖を調節するホルモン「インスリン」のアミノ酸のならび方を明らかにした人。のちに DNA の読み方も生み出し、1980年に2度目のノーベル化学賞を受けた。",
  photo: {
    src: "/media/nobel/sanger.jpg",
    width: 280,
    height: 396,
    alt: "ほほえむ男性の白黒の肖像写真",
    caption: "フレデリック・サンガー（1958年）",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Frederick_Sanger.jpg",
    },
  },
  data: [
    ["生まれ", "1918年8月13日、イギリスのレンドコム"],
    ["亡くなった日", "2013年11月19日"],
    ["受賞", "1958年 ノーベル化学賞（単独受賞）"],
    ["もう1つのノーベル賞", "1980年 ノーベル化学賞"],
    ["受賞のときの所属", "ケンブリッジ大学（イギリス）"],
    ["学び", "ケンブリッジ大学（1939年 卒業、1943年 博士）"],
    [
      "しごと",
      "1940年 ケンブリッジ大学の生化学科で研究を始める、1951年 医学研究会議の研究員",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "タンパク質は、アミノ酸がくさりのようにつながった分子で、細胞の中で大切なはたらきをする。インスリンは、血の中の糖の量を調節するホルモンだ。けれども、アミノ酸がどんな順番でならんでいるのかは、まだわかっていなかった。",
      fig: "sanger-question",
    },
    {
      title: "どう考えたか",
      body: "1940年代から、サンガーはインスリンの分子を調べた。酸を使って分子を小さな部分に切り、電気泳動やクロマトグラフィーという方法で、その部分をより分けた。",
      fig: "sanger-cut",
    },
    {
      title: "どう確かめられたか",
      body: "さらに調べて、インスリンの2本のくさりのアミノ酸のならび方を明らかにした。1955年には、2本のくさりがどのようにつながっているかも明らかにした。",
      fig: "sanger-chains",
    },
  ],
  stories: [
    {
      title: "ずっとケンブリッジで",
      body: "ケンブリッジ大学で学び、研究を始め、そのあともずっとケンブリッジで研究を続けた。",
    },
    {
      title: "DNA を読む方法",
      body: "インスリンのあとは、RNA や DNA の研究に進んだ。1975年ごろには、DNA のならび方を読む「ジデオキシ法」を考え出した。",
    },
    {
      title: "5375 の文字を読む",
      body: "1977年には、あるウイルス（ファージ）の DNA の 5375 個の部品（ヌクレオチド）のならび方を読みとった。",
    },
  ],
  impact: {
    lead: "タンパク質のアミノ酸のならび方を明らかにする道を開きました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "インスリンの構造",
        value: "1955年",
        note: "2本のくさりのならび方と、そのつながり方を明らかにした。",
        source: {
          label: "NobelPrize.org「Frederick Sanger – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1958/sanger/facts/",
        },
      },
      {
        label: "DNA を読んだ長さ",
        value: "5375 ヌクレオチド（1977年）",
        note: "あるファージの DNA のならび方をすべて読みとった。",
        source: {
          label: "NobelPrize.org「Frederick Sanger – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1958/sanger/biographical/",
        },
      },
    ],
    moneyNote:
      "タンパク質の構造の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "セーサル・ミルスタイン（いっしょに研究した）", href: "/learn/nobel/milstein" },
    {
      label: "ウォルター・ギルバート（1980年に同じ賞・DNA の読み方）",
      href: "/learn/nobel/gilbert",
    },
    { label: "中学理科（からだのしくみ・消化）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・タンパク質とDNA）", href: "/learn/ko-rika" },
    {
      label: "バンティングとマクラウド（インスリンの発見）",
      href: "/learn/nobel/insulin",
    },
    { label: "トッド（DNA・RNAの部品）", href: "/learn/nobel/todd" },
    {
      label: "クリック、ワトソン、ウィルキンス（DNAの二重らせん）",
      href: "/learn/nobel/dna",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Frederick Sanger – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1958/sanger/facts/",
    },
    {
      label: "NobelPrize.org「Frederick Sanger – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1958/sanger/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
