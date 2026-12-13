import type { NobelLaureate } from "../types";

// フィリップ・シャープ（1993年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1993年 生理学・医学賞の press release、フィリップ・シャープの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const PSHARP: NobelLaureate = {
  id: "psharp",
  group: "world",
  name: "フィリップ・シャープ",
  reading: "ふぃりっぷ・しゃーぷ",
  nameEn: "Phillip A. Sharp",
  year: 1993,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries of split genes",
  motivationJa:
    "分断された遺伝子の発見に対して（リチャード・ロバーツと2分の1ずつ）",
  living: true,
  hitokoto:
    "ケンタッキーの農場で育ち、1つの遺伝子がばらばらに分かれていることを見つけた人。",
  data: [
    ["生まれ", "1944年6月6日、アメリカのケンタッキー州ファルマス"],
    ["受賞", "1993年 ノーベル生理学・医学賞（ロバーツと2分の1ずつ）"],
    ["受賞のときの所属", "マサチューセッツ工科大学 がん研究センター（アメリカ）"],
    ["学び", "ケンタッキー州の公立学校、ユニオン大学（化学と数学）、イリノイ大学の大学院（物理化学）"],
    ["しごと", "1969年からカリフォルニア工科大学、コールド・スプリング・ハーバー研究所、1974年からマサチューセッツ工科大学（1985年 がん研究センター所長）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "遺伝子の情報は DNA から RNA に写され、それをもとにたんぱく質がつくられる。それまで、1つの遺伝子は DNA の上にひとつながりにならんでいると考えられていた。",
      fig: "split-question",
    },
    {
      title: "どう考えたか",
      body: "1977年、ロバーツとシャープは、それぞれ別々に、かぜのウイルス（アデノウイルス）を調べ、1つの遺伝子がいくつかのばらばらの部分に分かれていることを見つけた（分断された遺伝子）。",
      fig: "split-gene",
    },
    {
      title: "どう確かめられたか",
      body: "RNA に写したあと、いらない部分を切りとって、必要な部分をつなぎ合わせる（スプライシング）。つなぎ方をかえると、1つの遺伝子からちがうたんぱく質がつくれる。ノーベル財団の発表は、ある貧血や白血病などの病気の研究にも役立つと書いている。",
      fig: "split-splice",
    },
  ],
  stories: [
    {
      title: "川のそばの農場",
      body: "ケンタッキー州の川がまがるところにある農場で育ち、牛をそだてて大学のお金をためた。",
    },
    {
      title: "友だちになった先生",
      body: "ユニオン大学の若い化学の先生と友だちになり、大学院に進むようはげまされた。",
    },
    {
      title: "1冊の本から",
      body: "1966年に出た遺伝の暗号についての本を読んで、分子生物学に興味をもった。",
    },
  ],
  impact: {
    lead: "分断された遺伝子の発見は、遺伝子のはたらき方の考えを大きくかえました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "分断された遺伝子",
        value: "1977年",
        note: "1つの遺伝子がばらばらの部分に分かれていることを見つけた。",
        source: {
          label: "NobelPrize.org「Phillip A. Sharp – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1993/sharp/facts/",
        },
      },
      {
        label: "がん研究センターの所長",
        value: "1985年から",
        note: "マサチューセッツ工科大学のがん研究センターの所長をつとめた。",
        source: {
          label: "NobelPrize.org「Phillip A. Sharp – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1993/sharp/biographical/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "リチャード・ロバーツ（同じ年に受賞）", href: "/learn/nobel/rroberts" },
    { label: "サルバドール・ルリア（MIT にまねいた）", href: "/learn/nobel/luria" },
    { label: "高校理科（生物・遺伝子とそのはたらき）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1993年）」",
      url: "https://www.nobelprize.org/prizes/medicine/1993/press-release/",
    },
    {
      label: "NobelPrize.org「Phillip A. Sharp – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1993/sharp/facts/",
    },
    {
      label: "NobelPrize.org「Phillip A. Sharp – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1993/sharp/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
