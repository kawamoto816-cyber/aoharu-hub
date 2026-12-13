import type { NobelLaureate } from "../types";

// リチャード・ヘンダーソン（2017年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2017年 化学賞の press release、リチャード・ヘンダーソンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const RHENDERSON: NobelLaureate = {
  id: "rhenderson",
  group: "world",
  name: "リチャード・ヘンダーソン",
  reading: "りちゃーど・へんだーそん",
  nameEn: "Richard Henderson",
  year: 2017,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for developing cryo-electron microscopy for the high-resolution structure determination of biomolecules in solution",
  motivationJa:
    "液体の中の生体分子の形を高いこまかさで決める、クライオ電子顕微鏡の開発に対して（ジャック・デュボシェ、ヨアヒム・フランクと3人で受賞）",
  living: true,
  hitokoto:
    "電子顕微鏡で、たんぱく質の立体の像を初めて原子のこまかさで写したイギリスの科学者。10代のころ古い車を直した。",
  data: [
    ["生まれ", "1945年7月19日、イギリスのエディンバラ"],
    ["受賞", "2017年 ノーベル化学賞（デュボシェ、フランクと3分の1ずつ）"],
    ["受賞のときの所属", "MRC分子生物学研究所（イギリスのケンブリッジ）"],
    ["学び", "エディンバラ大学、1969年 ケンブリッジ大学で博士"],
    ["しごと", "1970年からイェール大学、1973年からMRC分子生物学研究所"],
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
      title: "子ども百科",
      body: "子ども向けの百科事典を読み、とくに「つくってみよう」のページが好きだった。",
    },
    {
      title: "古い車を直す",
      body: "10代のころ、友だちとお金を出しあって古い車を買い、直しながらエンジンのしくみを学んだ。",
    },
  ],
  impact: {
    lead: "クライオ電子顕微鏡は、生命の分子を見る大切な道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "原子のこまかさの像",
        value: "1990年",
        note: "たんぱく質の立体の像を原子のこまかさで写した。",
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
    { label: "ヨアヒム・フランク（同じ年に受賞）", href: "/learn/nobel/jfrank" },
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
      label: "NobelPrize.org「Richard Henderson – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2017/henderson/facts/",
    },
    {
      label: "NobelPrize.org「Richard Henderson – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2017/henderson/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
