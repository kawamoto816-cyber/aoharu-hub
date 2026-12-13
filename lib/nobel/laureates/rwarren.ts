import type { NobelLaureate } from "../types";

// ロビン・ウォレン（2005年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2005年 生理学・医学賞の press release、ロビン・ウォレンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const RWARREN: NobelLaureate = {
  id: "rwarren",
  group: "world",
  name: "ロビン・ウォレン",
  reading: "ろびん・うぉれん",
  nameEn: "J. Robin Warren",
  year: 2005,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discovery of the bacterium Helicobacter pylori and its role in gastritis and peptic ulcer disease",
  motivationJa:
    "ヘリコバクター・ピロリという細菌と、胃炎や胃かいようとの関係を発見したことに対して（バリー・マーシャルと2分の1ずつ）",
  living: false,
  hitokoto:
    "顕微鏡で胃の組織を見て、らせん形の細菌がいることに気づいたオーストラリアの病理医。10歳でカメラをもらい写真が趣味になった。",
  data: [
    ["生まれ", "1937年6月11日、オーストラリアのアデレード"],
    ["亡くなった日", "2024年7月23日、オーストラリアのパース"],
    ["受賞", "2005年 ノーベル生理学・医学賞（マーシャルと2分の1ずつ）"],
    ["受賞のときの所属", "パースの病理医"],
    ["学び", "1955年からアデレード大学の医学部、1961年 学士"],
    ["しごと", "アデレード、メルボルンで病理の仕事、1968年からロイヤル・パース病院の病理医、1999年に退職"],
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
      title: "ベッドでラジオ",
      body: "ベッドの中でラジオを聞けるように、鉱石ラジオをつくった。",
    },
    {
      title: "10歳のカメラ",
      body: "10歳の誕生日に箱型のカメラをもらい、写真が趣味になった。",
    },
    {
      title: "カエルの骨",
      body: "大学1年の解剖の実習で、カエルの骨を厚紙にはりつけた。本人は「想像力がまるでなかった」と笑っている。",
    },
  ],
  impact: {
    lead: "ピロリ菌の発見で、胃かいようは治せる病気になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "らせん形の細菌",
        value: "1979年ごろ",
        note: "胃の組織の中に、らせん形の細菌がいることに気づいた。",
        source: {
          label: "NobelPrize.org「J. Robin Warren – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/2005/warren/biographical/",
        },
      },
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
    { label: "バリー・マーシャル（同じ年に受賞）", href: "/learn/nobel/bmarshall" },
    { label: "アレクサンダー・フレミング（抗生物質）", href: "/learn/nobel/fleming" },
    { label: "中学理科（消化と吸収）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2005年10月3日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2005/press-release/",
    },
    {
      label: "NobelPrize.org「J. Robin Warren – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2005/warren/facts/",
    },
    {
      label: "NobelPrize.org「J. Robin Warren – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2005/warren/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
