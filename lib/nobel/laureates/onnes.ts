import type { NobelLaureate } from "../types";

// ヘイケ・カメルリング・オネス（1913年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1913年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。
// 温度は、biographical「0.9K（ケルビン）まで」、スピーチ「液体ヘリウムで4.3〜1.15K の範囲で研究」。摂氏に直した数字は書かない（水素の -259℃ はスピーチの数字）。
// 超伝導は facts・biographical の「1911年、水銀の電気抵抗が絶対零度の数度上で完全になくなった」。

export const ONNES: NobelLaureate = {
  id: "onnes",
  group: "world",
  name: "カメルリング・オネス",
  reading: "かめるりんぐ・おねす",
  nameEn: "Heike Kamerlingh Onnes",
  year: 1913,
  field: "physics",
  share: 1,
  motivationEn:
    "for his investigations on the properties of matter at low temperatures which led, inter alia, to the production of liquid helium",
  motivationJa:
    "低い温度での物質の性質の研究、とくに液体ヘリウムをつくり出したことに対して（単独受賞）",
  living: false,
  hitokoto:
    "1908年、気体のヘリウムを初めて液体にした人。さらに冷やした水銀の電気抵抗が消える「超伝導」を、1911年に見つけた。",
  photo: {
    src: "/media/nobel/onnes.jpg",
    width: 400,
    height: 552,
    alt: "口ひげの男性がほほえむ、セピア色の肖像。下にサイン",
    caption: "カメルリング・オネス（1913年）",
    credit: {
      via: "Wikimedia Commons",
      author: "Nobel Foundation（Les Prix Nobel 1913）",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Kamerlingh_Onnes_signed.jpg",
    },
  },
  data: [
    ["生まれ", "1853年9月21日、オランダのフローニンゲン"],
    ["亡くなった日", "1926年2月21日、ライデン"],
    ["受賞", "1913年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "ライデン大学"],
    [
      "学び",
      "フローニンゲン大学、ハイデルベルク（ブンゼンとキルヒホッフのもと）。1879年 博士",
    ],
    [
      "しごと",
      "1878年 デルフト工科大学の助手、1882年 ライデン大学の実験物理学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "物質を、絶対零度（もっとも低い温度）近くまで冷やすと、どんな性質になるのか。それを調べるには、まず、とても低い温度をつくる必要があった。",
      fig: "onnes-cold",
    },
    {
      title: "どう考えたか",
      body: "オネスは、ファン・デル・ワールスの「対応状態の法則」を広い温度で確かめるため、ライデンに低温の研究所をつくった。くふうした装置で、1908年、ついにヘリウムを液体にした。のちに約0.9K（ケルビン）まで冷やし、当時、絶対零度にもっとも近づいた。",
      fig: "onnes-helium",
    },
    {
      title: "どう確かめられたか",
      body: "液体ヘリウムで金属を冷やして電気抵抗をはかると、1911年、水銀の電気抵抗が、絶対零度の数度上で完全になくなった。この現象は「超伝導」とよばれるようになった。スズや鉛などの純粋な金属でも同じことが起きた。",
      fig: "onnes-super",
    },
  ],
  stories: [
    {
      title: "18歳で金メダル",
      body: "1871年、18歳のとき、ユトレヒト大学の懸賞論文で金メダルを受けた。",
    },
    {
      title: "職人を育てる学校",
      body: "1901年、実験の装置をつくる職人や、ガラス細工の職人を育てる学校をつくった。低温の研究には、すぐれた装置が欠かせなかった。",
    },
    {
      title: "弟子たちがひきついだ",
      body: "弟子のケーソムやド・ハースが、さらに低い温度での研究を続けた。研究所は、いま「カメルリング・オネス研究所」とよばれている。",
    },
  ],
  impact: {
    lead: "とても低い温度をつくる技術と超伝導の発見は、低温の物理学という分野をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ヘリウムの液化",
        value: "1908年",
        note: "ヘリウムを初めて液体にした。",
        source: {
          label: "NobelPrize.org「Heike Kamerlingh Onnes – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1913/onnes/facts/",
        },
      },
      {
        label: "到達した温度",
        value: "約0.9K",
        note: "当時、絶対零度にもっとも近づいた温度。",
        source: {
          label: "NobelPrize.org「Heike Kamerlingh Onnes – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1913/onnes/biographical/",
        },
      },
    ],
    moneyNote:
      "低温研究や超伝導の発見の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ベドノルツ、ミュラー（焼きものの超伝導）", href: "/learn/nobel/bednorz" },
    { label: "中学理科（状態変化）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・電気抵抗）", href: "/learn/ko-rika" },
    {
      label: "ファン・デル・ワールス（気体と液体の式）",
      href: "/learn/nobel/waals",
    },
    { label: "ラムゼー（ヘリウムを見つけた）", href: "/learn/nobel/ramsay" },
    {
      label: "ブリッジマン（とても高い圧力の研究）",
      href: "/learn/nobel/bridgman",
    },
    {
      label: "ジオーク（磁場でとても低い温度へ）",
      href: "/learn/nobel/giauque",
    },
    { label: "ランダウ（液体ヘリウムの理論）", href: "/learn/nobel/landau" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1913」",
      url: "https://www.nobelprize.org/prizes/physics/1913/summary/",
    },
    {
      label: "NobelPrize.org「Heike Kamerlingh Onnes – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1913/onnes/facts/",
    },
    {
      label: "NobelPrize.org「Heike Kamerlingh Onnes – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1913/onnes/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1913年 物理学賞）",
      url: "https://www.nobelprize.org/prizes/physics/1913/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};
