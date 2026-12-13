import type { NobelLaureate } from "../types";

// デビッド・ヒューベル（1981年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1981年 生理学・医学賞の summary、press release、ヒューベルの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// biographical の子どものころの火薬の実験の話は、まねされると危ないのでのせない。

export const HUBEL: NobelLaureate = {
  id: "hubel",
  group: "world",
  name: "デビッド・ヒューベル",
  reading: "でびっど・ひゅーべる",
  nameEn: "David H. Hubel",
  year: 1981,
  field: "medicine",
  share: 1 / 4,
  motivationEn:
    "for their discoveries concerning information processing in the visual system",
  motivationJa:
    "目から入った情報を脳がどう処理するかについての発見に対して（トルステン・ウィーセルと4分の1ずつ。ロジャー・スペリーが2分の1）",
  living: false,
  hitokoto:
    "ウィーセルといっしょに、脳が見たものを細かい部分に分けて順番に読みとっていることを明らかにした人。",
  data: [
    ["生まれ", "1926年2月27日、カナダのオンタリオ州ウィンザー"],
    ["亡くなった日", "2013年9月22日、アメリカのマサチューセッツ州リンカーン"],
    ["受賞", "1981年 ノーベル生理学・医学賞（ウィーセルと4分の1ずつ）"],
    ["受賞のときの所属", "ハーバード大学医学部（アメリカのボストン）"],
    [
      "学び",
      "モントリオールで育つ。1947年 マギル大学 卒業（数学と物理学）、そのあとマギル大学で医学",
    ],
    [
      "しごと",
      "1958年 ジョンズ・ホプキンス大学のカフラーの研究室（ウィーセルと研究を始める）、1959年からハーバード大学医学部",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "目でとらえた光は、目のおくの網膜の細胞で信号にかわり、脳へ送られる。それまでは、目にうつった像が、映画のスクリーンのように1点ずつそのまま脳に送られると考えられていた。",
      fig: "visual-signal",
    },
    {
      title: "どう考えたか",
      body: "1960年代、ヒューベルとウィーセルは、脳の表面（大脳皮質）の細胞が、信号を順番に分けて調べていることを明らかにした。細胞は柱のようにならび、それぞれが明るさのちがい、線の向き、動きなど、1つずつの細かいことを受けもつ。",
      fig: "visual-cells",
    },
    {
      title: "どう確かめられたか",
      body: "見たものを読みとる力は、生まれてすぐのころに育つ。この時期にほんの数日、片方の目をふさぐだけで、あとまで残る変化がおこった。光だけでなく、形やりんかくのある像が必要だった。小さいころに見るものが、大人になってからの見え方を決める。",
      fig: "visual-early",
    },
  ],
  stories: [
    {
      title: "化学が趣味",
      body: "子どものころの一番の趣味は化学だった。水素を入れた風船を飛ばしたら、遠くの町シャーブルックまで飛んでいったという。",
    },
    {
      title: "問題を解くのが楽しい",
      body: "事実をおぼえるより問題を解くほうが楽しかったので、大学では数学と物理学を学んだ。生物の授業をとったことがないまま、医学部に進んだ。",
    },
    {
      title: "5歳からの音楽",
      body: "5歳から音楽を習い、ピアノ、リコーダー、フルートをひいた。写真や天体観測、木工、スキーやテニスも楽しんだ。",
    },
  ],
  impact: {
    lead: "脳が見たものを読みとるしくみと、小さいころに見るものの大切さが明らかになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "見たものを順番に読みとる細胞",
        value: "1960年代",
        note: "脳の細胞が、明るさのちがい、形、動きを順番に分けて調べていることを明らかにした。",
        source: {
          label: "NobelPrize.org「David H. Hubel – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1981/hubel/facts/",
        },
      },
      {
        label: "小さいころの見る体験",
        value: "生まれてすぐの時期",
        note: "ノーベル財団の発表は、生まれてすぐの脳はかわりやすく、ゆたかな見る体験が必要だと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1981年10月9日）」",
          url: "https://www.nobelprize.org/prizes/medicine/1981/press-release/",
        },
      },
    ],
    moneyNote:
      "脳の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "トルステン・ウィーセル（同じ年に受賞・共同研究）", href: "/learn/nobel/wiesel" },
    { label: "ロジャー・スペリー（同じ年に受賞）", href: "/learn/nobel/sperry" },
    { label: "中学理科（体のつくりとはたらき）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1981」",
      url: "https://www.nobelprize.org/prizes/medicine/1981/summary/",
    },
    {
      label: "NobelPrize.org「Press release（1981年10月9日）」",
      url: "https://www.nobelprize.org/prizes/medicine/1981/press-release/",
    },
    {
      label: "NobelPrize.org「David H. Hubel – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1981/hubel/facts/",
    },
    {
      label: "NobelPrize.org「David H. Hubel – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1981/hubel/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
