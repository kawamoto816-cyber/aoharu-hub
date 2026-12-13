import type { NobelLaureate } from "../types";

// アーデム・パタプティアン（2021年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2021年 生理学・医学賞の press release、アーデム・パタプティアンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const PATAPOUTIAN: NobelLaureate = {
  id: "patapoutian",
  group: "world",
  name: "アーデム・パタプティアン",
  reading: "あーでむ・ぱたぷてぃあん",
  nameEn: "Ardem Patapoutian",
  year: 2021,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries of receptors for temperature and touch",
  motivationJa:
    "温度とふれた感じを受けとる受容体の発見に対して（デイビッド・ジュリアスと2分の1ずつ）",
  living: true,
  hitokoto:
    "押される感じを受けとる受容体 PIEZO を見つけた科学者。レバノンのベイルートで生まれた。",
  data: [
    ["生まれ", "1967年、レバノンのベイルート"],
    ["受賞", "2021年 ノーベル生理学・医学賞（ジュリアスと2分の1ずつ）"],
    ["受賞のときの所属", "スクリプス研究所、ハワード・ヒューズ医学研究所（アメリカ）"],
    ["学び", "1996年 カリフォルニア工科大学で博士"],
    ["しごと", "1996〜2000年 カリフォルニア大学サンフランシスコ校、2000年からスクリプス研究所"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "わたしたちは、あたたかさ、つめたさ、ふれられた感じをすぐに感じとる。でも、神経がどうやって熱や圧力を電気の信号に変えているのかはわかっていなかった。",
      fig: "sense-question",
    },
    {
      title: "どう考えたか",
      body: "1990年代のおわり、ジュリアスは、トウガラシのからさのもと（カプサイシン）を使って、熱を感じとる受容体（TRPV1）を見つけた。2002年ごろには、つめたさを感じる受容体（TRPM8）も見つかった。パタプティアンは、押されると反応する細胞を使い、2010年に圧力を感じとる受容体（PIEZO1、PIEZO2）を発表した。",
      fig: "sense-receptor",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、この発見が、体の位置や動きを感じるしくみ、血圧や呼吸の調整などの理解につながり、長くつづく痛みなどの治療の研究が進められていると書いている。",
      fig: "sense-use",
    },
  ],
  stories: [
    {
      title: "72番目の遺伝子",
      body: "研究員が候補の遺伝子を1つずつ調べ、72番目で細胞が押されても反応しなくなった。研究員は落ちついて「見つけました」と言った。",
    },
    {
      title: "ギリシャ語の名前",
      body: "見つけた受容体は、ギリシャ語で「圧力」を意味する言葉から PIEZO と名づけられた。",
    },
    {
      title: "山に登る先生",
      body: "研究の先生は、世界の高い山に登った登山家でもあった。",
    },
  ],
  impact: {
    lead: "温度と圧力のセンサーの発見は、感覚のしくみの理解を深めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "圧力の受容体",
        value: "2010年",
        note: "押されると反応する受容体 PIEZO1、PIEZO2 を発表した。",
        source: {
          label: "NobelPrize.org「Ardem Patapoutian – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/2021/patapoutian/biographical/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "デイビッド・ジュリアス（同じ年に受賞）", href: "/learn/nobel/djulius" },
    { label: "アクセルとバック（においのしくみ）", href: "/learn/nobel/axel" },
    { label: "中学理科（刺激と反応）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2021年10月4日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2021/press-release/",
    },
    {
      label: "NobelPrize.org「Ardem Patapoutian – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2021/patapoutian/facts/",
    },
    {
      label: "NobelPrize.org「Ardem Patapoutian – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2021/patapoutian/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
