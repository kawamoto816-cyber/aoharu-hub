import type { NobelLaureate } from "../types";

// エドワード・パーセル（1952年 物理学賞、半分。のこり半分はブロッホ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical）で確かめた（2026-12-05）。
// 亡くなった場所は facts だけなので書かない。戦争中のレーダーの仕事は書かない。
// 宇宙からの電波（21cm線）のことは読んだページにないので書かない。図はブロッホのページと同じものを使う。
// 写真は1952年の肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン、撮影者不明）。

export const PURCELL: NobelLaureate = {
  id: "purcell",
  group: "world",
  name: "エドワード・パーセル",
  reading: "えどわーど・ぱーせる",
  nameEn: "Edward Mills Purcell",
  year: 1952,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for their development of new methods for nuclear magnetic precision measurements and discoveries in connection therewith",
  motivationJa:
    "原子核の磁気をとても正確に測る新しい方法を開発し、それに関連する発見をしたことに対して（ブロッホと半分ずつ）",
  living: false,
  hitokoto:
    "電気工学から物理に進み、ハーバード大学で、原子核の磁気を電波で正確に測る方法（核磁気共鳴）を見つけた人。ブロッホも同じころ、別々に同じ発見をした。",
  photo: {
    src: "/media/nobel/purcell.jpg",
    width: 400,
    height: 600,
    alt: "ネクタイをしめた男性の白黒の肖像写真",
    caption: "エドワード・パーセル（1952年）",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source:
        "https://commons.wikimedia.org/wiki/File:Edward_Mills_Purcell.jpg",
    },
  },
  data: [
    ["生まれ", "1912年8月30日、アメリカのイリノイ州テイラービル"],
    ["亡くなった日", "1997年3月7日"],
    ["受賞", "1952年 ノーベル物理学賞（ブロッホとともに。半分）"],
    ["受賞のときの所属", "ハーバード大学（アメリカ）"],
    [
      "学び",
      "パデュー大学（1933年 電気工学を卒業）、ハーバード大学（1938年 博士）",
    ],
    ["しごと", "ハーバード大学で教え、1949年 物理学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子核の中の陽子や中性子は、小さな回る磁石のようにふるまい、磁場の中で向きがそろう。この小さな磁石を、もっと正確に調べる方法はないだろうか。",
      fig: "bloch-question",
    },
    {
      title: "どう考えたか",
      body: "電波をあてると、原子核の向きを変えられる。原子核は、元素ごとに決まった周波数の電波にだけこたえる。パーセルのグループは、その電波が吸収されるようすをとらえようとした。",
      fig: "bloch-radio",
    },
    {
      title: "どう確かめられたか",
      body: "パーセルのグループはハーバード大学で「核磁気共鳴」の吸収を見つけた。1946年、ブロッホとともに、物質のなりたちを調べられる正確な測り方が開かれた。",
      fig: "bloch-measure",
    },
  ],
  stories: [
    {
      title: "電気の技術者から物理へ",
      body: "パデュー大学で電気工学を学んだ。学生のころから、電子の回折の研究に加わっていた。",
    },
    {
      title: "ドイツで1年学ぶ",
      body: "大学を出たあと、交換留学生としてドイツのカールスルーエの工科大学で1年学んだ。",
    },
    {
      title: "大統領の科学の相談役",
      body: "1957年から、アメリカ大統領の科学についての相談をする委員会のメンバーをつとめた。",
    },
  ],
  impact: {
    lead: "原子核の磁気を正確に測る方法を開き、物質のなりたちを調べる道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "正確に測る方法",
        value: "1946年",
        note: "ブロッホとともに、原子核の磁気を正確に測る方法を開発した。",
        source: {
          label: "NobelPrize.org「Edward M. Purcell – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1952/purcell/facts/",
        },
      },
      {
        label: "そのあとの研究",
        value: "分子のつくり・低い温度",
        note: "原子核の磁気を使って、分子のつくりや、低い温度での性質などを調べた。",
        source: {
          label: "NobelPrize.org「Edward M. Purcell – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1952/purcell/biographical/",
        },
      },
    ],
    moneyNote:
      "核磁気共鳴の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ラウターバー、マンスフィールド（MRI）", href: "/learn/nobel/lauterbur" },
    { label: "リヒャルト・エルンスト（NMR を大きく発展）", href: "/learn/nobel/rernst" },
    { label: "高校理科（物理・磁場と電磁波）", href: "/learn/ko-rika" },
    {
      label: "ブロッホ（同じ発見を別々に・同じ年の受賞）",
      href: "/learn/nobel/bloch",
    },
    { label: "シュテルン（分子線と磁石）", href: "/learn/nobel/stern" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Edward M. Purcell – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1952/purcell/facts/",
    },
    {
      label: "NobelPrize.org「Edward M. Purcell – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1952/purcell/biographical/",
    },
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1952」",
      url: "https://www.nobelprize.org/prizes/physics/1952/summary/",
    },
  ],
  checkedAt: "2026-12-05",
};
