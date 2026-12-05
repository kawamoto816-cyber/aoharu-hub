import type { NobelLaureate } from "../types";

// パーシー・ブリッジマン（1946年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1946年の summary）で確かめた（2026-12-05）。
// 亡くなった場所は facts だけなので書かない。
// 写真は1946年12月に撮られたブリッジマン（パブリックドメイン、撮影者不明）。

export const BRIDGMAN: NobelLaureate = {
  id: "bridgman",
  group: "world",
  name: "パーシー・ブリッジマン",
  reading: "ぱーしー・ぶりっじまん",
  nameEn: "Percy Williams Bridgman",
  year: 1946,
  field: "physics",
  share: 1,
  motivationEn:
    "for the invention of an apparatus to produce extremely high pressures, and for the discoveries he made therewith in the field of high pressure physics",
  motivationJa:
    "とても高い圧力をつくる装置を発明し、その装置で高い圧力の物理学の分野でさまざまな発見をしたことに対して（単独受賞）",
  living: false,
  hitokoto:
    "こわれた実験装置を直すうちに、もれを防ぐ新しいしかけを思いついた人。大気の10万倍の圧力をかけて、100をこえる物質の性質を調べた。",
  photo: {
    src: "/media/nobel/bridgman.jpg",
    width: 400,
    height: 551,
    alt: "めがねをかけた男性が、花のかざられた演台の前に立つ白黒の写真",
    caption: "パーシー・ブリッジマン（1946年12月）",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Percy_Bridgman_1946.jpg",
    },
  },
  data: [
    ["生まれ", "1882年4月21日、アメリカのマサチューセッツ州ケンブリッジ"],
    ["亡くなった日", "1961年8月20日"],
    ["受賞", "1946年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "ハーバード大学（アメリカ）"],
    ["学び", "ハーバード大学（1904年 卒業、1908年 博士）"],
    [
      "しごと",
      "1908年からハーバード大学で教え、1926年 数学と自然哲学の教授、1950年 大学教授（ヒギンズ教授）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1905年、ブリッジマンは、高い圧力の中で光がどうふるまうかを調べようとした。ところが、実験の装置がこわれてしまった。とても高い圧力をかけるには、どうすればよいのだろうか。",
      fig: "bridgman-question",
    },
    {
      title: "どう考えたか",
      body: "装置を直しているうちに、すき間をふさぐ新しいしかけを思いついた。これが思った以上にうまくいき、もれをなくす方法になった。さらに高い圧力が必要になると、容器を外側からささえる方法も取り入れた。",
      fig: "bridgman-seal",
    },
    {
      title: "どう確かめられたか",
      body: "大気の10万倍までの圧力で、100をこえる物質について、どれくらい縮むか、電気や熱の伝わりやすさ、ねばりけなどを調べた。高い圧力の中で、物質のつくりや性質が変わるようすを確かめられるようになった。",
      fig: "bridgman-pressure",
    },
  ],
  stories: [
    {
      title: "こわれた装置から",
      body: "高い圧力の研究は、こわれた装置を直しているときに思いついたアイデアから始まった。",
    },
    {
      title: "「測れること」を大切に",
      body: "物理の考え方は、観測できる形で考えなければ意味がない、という立場を強く支持した。1927年には本『現代物理学の論理』を書いた。",
    },
    {
      title: "生まれも学びもケンブリッジ",
      body: "マサチューセッツ州ケンブリッジに生まれ、1900年に同じ町のハーバード大学に入った。1908年からはハーバード大学で教えた。",
    },
  ],
  impact: {
    lead: "高い圧力の中での物質のふるまいを調べる道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "かけた圧力",
        value: "大気の10万倍まで",
        note: "10万気圧までの圧力で、物質の性質を調べた。",
        source: {
          label: "NobelPrize.org「Percy W. Bridgman – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1946/bridgman/biographical/",
        },
      },
      {
        label: "調べた物質",
        value: "100種類以上",
        note: "縮みやすさ、電気や熱の伝わりやすさ、引っぱる力への強さ、ねばりけなどを調べた。",
        source: {
          label: "NobelPrize.org「Percy W. Bridgman – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1946/bridgman/biographical/",
        },
      },
    ],
    moneyNote:
      "高い圧力の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（圧力）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・気体の性質）", href: "/learn/ko-rika" },
    {
      label: "ファン・デル・ワールス（気体と液体の式）",
      href: "/learn/nobel/waals",
    },
    {
      label: "カメルリング・オネス（とても低い温度の研究）",
      href: "/learn/nobel/onnes",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1946」",
      url: "https://www.nobelprize.org/prizes/physics/1946/summary/",
    },
    {
      label: "NobelPrize.org「Percy W. Bridgman – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1946/bridgman/facts/",
    },
    {
      label: "NobelPrize.org「Percy W. Bridgman – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1946/bridgman/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
