import type { NobelLaureate } from "../types";

// エルヴィン・シュレーディンガー（1933年 物理学賞、ディラックと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1933年の summary）で確かめた（2026-12-05）。
// 「シュレーディンガーの猫」は読んだページにないので書かない。波動方程式の式そのものも書かない。
// ドイツを離れた年は facts（1934年）と biographical（1933年）でちがうので書かない。戦争・政治のことは書かない。
// 私生活のことは書かない。亡くなった場所は facts だけなので書かない。

export const SCHRODINGER: NobelLaureate = {
  id: "schrodinger",
  group: "world",
  name: "エルヴィン・シュレーディンガー",
  reading: "えるゔぃん・しゅれーでぃんがー",
  nameEn: "Erwin Schrödinger",
  year: 1933,
  field: "physics",
  share: 1 / 2,
  motivationEn: "for the discovery of new productive forms of atomic theory",
  motivationJa:
    "原子の理論の、新しく実りの多い形を見つけたことに対して（ディラックと半分ずつ）",
  living: false,
  hitokoto:
    "電子を「波」として考え、原子の中の電子のエネルギーを正しく計算できる「波動方程式」をつくった人。物理学のほか、哲学や生物学にも関心をもった。",
  photo: {
    src: "/media/nobel/schrodinger.jpg",
    width: 280,
    height: 396,
    alt: "めがねの男性の白黒の肖像写真",
    caption: "エルヴィン・シュレーディンガー（1933年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Erwin_Schr%C3%B6dinger_(1933).jpg",
    },
  },
  data: [
    ["生まれ", "1887年8月12日、オーストリアのウィーン"],
    ["亡くなった日", "1961年1月4日"],
    ["受賞", "1933年 ノーベル物理学賞（ディラックと半分ずつ）"],
    ["受賞のときの所属", "ベルリン大学"],
    ["学び", "1906〜1910年 ウィーン大学"],
    [
      "しごと",
      "チューリッヒ大学、1927年 ベルリン大学（プランクのあとをつぐ）、のちにアイルランドのダブリン高等研究所",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ボーアの原子の理論では、電子は決まった軌道のあいだを移るときに、決まった波長の光を出したり吸収したりする。水素の光はうまく説明できたが、もっと複雑な原子や分子には広げられなかった。",
      fig: "schrodinger-question",
    },
    {
      title: "どう考えたか",
      body: "シュレーディンガーは、電子のようなつぶは、つぶとしても波としても考えられる、という考えから出発した。そして、原子の出す光の色（スペクトル）は、波の「とくべつな値」を求める問題で決まるはずだと考えた。",
      fig: "schrodinger-wave",
    },
    {
      title: "どう確かめられたか",
      body: "1926年の前半、原子の中の電子のエネルギーの段（エネルギー準位）を正しく計算できる「波動方程式」をつくった。これは原子の理論の新しい形になった。",
      fig: "schrodinger-levels",
    },
  ],
  stories: [
    {
      title: "詩と文法も好き",
      body: "学校では、科学のほか、古典語の文法の論理的なところや、ドイツの詩が好きだった。データの丸暗記や、本だけで学ぶことはきらいだった。",
    },
    {
      title: "『生命とは何か』",
      body: "1944年、小さな本『生命とは何か』を書いた。この本はよく知られている。物理学のほか、哲学や生物学にも関心をもっていた。",
    },
    {
      title: "色の見え方も研究",
      body: "物理学のほか、固体の熱、原子の光、そして人が色をどう感じるかについても研究した。",
    },
  ],
  impact: {
    lead: "波動方程式は、原子や分子を計算する新しい道を開き、量子力学（原子の世界の物理学）の土台のひとつになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "波動方程式",
        value: "1926年",
        note: "原子の中の電子のエネルギーの段を正しく計算できた。",
        source: {
          label: "NobelPrize.org「Erwin Schrödinger – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1933/schrodinger/facts/",
        },
      },
      {
        label: "本『生命とは何か』",
        value: "1944年",
        note: "よく知られた小さな本。",
        source: {
          label: "NobelPrize.org「Erwin Schrödinger – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1933/schrodinger/biographical/",
        },
      },
    ],
    moneyNote:
      "波動方程式の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（物理・原子）", href: "/learn/ko-rika" },
    { label: "ボーア（原子のモデル）", href: "/learn/nobel/bohr" },
    { label: "ド・ブロイ（電子の波）", href: "/learn/nobel/broglie" },
    { label: "ハイゼンベルク（量子力学）", href: "/learn/nobel/heisenberg" },
    { label: "プランク（量子）", href: "/learn/nobel/planck" },
    { label: "ディラック（同じ年の受賞）", href: "/learn/nobel/dirac" },
    {
      label: "ボルン（波の方程式を確率で読みといた）",
      href: "/learn/nobel/born",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1933」",
      url: "https://www.nobelprize.org/prizes/physics/1933/summary/",
    },
    {
      label: "NobelPrize.org「Erwin Schrödinger – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1933/schrodinger/facts/",
    },
    {
      label: "NobelPrize.org「Erwin Schrödinger – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1933/schrodinger/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
