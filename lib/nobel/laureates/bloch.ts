import type { NobelLaureate } from "../types";

// フェリックス・ブロッホ（1952年 物理学賞、半分。のこり半分はパーセル）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1952年の summary）で確かめた（2026-12-05）。
// 亡くなった場所は facts だけなので書かない。戦争中の仕事は書かない。ドイツを離れたことは短い事実だけにする。
// 写真は1952年の肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン、撮影者不明）。

export const BLOCH: NobelLaureate = {
  id: "bloch",
  group: "world",
  name: "フェリックス・ブロッホ",
  reading: "ふぇりっくす・ぶろっほ",
  nameEn: "Felix Bloch",
  year: 1952,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for their development of new methods for nuclear magnetic precision measurements and discoveries in connection therewith",
  motivationJa:
    "原子核の磁気をとても正確に測る新しい方法を開発し、それに関連する発見をしたことに対して（パーセルと半分ずつ）",
  living: false,
  hitokoto:
    "原子核が小さな磁石のようにふるまうことを使い、電波で物質の中の原子核を調べる方法を考えた人。パーセルも同じころ、別々に同じ発見をした。",
  photo: {
    src: "/media/nobel/bloch.jpg",
    width: 280,
    height: 396,
    alt: "スーツを着た男性の白黒の肖像写真",
    caption: "フェリックス・ブロッホ（1952年）",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Bloch.jpg",
    },
  },
  data: [
    ["生まれ", "1905年10月23日、スイスのチューリッヒ"],
    ["亡くなった日", "1983年9月10日"],
    ["受賞", "1952年 ノーベル物理学賞（パーセルとともに。半分）"],
    ["受賞のときの所属", "スタンフォード大学（アメリカ）"],
    [
      "学び",
      "チューリッヒ工科大学、ライプツィヒ大学（ハイゼンベルクのもとで、1928年 博士）",
    ],
    [
      "しごと",
      "1934年 スタンフォード大学、1954年 CERN（ヨーロッパの研究所）の初代所長を1年、1961年 スタンフォード大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子核の中の陽子や中性子は、小さな回る磁石のようにふるまう。だから磁場の中では向きがそろう。この小さな磁石の性質を、もっと正確に測る方法はないだろうか。",
      fig: "bloch-question",
    },
    {
      title: "どう考えたか",
      body: "電波をあてると、原子核の向きを変えられる。もとの向きにもどるとき、原子核は元素ごとに決まった周波数の電波を出す。ブロッホはこの電波を電気の信号としてとらえる方法（核誘導）を考えた。",
      fig: "bloch-radio",
    },
    {
      title: "どう確かめられたか",
      body: "1946年、ブロッホとパーセルは、それぞれ別々に、原子核の磁気を正確に測る方法を完成させた。固体・液体・気体の中の原子核を調べられ、物質のなりたちを調べることができるようになった。",
      fig: "bloch-measure",
    },
  ],
  stories: [
    {
      title: "技術者から物理学者へ",
      body: "はじめは技術者になるつもりでチューリッヒ工科大学に入ったが、1年で物理に変えた。シュレーディンガーやデバイの授業を受けた。",
    },
    {
      title: "中性子の磁石",
      body: "1939年、中性子の磁石としての強さを、およそ1パーセントの正確さで測った。",
    },
    {
      title: "アメリカへ、そしてヨーロッパの研究所へ",
      body: "1933年にドイツを離れ、1934年にアメリカのスタンフォード大学に移った。1954年には、ヨーロッパの研究所 CERN の初代所長を1年つとめた。",
    },
  ],
  impact: {
    lead: "原子核の磁気を正確に測る方法を開き、物質のなりたちを調べる道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "正確に測る方法",
        value: "1946年",
        note: "パーセルとともに、原子核の磁気を正確に測る方法を開発した。",
        source: {
          label: "NobelPrize.org「Felix Bloch – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1952/bloch/facts/",
        },
      },
      {
        label: "中性子の磁石",
        value: "およそ1パーセントの正確さ",
        note: "1939年、中性子の磁気の強さを測った。",
        source: {
          label: "NobelPrize.org「Felix Bloch – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1952/bloch/biographical/",
        },
      },
    ],
    moneyNote:
      "核磁気の測定の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（物理・磁場と電磁波）", href: "/learn/ko-rika" },
    {
      label: "ハイゼンベルク（ライプツィヒでの先生）",
      href: "/learn/nobel/heisenberg",
    },
    {
      label: "シュレーディンガー（チューリッヒでの先生）",
      href: "/learn/nobel/schrodinger",
    },
    { label: "デバイ（チューリッヒでの先生）", href: "/learn/nobel/debye" },
    { label: "シュテルン（分子線と磁石）", href: "/learn/nobel/stern" },
    {
      label: "パーセル（同じ発見を別々に・同じ年の受賞）",
      href: "/learn/nobel/purcell",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1952」",
      url: "https://www.nobelprize.org/prizes/physics/1952/summary/",
    },
    {
      label: "NobelPrize.org「Felix Bloch – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1952/bloch/facts/",
    },
    {
      label: "NobelPrize.org「Felix Bloch – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1952/bloch/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
