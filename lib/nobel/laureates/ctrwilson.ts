import type { NobelLaureate } from "../types";

// C・T・R・ウィルソン（1927年 物理学賞、コンプトンと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1927年の summary）で確かめた（2026-12-05）。
// 霧箱をつくった年は facts（1911年）と biographical（1911年はじめに最初の飛跡、1923年に完成）で言い方がちがうので、
// 「1911年はじめに初めて飛跡を見て写真にとった」と書く。「過飽和」という言葉は読んだページにないので使わない。
// 亡くなった場所は facts だけなので書かない。

export const CTRWILSON: NobelLaureate = {
  id: "ctrwilson",
  group: "world",
  name: "C・T・R・ウィルソン",
  reading: "しー・てぃー・あーる・うぃるそん",
  nameEn: "Charles Thomson Rees Wilson",
  year: 1927,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for his method of making the paths of electrically charged particles visible by condensation of vapour",
  motivationJa:
    "水蒸気を水のつぶにして、電気をもったつぶの通り道を目に見えるようにした方法に対して（コンプトンと半分ずつ）",
  living: false,
  hitokoto:
    "「霧箱」をつくった人。目に見えないほど小さなつぶが通ったあとに、雲のすじをつくって、写真にとれるようにした。",
  photo: {
    src: "/media/nobel/ctrwilson.jpg",
    width: 280,
    height: 396,
    alt: "男性の白黒の肖像写真",
    caption: "C・T・R・ウィルソン（1927年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "AB Lagrelius & Westphal",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:CTR_Wilson.jpg",
    },
  },
  data: [
    [
      "生まれ",
      "1869年2月14日、イギリス（スコットランド）のエディンバラ近くのグレンコース",
    ],
    ["亡くなった日", "1959年11月15日"],
    ["受賞", "1927年 ノーベル物理学賞（コンプトンと半分ずつ）"],
    ["受賞のときの所属", "ケンブリッジ大学"],
    [
      "学び",
      "マンチェスターのオーウェンズ・カレッジ、ケンブリッジ大学（1892年 卒業）",
    ],
    [
      "しごと",
      "1900年からケンブリッジ大学のキャベンディッシュ研究所で教える、1925年 ケンブリッジ大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "放射線を出す物質から飛び出す小さなつぶや、電子の通り道は、目に見えない。どうすれば、その通り道を見ることができるだろうか。",
      fig: "ctrwilson-question",
    },
    {
      title: "どう考えたか",
      body: "空気と水蒸気をまぜて、体積をふやす（ふくらませる）と、小さな水のつぶができる。空気に電気をもったつぶ（イオン）があると、水のつぶは、とくにそのまわりにできる。ウィルソンはこの性質を使おうと考えた。",
      fig: "ctrwilson-drop",
    },
    {
      title: "どう確かめられたか",
      body: "1911年のはじめ、ガラスの箱（霧箱）の中で、アルファ線やベータ線のつぶ、電子の通り道を、初めて目で見て写真にとった。つぶが通ったあとにできたイオンに水のつぶがつき、通り道が雲のすじとして見えたのだ。",
      fig: "ctrwilson-track",
    },
  ],
  stories: [
    {
      title: "山の上で見た光の輪",
      body: "1894年の夏、スコットランドのベン・ネビス山の山頂で、霧や雲にうつった影のまわりに、色のついた光の輪が見えるのに心をうばわれた。それを実験室でつくってみようとしたことが、霧箱の研究の始まりだった。",
    },
    {
      title: "コンプトン効果をささえる",
      body: "霧箱は、いっしょに受賞したコンプトンの発見で、はねとばされた電子の通り道を見せて、コンプトン効果を確かなものにした。その後も、陽電子の発見など、多くの発見に使われた。",
    },
    {
      title: "かみなりの電気",
      body: "気象にも関心があり、空気の中の電気や、かみなり雲の電気を長く研究した。最後に書いた論文も、かみなり雲の電気の理論だった。",
    },
  ],
  impact: {
    lead: "霧箱は、目に見えないつぶの動きを見せる道具として、原子や原子核の研究に使われました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "初めての飛跡の写真",
        value: "1911年",
        note: "アルファ線やベータ線のつぶ、電子の通り道を写真にとった。",
        source: {
          label: "NobelPrize.org「C.T.R. Wilson – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1927/wilson/biographical/",
        },
      },
      {
        label: "ラザフォードの言葉",
        value: "科学の歴史で最も独創的な装置",
        note: "ラザフォードは霧箱をこう評した。",
        source: {
          label: "NobelPrize.org「C.T.R. Wilson – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1927/wilson/biographical/",
        },
      },
    ],
    moneyNote:
      "霧箱の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（放射線）", href: "/learn/chu-rika" },
    { label: "コンプトン（コンプトン効果）", href: "/learn/nobel/compton" },
    { label: "ラザフォード（原子核）", href: "/learn/nobel/rutherford" },
    {
      label: "ブラケット（霧箱で宇宙線や対生成を写した）",
      href: "/learn/nobel/blackett",
    },
    { label: "グレーザー（泡箱を発明）", href: "/learn/nobel/glaser" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1927」",
      url: "https://www.nobelprize.org/prizes/physics/1927/summary/",
    },
    {
      label: "NobelPrize.org「C.T.R. Wilson – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1927/wilson/facts/",
    },
    {
      label: "NobelPrize.org「C.T.R. Wilson – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1927/wilson/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
