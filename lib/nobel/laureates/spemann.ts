import type { NobelLaureate } from "../types";

// ハンス・シュペーマン（1935年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1935年の summary）で確かめた（2026-12-05）。
// 胚を使った実験のくわしいこと（移植の方法など）は書かない。
// 亡くなった日は facts（9月12日）と biographical（9月9日）でちがうので「1941年9月」とだけ書く。
// 発見の年は facts が「1920年ごろ」、biographical が「1924年」なので、それぞれ出典どおりに書きわける。

export const SPEMANN: NobelLaureate = {
  id: "spemann",
  group: "world",
  name: "ハンス・シュペーマン",
  reading: "はんす・しゅぺーまん",
  nameEn: "Hans Spemann",
  year: 1935,
  field: "medicine",
  share: 1,
  motivationEn:
    "for his discovery of the organizer effect in embryonic development",
  motivationJa:
    "胚の発生における「形成体（オーガナイザー）」のはたらきの発見に対して（単独受賞）",
  living: false,
  hitokoto:
    "1つの細胞から体ができていくとき、まわりの細胞に「ここはこうなれ」とまとめる役目をする場所「形成体（オーガナイザー）」が胚の中にあることを見つけた人。",
  photo: {
    src: "/media/nobel/spemann.jpg",
    width: 280,
    height: 396,
    alt: "ひげの男性の白黒の肖像写真",
    caption: "ハンス・シュペーマン（1935年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "作者不明（ノーベル財団の資料）",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Hans_Spemann_nobel.jpg",
    },
  },
  data: [
    ["生まれ", "1869年6月27日、ドイツのシュトゥットガルト"],
    ["亡くなった日", "1941年9月"],
    ["受賞", "1935年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "フライブルク大学"],
    [
      "学び",
      "ハイデルベルク大学、ミュンヘン大学、ヴュルツブルク大学（1895年 学位）",
    ],
    [
      "しごと",
      "1908年 ロストック大学の教授、1919年 フライブルク大学の動物学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "生き物は1つの細胞から始まり、分裂をくり返して「胚」になる。胚からは、脳や口、骨、腸などができていく。体のどの部分がどこにできるかは、どのように決まるのだろうか。",
      fig: "spemann-question",
    },
    {
      title: "どう考えたか",
      body: "シュペーマンは1920年ごろ、細いガラス管や、子どもの髪の毛で作った小さな輪を使って、カエルの胚のいろいろな部分を動かして調べた。すると、まわりに合わせて変わる細胞と、まわりを「まとめる」はたらきをもつ細胞があることがわかった。",
      fig: "spemann-tools",
    },
    {
      title: "どう確かめられたか",
      body: "1924年、ヒルデ・マンゴルトとともに、胚の中に、まわりの細胞をまとめて新しい体のもとをつくらせる場所があることを見つけた。シュペーマンはこの場所を「形成体（オーガナイザー）」と名づけた。",
      fig: "spemann-organizer",
    },
  ],
  stories: [
    {
      title: "本屋さんから研究者へ",
      body: "父は出版社をいとなんでいた。学校を出たあと、父の仕事を手伝い、本屋でも働いてから、大学で医学を学びはじめた。",
    },
    {
      title: "レントゲンにも学ぶ",
      body: "ヴュルツブルク大学では、動物学、植物学、物理学を学んだ。学位をとるときの先生の中には、X線を見つけたレントゲンもいた。",
    },
    {
      title: "前は頭、後ろはしっぽ",
      body: "形成体の前の部分は頭の部分を、後ろの部分はしっぽの部分を作りやすいこともわかった。1938年には本『胚の発生と誘導』を書いた。",
    },
  ],
  impact: {
    lead: "形成体の発見は、胚の中で体がどのようにできていくかの研究を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "形成体の発見",
        value: "1924年",
        note: "ヒルデ・マンゴルトとともに見つけた。",
        source: {
          label: "NobelPrize.org「Hans Spemann – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1935/spemann/biographical/",
        },
      },
      {
        label: "胚の部分を動かす実験",
        value: "1920年ごろ",
        note: "細いガラス管や子どもの髪の毛の輪を道具にした。",
        source: {
          label: "NobelPrize.org「Hans Spemann – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1935/spemann/facts/",
        },
      },
    ],
    moneyNote:
      "発生の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（生物の成長とふえ方）", href: "/learn/chu-rika" },
    { label: "レントゲン（先生）", href: "/learn/nobel/rontgen" },
    { label: "モーガン（遺伝）", href: "/learn/nobel/morgan" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1935」",
      url: "https://www.nobelprize.org/prizes/medicine/1935/summary/",
    },
    {
      label: "NobelPrize.org「Hans Spemann – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1935/spemann/facts/",
    },
    {
      label: "NobelPrize.org「Hans Spemann – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1935/spemann/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
