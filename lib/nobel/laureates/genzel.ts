import type { NobelLaureate } from "../types";

// ラインハルト・ゲンツェル（2020年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2020年 物理学賞の press release、ラインハルト・ゲンツェルの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// いっしょに受賞したアンドレア・ゲズは biographical が読めなかったため、ページの作成を保留している。

export const GENZEL: NobelLaureate = {
  id: "genzel",
  group: "world",
  name: "ラインハルト・ゲンツェル",
  reading: "らいんはると・げんつぇる",
  nameEn: "Reinhard Genzel",
  year: 2020,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for the discovery of a supermassive compact object at the centre of our galaxy",
  motivationJa:
    "わたしたちの銀河の中心にある、とても重くて小さな天体の発見に対して（アンドレア・ゲズと4分の1ずつ。残りの2分の1はペンローズ）",
  living: true,
  hitokoto:
    "天の川銀河の中心のまわりの星を調べ、超大質量ブラックホールの証拠を見つけたドイツの天文学者。若いころはやり投げの選手だった。",
  data: [
    ["生まれ", "1952年3月24日、ドイツのバート・ホンブルク"],
    ["受賞", "2020年 ノーベル物理学賞（ゲズと4分の1ずつ）"],
    ["受賞のときの所属", "マックス・プランク地球外物理学研究所（ドイツ）、カリフォルニア大学バークレー校（アメリカ）"],
    ["学び", "フライブルク大学、1978年 ボン大学で博士"],
    ["しごと", "1978〜80年 ハーバード・スミソニアン天体物理学センター、カリフォルニア大学バークレー校、1986年からマックス・プランク地球外物理学研究所の所長"],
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
      title: "やり投げの選手",
      body: "ドイツでも指おりの若いやり投げの選手で、全国のジュニアチームで練習していた。",
    },
    {
      title: "山歩き",
      body: "山歩きが大すきで、2002年には300キロメートルをこえる山道を歩きとおした。",
    },
    {
      title: "自分で鏡をみがく",
      body: "研究室で、望遠鏡の鏡を自分でみがいた。",
    },
  ],
  impact: {
    lead: "ブラックホールの研究は、重力の理解を深め、宇宙の新しいなぞを生み出しています。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "銀河の中心の天体",
        value: "1990年代のはじめから",
        note: "銀河の中心のまわりの星の動きを調べた。",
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
    { label: "ロジャー・ペンローズ（同じ年に受賞）", href: "/learn/nobel/penrose" },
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
      label: "NobelPrize.org「Reinhard Genzel – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2020/genzel/facts/",
    },
    {
      label: "NobelPrize.org「Reinhard Genzel – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2020/genzel/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
