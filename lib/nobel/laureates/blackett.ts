import type { NobelLaureate } from "../types";

// パトリック・ブラケット（1948年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1948年の summary）で確かめた（2026-12-05）。
// 亡くなった場所は facts だけなので書かない。海軍や戦争、政治にかかわる部分は書かない。
// 写真は1948年の肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン、ノーベル財団）。

export const BLACKETT: NobelLaureate = {
  id: "blackett",
  group: "world",
  name: "パトリック・ブラケット",
  reading: "ぱとりっく・ぶらけっと",
  nameEn: "Patrick Maynard Stuart Blackett",
  year: 1948,
  field: "physics",
  share: 1,
  motivationEn:
    "for his development of the Wilson cloud chamber method, and his discoveries therewith in the fields of nuclear physics and cosmic radiation",
  motivationJa:
    "ウィルソンの霧箱の方法を発展させ、それを使って原子核物理学と宇宙線の分野で発見をしたことに対して（単独受賞）",
  living: false,
  hitokoto:
    "霧箱とガイガー計数管をつないで、「宇宙線に自分で写真をとらせる」しかけをつくった人。光から電子と陽電子のペアが生まれるようすをとらえた。",
  photo: {
    src: "/media/nobel/blackett.jpg",
    width: 280,
    height: 396,
    alt: "スーツを着た男性の白黒の肖像写真",
    caption: "パトリック・ブラケット（1948年）",
    credit: {
      via: "Wikimedia Commons",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Blackett.jpg",
    },
  },
  data: [
    ["生まれ", "1897年11月18日、イギリスのロンドン"],
    ["亡くなった日", "1974年7月13日"],
    ["受賞", "1948年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "マンチェスター大学（イギリス）"],
    ["学び", "ケンブリッジ大学（ラザフォードのもとで物理を学び、1921年 卒業）"],
    [
      "しごと",
      "1924〜1925年 ドイツのゲッティンゲンでフランクと研究、1933年 ロンドンのバークベック・カレッジの教授、1937年 マンチェスター大学の教授、1953年 インペリアル・カレッジの物理学科長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "霧箱は、電気をおびた小さな粒が通ると、そのあとに霧のすじがのこる装置。宇宙からくる粒（宇宙線）は、いつ通るかわからない。どうすれば、粒が通ったその瞬間をうまく写真にとれるのだろうか。",
      fig: "blackett-question",
    },
    {
      title: "どう考えたか",
      body: "1932年、ブラケットはオキャリーニとともに、霧箱をガイガー計数管とつないだ。2本の計数管が同時に粒を感じたときだけ霧箱が動くようにして、粒が通ったちょうどそのときに写真がとれるようにした。",
      fig: "blackett-counter",
    },
    {
      title: "どう確かめられたか",
      body: "1933年の春、プラスの電子（陽電子）とマイナスの電子が、ほぼ同じ数ずつ「シャワー」のように出てくる写真をとらえた。アンダーソンの陽電子の発見を確かめ、ガンマ線（光）から電子と陽電子のペアが生まれる「対生成」を示した。",
      fig: "blackett-pair",
    },
  ],
  stories: [
    {
      title: "窒素が酸素に変わる写真",
      body: "1924年、霧箱を使って、窒素の原子核が酸素の仲間（同位体）に変わるようすを、はじめて写真にとらえた。",
    },
    {
      title: "宇宙線に写真をとらせる",
      body: "計数管とつないだ霧箱は、「宇宙線に自分の写真をとらせる」すぐれた発明だといわれた。",
    },
    {
      title: "山の上の天文台へ",
      body: "マンチェスターのブラケットのグループは、1947年に新しい種類の粒を見つけた。その後、宇宙線が強い高い場所で調べるため、磁石と霧箱をピレネー山脈のピク・デュ・ミディ天文台へ運んだ。のちには、岩石にのこる磁気から地球の磁場の歴史も調べた。",
    },
  ],
  impact: {
    lead: "霧箱を使って、宇宙線や原子核の中で起きることを目で見られる写真にしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "計数管と霧箱をつなぐ",
        value: "1932年",
        note: "粒が通ったちょうどそのときに写真がとれるようになった。",
        source: {
          label: "NobelPrize.org「Patrick M.S. Blackett – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1948/blackett/facts/",
        },
      },
      {
        label: "電子と陽電子のペア",
        value: "1933年",
        note: "高いエネルギーの光から、電子と陽電子のペアができることを示した。",
        source: {
          label: "NobelPrize.org「Patrick M.S. Blackett – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1948/blackett/biographical/",
        },
      },
    ],
    moneyNote:
      "霧箱の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
    {
      label: "C.T.R.ウィルソン（霧箱を発明）",
      href: "/learn/nobel/ctrwilson",
    },
    {
      label: "アンダーソン（陽電子を発見）",
      href: "/learn/nobel/canderson",
    },
    { label: "ディラック（陽電子の予言）", href: "/learn/nobel/dirac" },
    {
      label: "ラザフォード（ケンブリッジでの先生）",
      href: "/learn/nobel/rutherford",
    },
    {
      label: "フランク（ゲッティンゲンでいっしょに研究）",
      href: "/learn/nobel/franck",
    },
    { label: "ヘス（宇宙線）", href: "/learn/nobel/hess" },
    {
      label: "パウエル（写真の乳剤で宇宙線を調べた）",
      href: "/learn/nobel/powell",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1948」",
      url: "https://www.nobelprize.org/prizes/physics/1948/summary/",
    },
    {
      label: "NobelPrize.org「Patrick M.S. Blackett – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1948/blackett/facts/",
    },
    {
      label: "NobelPrize.org「Patrick M.S. Blackett – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1948/blackett/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
