import type { NobelLaureate } from "../types";

// エルンスト・ルスカ（1986年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1986年 物理学賞の press release、ルスカの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// 亡くなった日は facts（1988年5月27日）と biographical の注（5月25日）でちがうので、facts のほうを書いた。

export const RUSKA: NobelLaureate = {
  id: "ruska",
  group: "world",
  name: "エルンスト・ルスカ",
  reading: "えるんすと・るすか",
  nameEn: "Ernst Ruska",
  year: 1986,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for his fundamental work in electron optics, and for the design of the first electron microscope",
  motivationJa:
    "電子の光学の基礎的な研究と、初めての電子顕微鏡の設計に対して（受賞の2分の1。残りはビーニッヒとローラー）",
  living: false,
  hitokoto:
    "磁石のコイルを電子の「レンズ」にして、光の顕微鏡より小さなものが見える電子顕微鏡を初めてつくった人。",
  data: [
    ["生まれ", "1906年12月25日、ドイツのハイデルベルク"],
    ["亡くなった日", "1988年5月27日、西ベルリン（ドイツ）"],
    ["受賞", "1986年 ノーベル物理学賞（受賞の2分の1）"],
    ["受賞のときの所属", "マックス・プランク協会フリッツ・ハーバー研究所（ドイツのベルリン）"],
    ["学び", "1925年からミュンヘンの工科大学で電子工学、のちにベルリンの工科大学（1934年 博士）"],
    ["しごと", "1933〜37年 ベルリンのテレビの会社、1949年からフリッツ・ハーバー研究所（1957年から電子顕微鏡研究所の所長）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "光の顕微鏡では、光の波の長さ（約4000オングストローム）より小さいものは、はっきり見えない。もっと小さなもの、原子や分子のようなものを見るには、どうすればよいのだろうか。",
      fig: "em-limit",
    },
    {
      title: "どう考えたか",
      body: "電子のつぶの流れは、光よりずっと短い波のようにふるまう。1920年代の終わり、ルスカは、磁石のコイルが電子の流れを集めるレンズになることを見つけた。1933年、光の顕微鏡よりはっきり見える電子顕微鏡を初めてつくった。",
      fig: "em-lens",
    },
    {
      title: "どう確かめられたか",
      body: "1939年には、電子顕微鏡がはじめて工場でたくさんつくられ、売られるようになった。ノーベル財団の発表は、生物学や医学など多くの科学で使われ、約1オングストロームまで見分けられるようになったと書いている。",
      fig: "em-use",
    },
  ],
  stories: [
    {
      title: "電子工学を学ぶ",
      body: "1925年の秋から、ミュンヘンの工科大学で電子工学を学び始め、2年後にベルリンにうつった。",
    },
    {
      title: "はじめての研究で",
      body: "学生のころ、コイルに鉄のふたをつけると、電子のレンズの焦点がみじかくなることを見つけた。この形のレンズは、いまの電子顕微鏡でも使われている。",
    },
    {
      title: "1933年の顕微鏡",
      body: "1933年、初めて光の顕微鏡よりはっきり見える電子顕微鏡をつくった。",
    },
  ],
  impact: {
    lead: "電子顕微鏡は、光では見えない小さな世界を見る道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "初めての電子顕微鏡",
        value: "1933年",
        note: "磁石のコイルを電子のレンズにして、光の顕微鏡よりはっきり見える顕微鏡をつくった。",
        source: {
          label: "NobelPrize.org「Ernst Ruska – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1986/ruska/facts/",
        },
      },
      {
        label: "売られる電子顕微鏡",
        value: "1939年",
        note: "ノーベル財団の発表は、1939年に初めてたくさんつくられた電子顕微鏡が売り出されたことを、本当の大きな進歩とよんでいる。",
        source: {
          label: "NobelPrize.org「Press release（1986年10月15日）」",
          url: "https://www.nobelprize.org/prizes/physics/1986/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ゲルト・ビーニッヒ（同じ年に受賞）", href: "/learn/nobel/binnig" },
    { label: "ハインリッヒ・ローラー（同じ年に受賞）", href: "/learn/nobel/rohrer" },
    { label: "フリッツ・ゼルニケ（位相差顕微鏡）", href: "/learn/nobel/zernike" },
    { label: "中学理科（顕微鏡と細胞）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1986年10月15日）」",
      url: "https://www.nobelprize.org/prizes/physics/1986/press-release/",
    },
    {
      label: "NobelPrize.org「Ernst Ruska – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1986/ruska/facts/",
    },
    {
      label: "NobelPrize.org「Ernst Ruska – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1986/ruska/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
