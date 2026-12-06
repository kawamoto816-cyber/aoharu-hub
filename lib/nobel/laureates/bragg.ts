import type { NobelLaureate } from "../types";

// ブラッグ父子：ウィリアム・ヘンリー・ブラッグ（父）とウィリアム・ローレンス・ブラッグ（子）（1915年 物理学賞、2分の1ずつ）。「世界の受賞者」。2人を1ページにまとめる。
// 事実は nobelprize.org（1915年の summary、2人の facts と biographical）で確かめた（2026-12-05）。
// 「X線分光計」「ブラッグの式」の名前・食塩などの結晶の結果は、読んだページにないので書かない（facts の「X線の波長・入射角・原子の層の間かくの関係」まで）。
// 父の生まれた町・亡くなった日・アデレードに行った年は、facts と biographical でちがうので書かない（年だけ書く）。
// 子の「25歳」「史上最年少」は子の biographical による。

export const BRAGG: NobelLaureate = {
  id: "bragg",
  group: "world",
  name: "ブラッグ父子",
  reading: "ぶらっぐふし",
  nameEn: "William Henry Bragg, William Lawrence Bragg",
  year: 1915,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for their services in the analysis of crystal structure by means of X-rays",
  motivationJa: "X線で結晶のつくりを調べた功績に対して（父と子の共同受賞）",
  living: false,
  hitokoto:
    "父と子で、X線を使って結晶の中の原子のならびを調べる方法をつくった。X線の波長、当たる角度、原子の層の間かくの関係を見つけ、「X線で結晶を調べる」新しい分野をひらいた。",
  photo: {
    src: "/media/nobel/bragg.jpg",
    width: 400,
    height: 545,
    alt: "口ひげの年配の男性の白黒の肖像",
    caption: "父のウィリアム・ヘンリー・ブラッグ（1915年）",
    credit: {
      via: "Wikimedia Commons",
      author: "Nobel Foundation",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:William_Henry_Bragg_Nobel_bw_(cropped).jpg",
    },
  },
  data: [
    [
      "父 ウィリアム・ヘンリー・ブラッグ",
      "1862年7月2日 イギリス生まれ、1942年3月 没。アデレード大学、リーズ大学、ロンドン大学（ユニバーシティ・カレッジ）の教授",
    ],
    [
      "子 ウィリアム・ローレンス・ブラッグ",
      "1890年3月31日 オーストラリアのアデレード生まれ、1971年7月1日 没。受賞のときはマンチェスターのヴィクトリア大学",
    ],
    ["受賞", "1915年 ノーベル物理学賞（父と子で2分の1ずつ）"],
    [
      "子の年齢",
      "受賞のとき25歳。biographical は史上最年少の受賞者と書いている",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1912年、ラウエが、X線を結晶に当てると回折の模様ができることを示した。では、その模様から、結晶の中で原子がどうならんでいるのかを、どうやって読みとればよいのか。",
      fig: "bragg-question",
    },
    {
      title: "どう考えたか",
      body: "子のローレンスは、ラウエの発見を受けて1912年の秋に研究を始めた。結晶の中の原子は、何枚もの層のようにならんでいる。X線の波長と、X線が当たる角度と、原子の層の間かくのあいだに、決まった関係があることを見つけた。",
      fig: "bragg-layers",
    },
    {
      title: "どう確かめられたか",
      body: "父と子は1913〜1914年にいっしょに研究し、この関係を使って、いろいろな結晶のつくりを調べた。biographical によると、2人の研究が「X線で結晶のつくりを調べる」という新しい分野をつくった。",
      fig: "bragg-structure",
    },
  ],
  stories: [
    {
      title: "オーストラリアからイギリスへ",
      body: "父はオーストラリアのアデレード大学で数学と物理を教えていた。子はアデレードで生まれ、アデレード大学で数学を学んだ。1909年、子は父とイギリスへうつった。",
    },
    {
      title: "23歳での研究",
      body: "子の facts によると、ローレンスがこの研究をしたのは、まだ23歳のころだった。",
    },
    {
      title: "戦争中の音の研究",
      body: "第一次世界大戦中、父は水の中の音を聞き取る研究を、子は音で位置をはかる技術の研究をした。",
    },
    {
      title: "50年後のストックホルム",
      body: "子は1965年12月、受賞から50年を記念して、ストックホルムで講演をした。",
    },
  ],
  impact: {
    lead: "X線で結晶のつくりを調べる方法は、物質のつくりを原子のレベルで知るための大切な方法になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "子の受賞の年齢",
        value: "25歳",
        note: "biographical は、史上最年少の受賞者と書いている。",
        source: {
          label: "NobelPrize.org「Lawrence Bragg – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1915/wl-bragg/biographical/",
        },
      },
      {
        label: "父と子の共同研究",
        value: "1913〜1914年",
        note: "この研究が、X線で結晶のつくりを調べる新しい分野をつくった。",
        source: {
          label: "NobelPrize.org「William Bragg – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1915/wh-bragg/biographical/",
        },
      },
    ],
    moneyNote:
      "X線による結晶構造解析の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（物理・波の干渉）", href: "/learn/ko-rika" },
    { label: "ラウエ（結晶によるX線の回折）", href: "/learn/nobel/laue" },
    { label: "DNAの二重らせん（X線で調べたつくり）", href: "/learn/nobel/dna" },
    {
      label: "ペルーツ（X 線でヘモグロビンの形を調べた）",
      href: "/learn/nobel/perutz",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1915」",
      url: "https://www.nobelprize.org/prizes/physics/1915/summary/",
    },
    {
      label: "NobelPrize.org「William Bragg – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1915/wh-bragg/facts/",
    },
    {
      label: "NobelPrize.org「Lawrence Bragg – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1915/wl-bragg/facts/",
    },
    {
      label: "NobelPrize.org「William Bragg – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1915/wh-bragg/biographical/",
    },
    {
      label: "NobelPrize.org「Lawrence Bragg – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1915/wl-bragg/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
