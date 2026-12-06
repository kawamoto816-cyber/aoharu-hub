import type { NobelLaureate } from "../types";

// ヴァルター・ボーテ（1954年 物理学賞、半分。のこり半分はボルン）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical）で確かめた（2026-12-06）。
// 同時計数法の年は「1925年」（facts）と「1924年にガイガーと発表」（biographical）で書き方がちがうので、出典名をつけて書く。
// 亡くなった場所は facts と biographical の両方にあるが、ほかの人とそろえて書かない。病気のこと、戦争と捕虜のことは書かない。
// 写真は1954年の受賞のときの肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン、ノーベル財団。撮影者の名前はのっていない）。

export const BOTHE: NobelLaureate = {
  id: "bothe",
  group: "world",
  name: "ヴァルター・ボーテ",
  reading: "ゔぁるたー・ぼーて",
  nameEn: "Walther Bothe",
  year: 1954,
  field: "physics",
  share: 1 / 2,
  motivationEn: "for the coincidence method and his discoveries made therewith",
  motivationJa:
    "同時計数法と、その方法を使ってなしとげた発見に対して（ボルンと半分ずつ）",
  living: false,
  hitokoto:
    "2本の計数管が「同時に」反応したときだけ数える「同時計数法」を考え出した人。宇宙線の研究や、原子核を調べる学問の土台になった。",
  photo: {
    src: "/media/nobel/bothe.jpg",
    width: 280,
    height: 396,
    alt: "白いシャツに黒いネクタイの男性の白黒の肖像写真",
    caption: "ヴァルター・ボーテ（1954年）",
    credit: {
      via: "Wikimedia Commons",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Bothe.jpg",
    },
  },
  data: [
    ["生まれ", "1891年1月8日、ドイツのオラーニエンブルク（ベルリンの近く）"],
    ["亡くなった日", "1957年2月8日"],
    ["受賞", "1954年 ノーベル物理学賞（ボルンとともに。半分）"],
    [
      "受賞のときの所属",
      "ハイデルベルク大学、マックス・プランク医学研究所（ドイツ）",
    ],
    ["学び", "ベルリン大学で物理学（1908〜1912年）。プランクの教え子"],
    [
      "しごと",
      "1913年 ベルリンの国立物理工学研究所、1930年 ギーセン大学の教授、1932年 ハイデルベルク大学の物理学研究所の所長、1934年 カイザー・ヴィルヘルム医学研究所の物理学研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "計数管は、粒子が中を通ると電気の信号（パルス）を出す道具。でも、1本だけでは、通った粒子がどこから来て、どの向きに進んだのかまではわからない。",
      fig: "bothe-counter",
    },
    {
      title: "どう考えたか",
      body: "2本の計数管をつないで、両方が「同時に」反応したときだけ記録するようにした。同時に反応するのは、同じできごとから出た粒子か、2本のあいだを一瞬で通りぬけるほど速い粒子のときだ。facts では1925年、biographical では1924年にガイガーと発表したとされている。",
      fig: "bothe-coincidence",
    },
    {
      title: "どう確かめられたか",
      body: "計数管をならべれば、決まった向きに進む粒子だけを選んで数えられる。ボーテはこの方法で宇宙線を調べ、粒子と光の粒がぶつかるときもエネルギーが保存されることを示した。この発見は、原子核を調べる学問（原子核分光学）の土台になった。",
      fig: "bothe-cosmic",
    },
  ],
  stories: [
    {
      title: "中性子の発見につながった実験",
      body: "1930年、ベッカーとともに、ベリリウムなどにアルファ線を当てると、とても通りぬける力の強い放射線が出ることを見つけた。これが、1932年のチャドウィックによる中性子の発見につながった。",
    },
    {
      title: "ピアノと油絵",
      body: "音楽と絵が大好きだった。ピアノをひき、とくにバッハとベートーベンを好んだ。休みには山へ出かけて、油絵や水彩画をかいた。",
    },
    {
      title: "研究室ではきびしく、家ではあたたかく",
      body: "研究室では、きびしく要求の多い先生だった。いっぽう夜の家では、妻とともにお客さんをあたたかくもてなした。",
    },
  ],
  impact: {
    lead: "「同時に起きたことだけを数える」という方法で、目に見えない粒子の動きを調べる道を開きました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "同時計数法",
        value: "1924〜1925年",
        note: "2本の計数管が同時に反応したときだけ記録する方法（年は資料によってちがう）。",
        source: {
          label: "NobelPrize.org「Walther Bothe – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1954/bothe/facts/",
        },
      },
      {
        label: "宇宙線の研究",
        value: "1929年",
        note: "コールヘルスターとともに、宇宙線の中に物を通りぬける電気をもった粒子があることを示した。",
        source: {
          label: "NobelPrize.org「Walther Bothe – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1954/bothe/biographical/",
        },
      },
    ],
    moneyNote:
      "同時計数法の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（電流と放射線）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子核と放射線）", href: "/learn/ko-rika" },
    { label: "ボルン（いっしょに受賞）", href: "/learn/nobel/born" },
    {
      label: "チャドウィック（中性子を発見）",
      href: "/learn/nobel/chadwick",
    },
    { label: "コンプトン（コンプトン効果）", href: "/learn/nobel/compton" },
    { label: "プランク（ベルリン大学での先生）", href: "/learn/nobel/planck" },
    { label: "ヘス（宇宙線を発見）", href: "/learn/nobel/hess" },
    {
      label: "チェレンコフ（速い粒子を調べる検出器）",
      href: "/learn/nobel/cherenkov",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Walther Bothe – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1954/bothe/facts/",
    },
    {
      label: "NobelPrize.org「Walther Bothe – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1954/bothe/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
