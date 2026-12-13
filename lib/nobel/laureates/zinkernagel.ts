import type { NobelLaureate } from "../types";

// ロルフ・ツィンカーナーゲル（1996年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1996年 生理学・医学賞の press release、ロルフ・ツィンカーナーゲルの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const ZINKERNAGEL: NobelLaureate = {
  id: "zinkernagel",
  group: "world",
  name: "ロルフ・ツィンカーナーゲル",
  reading: "ろるふ・つぃんかーなーげる",
  nameEn: "Rolf M. Zinkernagel",
  year: 1996,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries concerning the specificity of the cell mediated immune defence",
  motivationJa:
    "細胞による免疫が、相手を見分けるしくみについての発見に対して（ピーター・ドハーティと2分の1ずつ）",
  living: true,
  hitokoto:
    "ドハーティといっしょに、免疫の細胞が「自分」と「よそもの」の目じるしを同時に見分けていることを見つけたスイスの医学者。",
  data: [
    ["生まれ", "1944年1月6日、スイスのバーゼル"],
    ["受賞", "1996年 ノーベル生理学・医学賞（ドハーティと2分の1ずつ）"],
    ["受賞のときの所属", "チューリッヒ大学 実験免疫学研究所（スイス）"],
    ["学び", "1962年 バーゼルのギムナジウムを卒業、バーゼル大学医学部（1968年 医師の試験）、1975年 オーストラリア国立大学で博士"],
    ["しごと", "1970年からローザンヌ大学、1973〜75年 キャンベラのジョン・カーティン医学研究所、1975年からアメリカのスクリプス研究所、1979年からチューリッヒ大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ウイルスに感染した細胞は、免疫の細胞（キラーT細胞）にこわされる。でも、T細胞がどうやって、感染した細胞を見分けているのかはわかっていなかった。",
      fig: "tcell-question",
    },
    {
      title: "どう考えたか",
      body: "1973〜75年、オーストラリアのキャンベラで、ドハーティとツィンカーナーゲルはネズミを調べた。キラーT細胞は、ウイルスの目じるしと、その体の細胞の目じるし（組織適合抗原）の両方を見分けたときだけ、感染した細胞をこわすことを見つけた。",
      fig: "tcell-both",
    },
    {
      title: "どう確かめられたか",
      body: "「自分」と「よそもの」の両方を同時に見分けるというこの発見は、免疫のしくみの理解を大きく進めた。ノーベル財団の発表は、よりよいワクチンづくりや、リウマチや糖尿病などの病気の理解にも役立つと書いている。",
      fig: "tcell-use",
    },
  ],
  stories: [
    {
      title: "大昔のバーゼル",
      body: "学校のころ、趣味でバーゼルのあたりの大昔の歴史を学んだ。",
    },
    {
      title: "家具づくりとかじ屋",
      body: "学校とならんで、家具づくりやかじ屋の手仕事の講座をとった。ダンスやアルプスの山歩きも楽しんだ。",
    },
    {
      title: "うまくいかない実験から",
      body: "1970〜72年ごろ、実験がうまくいかずくやしい思いをしたが、そこから実験のやり方を学んだという。",
    },
  ],
  impact: {
    lead: "T細胞が相手を見分けるしくみがわかり、ワクチンや病気の研究が進みました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "2つの目じるしを見分ける",
        value: "1973年",
        note: "キラーT細胞が、ウイルスと自分の細胞の目じるしの両方を見分けることを示した。",
        source: {
          label: "NobelPrize.org「Rolf M. Zinkernagel – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1996/zinkernagel/facts/",
        },
      },
      {
        label: "チューリッヒ大学",
        value: "1979年から",
        note: "チューリッヒ大学で、実験免疫学の研究をつづけた。",
        source: {
          label: "NobelPrize.org「Rolf M. Zinkernagel – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1996/zinkernagel/biographical/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ピーター・ドハーティ（同じ年に受賞・共同研究）", href: "/learn/nobel/doherty" },
    { label: "ジョージ・スネル（組織適合抗原）", href: "/learn/nobel/snell" },
    { label: "高校理科（生物・免疫）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1996年）」",
      url: "https://www.nobelprize.org/prizes/medicine/1996/press-release/",
    },
    {
      label: "NobelPrize.org「Rolf M. Zinkernagel – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1996/zinkernagel/facts/",
    },
    {
      label: "NobelPrize.org「Rolf M. Zinkernagel – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1996/zinkernagel/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
