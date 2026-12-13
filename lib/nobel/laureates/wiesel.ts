import type { NobelLaureate } from "../types";

// トルステン・ウィーセル（1981年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1981年 生理学・医学賞の summary、press release、ウィーセルの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// biographical にある「1968年にヒューベルが研究室に加わった」は、ヒューベルの biographical（1958年）とくいちがうので書かない。

export const WIESEL: NobelLaureate = {
  id: "wiesel",
  group: "world",
  name: "トルステン・ウィーセル",
  reading: "とるすてん・うぃーせる",
  nameEn: "Torsten N. Wiesel",
  year: 1981,
  field: "medicine",
  share: 1 / 4,
  motivationEn:
    "for their discoveries concerning information processing in the visual system",
  motivationJa:
    "目から入った情報を脳がどう処理するかについての発見に対して（デビッド・ヒューベルと4分の1ずつ。ロジャー・スペリーが2分の1）",
  living: true,
  hitokoto:
    "ヒューベルといっしょに、脳が見たものを読みとるしくみと、小さいころに見るものの大切さを明らかにした人。",
  data: [
    ["生まれ", "1924年6月3日、スウェーデンのウプサラ"],
    ["受賞", "1981年 ノーベル生理学・医学賞（ヒューベルと4分の1ずつ）"],
    ["受賞のときの所属", "ハーバード大学医学部（アメリカのボストン）"],
    ["学び", "ストックホルムの学校、カロリンスカ研究所で医学"],
    [
      "しごと",
      "1955年からジョンズ・ホプキンス大学のカフラーの研究室、1959年からハーバード大学医学部（1973年 神経生物学部門の長）、1983年からロックフェラー大学（1991〜98年 学長）",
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
      title: "スポーツが大すき",
      body: "学校では、勉強よりスポーツに夢中だった。高校の運動部の会の会長にえらばれた。",
    },
    {
      title: "17歳で勉強にめざめる",
      body: "17歳のとき、とつぜんまじめに勉強するようになり、医学生としてもよく学んだ。",
    },
    {
      title: "神経の授業がきっかけ",
      body: "神経のはたらきの授業を受けて、神経に興味をもった。1955年に、アメリカのカフラーの研究室にまねかれた。",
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
          label: "NobelPrize.org「Torsten N. Wiesel – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1981/wiesel/facts/",
        },
      },
      {
        label: "ロックフェラー大学",
        value: "1991〜1998年 学長",
        note: "1983年からロックフェラー大学で研究し、学長をつとめた。",
        source: {
          label: "NobelPrize.org「Torsten N. Wiesel – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1981/wiesel/biographical/",
        },
      },
    ],
    moneyNote:
      "脳の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "デビッド・ヒューベル（同じ年に受賞・共同研究）", href: "/learn/nobel/hubel" },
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
      label: "NobelPrize.org「Torsten N. Wiesel – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1981/wiesel/facts/",
    },
    {
      label: "NobelPrize.org「Torsten N. Wiesel – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1981/wiesel/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
