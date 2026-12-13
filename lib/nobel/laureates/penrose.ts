import type { NobelLaureate } from "../types";

// ロジャー・ペンローズ（2020年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2020年 物理学賞の press release、ロジャー・ペンローズの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// ブラックホールの証明の年は press release の1965年1月にした。facts は1964年と書いており、資料によってちがう。
// いっしょに受賞したアンドレア・ゲズは biographical が読めなかったため、ページの作成を保留している。

export const PENROSE: NobelLaureate = {
  id: "penrose",
  group: "world",
  name: "ロジャー・ペンローズ",
  reading: "ろじゃー・ぺんろーず",
  nameEn: "Roger Penrose",
  year: 2020,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for the discovery that black hole formation is a robust prediction of the general theory of relativity",
  motivationJa:
    "ブラックホールができることが一般相対性理論のたしかな予言であることを発見したことに対して（受賞の2分の1。残りはゲンツェルとゲズ）",
  living: true,
  hitokoto:
    "数学で、ブラックホールが自然にできることを示したイギリスの数学者・物理学者。子どものころから動くしかけをつくるのが大すきだった。",
  data: [
    ["生まれ", "1931年8月8日、イギリスのコルチェスター"],
    ["受賞", "2020年 ノーベル物理学賞（受賞の2分の1）"],
    ["受賞のときの所属", "オックスフォード大学（イギリス）"],
    ["学び", "1952年 ロンドン大学ユニバーシティ・カレッジ（数学）、1957年 ケンブリッジ大学で博士"],
    ["しごと", "ケンブリッジ大学セント・ジョンズ・カレッジの研究員、オックスフォード大学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ブラックホールは、光さえぬけ出せないほど重力が強い天体だ。でも、それが本当に自然にできるのか、わたしたちの銀河の中心に何があるのかは、なぞだった。",
      fig: "bh-question",
    },
    {
      title: "どう考えたか",
      body: "1965年1月、ペンローズは、数学を使って、ブラックホールが一般相対性理論から自然にできることを示した。1990年代のはじめから、ゲンツェルとゲズのグループは、天の川銀河の中心（いて座A*）のまわりの星の動きを調べた。",
      fig: "bh-theory",
    },
    {
      title: "どう確かめられたか",
      body: "中心の近くの星は、太陽の約400万倍の重さの見えない天体のまわりを、ものすごい速さで回っていた。その天体は太陽系より小さい場所におさまっている。ノーベル財団の発表は、これを説明できるのは今のところ超大質量ブラックホールだけだと書いている。",
      fig: "bh-center",
    },
  ],
  stories: [
    {
      title: "手づくりのパズル",
      body: "学生のころ、透明な板を切って、組み合わせると正四面体になる6つのピースのパズルをつくった。大学院生が解くのに5時間以上かかった。",
    },
    {
      title: "動くしかけ",
      body: "子どものころ、いつでも使えるカレンダーや月の満ち欠けの時計、自分で話を書いた飛び出す絵本など、動くしかけをつくった。",
    },
    {
      title: "ありえない図形",
      body: "エッシャーの絵にひかれ、「ありえない図形」を考えた。",
    },
  ],
  impact: {
    lead: "ブラックホールの研究は、重力の理解を深め、宇宙の新しいなぞを生み出しています。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ブラックホールができる証明",
        value: "1965年1月",
        note: "数学で、ブラックホールが自然にできることを示した。",
        source: {
          label: "NobelPrize.org「Press release（2020年10月6日）」",
          url: "https://www.nobelprize.org/prizes/physics/2020/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ラインハルト・ゲンツェル（同じ年に受賞）", href: "/learn/nobel/genzel" },
    { label: "アルベルト・アインシュタイン（一般相対性理論）", href: "/learn/nobel/einstein" },
    { label: "スブラマニアン・チャンドラセカール（星の一生）", href: "/learn/nobel/chandrasekhar" },
    { label: "中学理科（地球と宇宙）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2020年10月6日）」",
      url: "https://www.nobelprize.org/prizes/physics/2020/press-release/",
    },
    {
      label: "NobelPrize.org「Roger Penrose – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2020/penrose/facts/",
    },
    {
      label: "NobelPrize.org「Roger Penrose – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2020/penrose/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
