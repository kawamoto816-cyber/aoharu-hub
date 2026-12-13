import type { NobelLaureate } from "../types";

// ラルフ・スタインマン（2011年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2011年 生理学・医学賞の press release、ラルフ・スタインマンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const STEINMAN: NobelLaureate = {
  id: "steinman",
  group: "world",
  name: "ラルフ・スタインマン",
  reading: "らるふ・すたいんまん",
  nameEn: "Ralph M. Steinman",
  year: 2011,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for his discovery of the dendritic cell and its role in adaptive immunity",
  motivationJa:
    "樹状細胞と、獲得免疫でのその役わりを発見したことに対して（受賞の2分の1。残りはボイトラーとホフマン）",
  living: false,
  hitokoto:
    "獲得免疫のスイッチを入れる「樹状細胞」を見つけたカナダ生まれの医学者。受賞の発表の3日前に亡くなった。",
  data: [
    ["生まれ", "1943年1月14日、カナダのモントリオール"],
    ["亡くなった日", "2011年9月30日、アメリカのニューヨーク（受賞発表の3日前）"],
    ["受賞", "2011年 ノーベル生理学・医学賞（受賞の2分の1）"],
    ["受賞のときの所属", "ロックフェラー大学（アメリカのニューヨーク）"],
    ["学び", "1963年 マギル大学、1968年 ハーバード大学医学部で医学の学位"],
    ["しごと", "1970年からロックフェラー大学（1988年 教授）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "体には2つの守りがある。はじめに病原体と戦う「自然免疫」と、病原体を覚えてねらいうちする「獲得免疫」だ。自然免疫がどうやって病原体に気づくのか、2つの守りがどうつながるのかは、なぞだった。",
      fig: "imm-two",
    },
    {
      title: "どう考えたか",
      body: "1996年、ホフマンはショウジョウバエで、Toll という遺伝子がないと細菌やカビから身を守れないことを見つけた。1998年、ボイトラーはマウスで、よくにた受容体（Toll 様受容体）が細菌の成分を感じとるセンサーであることを示した。1973年、スタインマンは、獲得免疫のスイッチを入れる「樹状細胞」を見つけていた。",
      fig: "imm-sensor",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、この発見が、よりよいワクチン、がんとたたかう免疫の力を高める方法、感染症や炎症の病気の予防や治療などにつながると書いている。",
      fig: "imm-use",
    },
  ],
  stories: [
    {
      title: "高校で科学に",
      body: "高校のころから、科学に興味をもつようになった。",
    },
    {
      title: "のびちぢみする細胞",
      body: "見つけた樹状細胞は、細いえだをのばしたり、ひっこめたりする、それまで知られていなかった免疫の細胞だった。",
    },
    {
      title: "100人以上を育てる",
      body: "100人をこえる若い研究者や大学院生を育てた。",
    },
  ],
  impact: {
    lead: "免疫のスイッチの発見は、ワクチンや治療の研究を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "樹状細胞",
        value: "1973年",
        note: "獲得免疫のスイッチを入れる樹状細胞を見つけた。",
        source: {
          label: "NobelPrize.org「Press release（2011年10月3日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2011/press-release/",
        },
      },
      {
        label: "発表の前に",
        value: "2011年",
        note: "ノーベル財団は、受賞を決めたとき亡くなったことを知らなかったと書いている。",
        source: {
          label: "NobelPrize.org「Ralph M. Steinman – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/2011/steinman/facts/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ブルース・ボイトラー（同じ年に受賞）", href: "/learn/nobel/beutler" },
    { label: "ジュール・ホフマン（同じ年に受賞）", href: "/learn/nobel/jhoffmann" },
    { label: "ロルフ・ツィンカーナーゲル（免疫の研究）", href: "/learn/nobel/zinkernagel" },
    { label: "中学理科（体を守るしくみ）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2011年10月3日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2011/press-release/",
    },
    {
      label: "NobelPrize.org「Ralph M. Steinman – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2011/steinman/facts/",
    },
    {
      label: "NobelPrize.org「Ralph M. Steinman – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2011/steinman/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
