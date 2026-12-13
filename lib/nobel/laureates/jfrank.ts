import type { NobelLaureate } from "../types";

// ヨアヒム・フランク（2017年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2017年 化学賞の press release、ヨアヒム・フランクの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const JFRANK: NobelLaureate = {
  id: "jfrank",
  group: "world",
  name: "ヨアヒム・フランク",
  reading: "よあひむ・ふらんく",
  nameEn: "Joachim Frank",
  year: 2017,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for developing cryo-electron microscopy for the high-resolution structure determination of biomolecules in solution",
  motivationJa:
    "液体の中の生体分子の形を高いこまかさで決める、クライオ電子顕微鏡の開発に対して（ジャック・デュボシェ、リチャード・ヘンダーソンと3人で受賞）",
  living: true,
  hitokoto:
    "たくさんのぼやけた画像から、くっきりした3次元の形をつくる方法を開発したドイツ生まれの科学者。子どものころ、石けん箱に入る小さなラジオをつくった。",
  data: [
    ["生まれ", "1940年9月12日、ドイツのジーゲン"],
    ["受賞", "2017年 ノーベル化学賞（デュボシェ、ヘンダーソンと3分の1ずつ）"],
    ["受賞のときの所属", "コロンビア大学（アメリカ）"],
    ["学び", "フライブルク大学、ミュンヘン大学、1970年 ミュンヘン工科大学で博士"],
    ["しごと", "アメリカとヨーロッパのいくつかの研究所、2008年からコロンビア大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "電子顕微鏡は、ふつうの顕微鏡よりずっと小さいものを見られる。でも中を真空にするので、水をふくむ生き物の分子はこわれてしまい、そのままの形を見るのはむずかしかった。",
      fig: "cryo-vacuum",
    },
    {
      title: "どう考えたか",
      body: "1975〜86年、フランクは、ぼやけた2次元の画像をたくさん組み合わせて、くっきりした3次元の形をつくる方法を開発した。1980年代のはじめ、デュボシェは水をとても速くこおらせ、ガラスのような氷で分子をつつむ方法を見つけた。1990年、ヘンダーソンは、たんぱく質の立体の像を原子のこまかさで写した。",
      fig: "cryo-method",
    },
    {
      title: "どう確かめられたか",
      body: "2013年には、原子のこまかさで見ることがふつうにできるようになった。ノーベル財団の発表は、この方法（クライオ電子顕微鏡）が、生命の化学の理解とくすりの開発に欠かせないと書いている。",
      fig: "cryo-use",
    },
  ],
  stories: [
    {
      title: "石けん箱のラジオ",
      body: "おこづかいで部品を買い、石けん箱に入るほど小さなラジオをつくった。",
    },
    {
      title: "はじめの数音で",
      body: "クラシックの交響曲を、はじめの数音を聞くだけで当てられるようになった。",
    },
    {
      title: "20さつの百科事典",
      body: "子どものころ、20さつの百科事典を読みふけった。",
    },
  ],
  impact: {
    lead: "クライオ電子顕微鏡は、生命の分子を見る大切な道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "画像の組み合わせ",
        value: "1975〜86年",
        note: "ぼやけた2次元の画像から3次元の形をつくる方法を開発した。",
        source: {
          label: "NobelPrize.org「Press release（2017年10月4日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2017/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジャック・デュボシェ（同じ年に受賞）", href: "/learn/nobel/dubochet" },
    { label: "リチャード・ヘンダーソン（同じ年に受賞）", href: "/learn/nobel/rhenderson" },
    { label: "エルンスト・ルスカ（電子顕微鏡）", href: "/learn/nobel/ruska" },
    { label: "アーロン・クルーグ（電子顕微鏡で結晶を見る）", href: "/learn/nobel/klug" },
    { label: "中学理科（生物のからだと細胞）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2017年10月4日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2017/press-release/",
    },
    {
      label: "NobelPrize.org「Joachim Frank – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2017/frank/facts/",
    },
    {
      label: "NobelPrize.org「Joachim Frank – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2017/frank/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
