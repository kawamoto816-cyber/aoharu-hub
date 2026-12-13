import type { NobelLaureate } from "../types";

// ロジャー・スペリー（1981年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1981年 生理学・医学賞の summary、press release、スペリーの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const SPERRY: NobelLaureate = {
  id: "sperry",
  group: "world",
  name: "ロジャー・スペリー",
  reading: "ろじゃー・すぺりー",
  nameEn: "Roger W. Sperry",
  year: 1981,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for his discoveries concerning the functional specialization of the cerebral hemispheres",
  motivationJa:
    "大脳の右半分と左半分が、それぞれちがうはたらきを受けもっていることを発見したことに対して（受賞の2分の1。残りはヒューベルとウィーセル）",
  living: false,
  hitokoto:
    "脳の左半分と右半分が、べつべつのことを得意にしていることを明らかにした人。子どものころは大きなガを集めて育てていた。",
  data: [
    ["生まれ", "1913年8月20日、アメリカのコネチカット州ハートフォード"],
    ["亡くなった日", "1994年4月17日、アメリカのカリフォルニア州パサデナ"],
    ["受賞", "1981年 ノーベル生理学・医学賞（受賞の2分の1）"],
    ["受賞のときの所属", "カリフォルニア工科大学（アメリカのパサデナ）"],
    [
      "学び",
      "1935年 オバリン大学 卒業（英語）、1937年 心理学の修士、1941年 シカゴ大学で動物学の博士",
    ],
    [
      "しごと",
      "1946〜52年 シカゴ大学、1954年からカリフォルニア工科大学の心理生物学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "脳は右半分と左半分がにたつくりで、たくさんの神経の線でつながっている。2つの半分は、同じはたらきをしているのだろうか。",
      fig: "sperry-halves",
    },
    {
      title: "どう考えたか",
      body: "1950年代、スペリーはサルで、左右をつなぐ線を切っても、それぞれの半分はものをおぼえられるが、片方がおぼえたことは、もう片方にはつたわらないことを見つけた。",
      fig: "sperry-cut",
    },
    {
      title: "どう確かめられたか",
      body: "重いてんかんの治療のために左右のつながりを切った人たちを、1960年代のはじめに調べた。左半分はことばや計算、筋道を立てた考えが得意で、右半分は形や空間をとらえることや、音楽のような複雑な音を聞き分けることが得意だとわかった。",
      fig: "sperry-roles",
    },
  ],
  stories: [
    {
      title: "大きなガを育てる",
      body: "小学生のころ、アメリカにすむ大きなガを集めて育てていた。",
    },
    {
      title: "英語から心理学、動物学へ",
      body: "大学では英語（英文学）を学んで卒業し、そのあと心理学、さらに動物学へと学ぶ分野をうつした。",
    },
    {
      title: "化石とちょうこく",
      body: "のちには、ちょうこくや焼きもの、絵、ボート、化石集めを楽しんだ。とても大きなアンモナイトの化石も持っていた。",
    },
  ],
  impact: {
    lead: "脳の左右がちがうはたらきをもつことがわかり、脳のしくみの理解が大きく進みました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "左右の脳のはたらきのちがい",
        value: "1960年代",
        note: "左右のつながりを切った人たちを調べ、左右の半分が得意なことのちがいを示した。",
        source: {
          label: "NobelPrize.org「Roger W. Sperry – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1981/sperry/facts/",
        },
      },
      {
        label: "カリフォルニア工科大学",
        value: "1954年から",
        note: "心理生物学の教授として研究をつづけた。",
        source: {
          label: "NobelPrize.org「Roger W. Sperry – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1981/sperry/biographical/",
        },
      },
    ],
    moneyNote:
      "脳の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "デビッド・ヒューベル（同じ年に受賞）", href: "/learn/nobel/hubel" },
    { label: "トルステン・ウィーセル（同じ年に受賞）", href: "/learn/nobel/wiesel" },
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
      label: "NobelPrize.org「Roger W. Sperry – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1981/sperry/facts/",
    },
    {
      label: "NobelPrize.org「Roger W. Sperry – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1981/sperry/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
