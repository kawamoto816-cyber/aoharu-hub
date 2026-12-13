import type { NobelLaureate } from "../types";

// バリー・マーシャル（2005年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2005年 生理学・医学賞の press release、バリー・マーシャルの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const BMARSHALL: NobelLaureate = {
  id: "bmarshall",
  group: "world",
  name: "バリー・マーシャル",
  reading: "ばりー・まーしゃる",
  nameEn: "Barry J. Marshall",
  year: 2005,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discovery of the bacterium Helicobacter pylori and its role in gastritis and peptic ulcer disease",
  motivationJa:
    "ヘリコバクター・ピロリという細菌と、胃炎や胃かいようとの関係を発見したことに対して（ロビン・ウォレンと2分の1ずつ）",
  living: true,
  hitokoto:
    "ウォレンとともに、胃かいようの原因がピロリ菌であることを示したオーストラリアの医師。8歳で電磁石をつくった。",
  data: [
    ["生まれ", "1951年9月30日、オーストラリアのカルグーリー"],
    ["受賞", "2005年 ノーベル生理学・医学賞（ウォレンと2分の1ずつ）"],
    ["受賞のときの所属", "西オーストラリア大学ほか（オーストラリアのパース）"],
    ["学び", "1975年 西オーストラリア大学で医学の学位"],
    ["しごと", "パースの病院で医師、1978年から専門の研修、アメリカのバージニア大学で約10年"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "胃かいようは、ストレスや生活のしかたが原因だと考えられ、治ってもまたくり返すことが多かった。胃の中は強い酸があるので、細菌は生きられないと思われていた。",
      fig: "pylori-stomach",
    },
    {
      title: "どう考えたか",
      body: "ウォレンは1979年ごろから、胃の組織の中にらせん形の細菌がいることに気づいていた。1982年、マーシャルとウォレンはこの細菌（ヘリコバクター・ピロリ）を育てることに成功し、胃の炎症やかいようの患者さんにこの細菌がいることを示した。",
      fig: "pylori-found",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、くり返していた胃かいようが、いまは短い期間の抗生物質と胃酸をおさえるくすりで治るようになったと書いている。ただし、抗生物質の使いすぎで、効かない細菌がふえることにも注意がいる。",
      fig: "pylori-cure",
    },
  ],
  stories: [
    {
      title: "8歳の電磁石",
      body: "8歳のころ、車のエンジンのしくみを教わって、自分で電磁石をつくった。",
    },
    {
      title: "金の町",
      body: "生まれたカルグーリーは、ゴールドラッシュでさかえた町だった。",
    },
    {
      title: "古い百科事典",
      body: "子ども向けの古い百科事典を読みふけった。",
    },
  ],
  impact: {
    lead: "ピロリ菌の発見で、胃かいようは治せる病気になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ピロリ菌",
        value: "1982年",
        note: "胃にすむらせん形の細菌を育て、胃炎やかいようとの関係を示した。",
        source: {
          label: "NobelPrize.org「Press release（2005年10月3日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2005/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ロビン・ウォレン（同じ年に受賞）", href: "/learn/nobel/rwarren" },
    { label: "アレクサンダー・フレミング（抗生物質）", href: "/learn/nobel/fleming" },
    { label: "中学理科（消化と吸収）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2005年10月3日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2005/press-release/",
    },
    {
      label: "NobelPrize.org「Barry J. Marshall – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2005/marshall/facts/",
    },
    {
      label: "NobelPrize.org「Barry J. Marshall – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2005/marshall/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
