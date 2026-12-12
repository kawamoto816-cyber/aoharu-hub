import type { NobelLaureate } from "../types";

// ウォルター・ギルバート（1980年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1980年 化学賞の summary、ギルバートの facts、biographical）で確かめた（2026-12-11）。公式サイトに亡くなった日の記載がないので living: true。
// 研究の説明は facts のことばだけ。家族のことは書かない。

export const GILBERT: NobelLaureate = {
  id: "gilbert",
  group: "world",
  name: "ウォルター・ギルバート",
  reading: "うぉるたー・ぎるばーと",
  nameEn: "Walter Gilbert",
  year: 1980,
  field: "chemistry",
  share: 1 / 4,
  motivationEn:
    "for their contributions concerning the determination of base sequences in nucleic acids",
  motivationJa:
    "核酸の塩基のならび方を決めることへの貢献に対して（フレデリック・サンガーと4分の1ずつ。ポール・バーグが2分の1）",
  living: true,
  hitokoto:
    "物理学から生物学にうつり、DNA の文字（塩基）のならび方を化学の方法で読みとるやり方を、マクサムといっしょに生み出した人。",
  data: [
    ["生まれ", "1932年3月21日、アメリカのマサチューセッツ州ボストン"],
    ["受賞", "1980年 ノーベル化学賞（サンガーと4分の1ずつ）"],
    [
      "受賞のときの所属",
      "ハーバード大学 生物学研究所（アメリカのケンブリッジ）",
    ],
    [
      "学び",
      "ハーバード大学（化学と物理学）、1957年 イギリスのケンブリッジ大学で博士（サラムのもと）",
    ],
    [
      "しごと",
      "ハーバード大学で物理学の助教授、のちに生物物理学、生化学と分子生物学へ。1974年からアメリカがん協会 分子生物学教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "生きものの設計図（ゲノム）は、DNA の中に、ヌクレオチドという小さな部品の長い列としてしまわれている。ゲノムを地図にするには、このならび方を決める必要があった。",
      fig: "seq-dna",
    },
    {
      title: "どう考えたか",
      body: "1976年、アラン・マクサムとギルバートは、DNA の分子のはしに放射性の物質で目じるしをつける方法を生み出した。",
      fig: "seq-label",
    },
    {
      title: "どう確かめられたか",
      body: "決まったヌクレオチドとだけ反応する薬を少しだけ使うと、長さのちがう DNA の切れはしができる。これを電気泳動でならべると、DNA のならび方がわかる。",
      fig: "seq-gel",
    },
  ],
  stories: [
    {
      title: "鉱物と星が好き",
      body: "子どものころは鉱物や天文に夢中で、鉱物の会や天文の会に入っていた。高校では化学に興味をもった。",
    },
    {
      title: "図書館で原子のしくみ",
      body: "1949年には原子核の物理にひかれ、議会図書館で、原子をこわす装置のことを読みふけった。",
    },
    {
      title: "物理学から生物学へ",
      body: "はじめは素粒子の理論を研究していたが、1960年の夏、ワトソンのメッセンジャーRNA の実験に加わり、生物の実験の道に入った。",
    },
  ],
  impact: {
    lead: "DNA のならび方を読む方法は、生きものの設計図を調べる研究を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "DNA の読み方（マクサムとともに）",
        value: "1976年",
        note: "放射性の目じるしと薬と電気泳動で、DNA のならび方を読む方法を生み出した。",
        source: {
          label: "NobelPrize.org「Walter Gilbert – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1980/gilbert/facts/",
        },
      },
      {
        label: "遺伝子のスイッチを取り出す",
        value: "1960年代なかごろ",
        note: "ラクトースのリプレッサー（遺伝子のはたらきを止めるもの）を取り出し、くわしく調べた。",
        source: {
          label: "NobelPrize.org「Walter Gilbert – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1980/gilbert/biographical/",
        },
      },
    ],
    moneyNote:
      "DNA の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "フレデリック・サンガー（同じ年に受賞・DNA の読み方）",
      href: "/learn/nobel/sanger",
    },
    {
      label: "ポール・バーグ（同じ年に受賞・組換え DNA）",
      href: "/learn/nobel/berg",
    },
    {
      label: "アブドゥス・サラム（博士論文の先生）",
      href: "/learn/nobel/salam",
    },
    {
      label: "ジュリアン・シュウィンガー（助手をつとめた）",
      href: "/learn/nobel/schwinger",
    },
    { label: "中学理科（遺伝）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・遺伝子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1980」",
      url: "https://www.nobelprize.org/prizes/chemistry/1980/summary/",
    },
    {
      label: "NobelPrize.org「Walter Gilbert – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1980/gilbert/facts/",
    },
    {
      label: "NobelPrize.org「Walter Gilbert – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1980/gilbert/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
