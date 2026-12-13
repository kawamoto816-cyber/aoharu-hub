import type { NobelLaureate } from "../types";

// ジョージ・オラー（1994年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1994年 化学賞の press release、ジョージ・オラーの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const OLAH: NobelLaureate = {
  id: "olah",
  group: "world",
  name: "ジョージ・オラー",
  reading: "じょーじ・おらー",
  nameEn: "George A. Olah",
  year: 1994,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his contribution to carbocation chemistry",
  motivationJa:
    "カルボカチオンの化学への貢献に対して（単独受賞）",
  living: false,
  hitokoto:
    "一瞬で消えてしまう、プラスの電気をもつ炭素の分子（カルボカチオン）を、とても強い酸で長もちさせて調べられるようにした化学者。",
  data: [
    ["生まれ", "1927年5月22日、ハンガリーのブダペスト"],
    ["亡くなった日", "2017年3月8日、アメリカのカリフォルニア州ロサンゼルス"],
    ["受賞", "1994年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "南カリフォルニア大学（アメリカのロサンゼルス）"],
    ["学び", "ブダペストのギムナジウム、ブダペスト工科大学（化学）"],
    ["しごと", "1954年からハンガリー科学アカデミーの研究所、1957年からカナダの化学会社、1965年からウェスタン・リザーブ大学、1977年から南カリフォルニア大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "化学反応のとちゅうでは、プラスの電気をもつ炭素の分子（カルボカチオン）ができると考えられていた。でも、100万分の1秒より短いあいだに消えてしまうので、じかに調べるのはむずかしかった。",
      fig: "carb-short",
    },
    {
      title: "どう考えたか",
      body: "1960年代のはじめ、オラーは、ふつうの濃い硫酸よりもはるかに強い酸（超強酸）を使うと、カルボカチオンが長もちして、じっくり調べられることを示した。",
      fig: "carb-superacid",
    },
    {
      title: "どう確かめられたか",
      body: "これで、カルボカチオンのふるまいがくわしくわかった。ノーベル財団の発表は、エンジンに向いた燃料（オクタン価の高いガソリン）づくりなどにも役立つと書いている。",
      fig: "carb-use",
    },
  ],
  stories: [
    {
      title: "本と歴史が大すき",
      body: "学校では歴史や文学が好きで、本をたくさん読んだ。大人になってもよく本を読んだ。",
    },
    {
      title: "ラテン語を8年",
      body: "ブダペストのギムナジウムで、ラテン語を8年、ドイツ語やフランス語も学んだ。学校ではとくに化学に興味はなかったという。",
    },
    {
      title: "炭化水素の研究所",
      body: "1977年に南カリフォルニア大学にうつり、炭化水素（炭素と水素の化合物）の研究所をつくった。",
    },
  ],
  impact: {
    lead: "カルボカチオンの研究は、有機化学の教科書にのる大切な知識になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "長もちするカルボカチオン",
        value: "1960年代のはじめ",
        note: "とても強い酸を使って、カルボカチオンを調べられるようにした。",
        source: {
          label: "NobelPrize.org「George A. Olah – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1994/olah/facts/",
        },
      },
      {
        label: "燃料づくりへ",
        value: "オクタン価の高い燃料",
        note: "ノーベル財団の発表は、エンジンに向いた燃料づくりなどに役立つと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1994年10月12日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1994/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1994年10月12日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1994/press-release/",
    },
    {
      label: "NobelPrize.org「George A. Olah – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1994/olah/facts/",
    },
    {
      label: "NobelPrize.org「George A. Olah – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1994/olah/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
