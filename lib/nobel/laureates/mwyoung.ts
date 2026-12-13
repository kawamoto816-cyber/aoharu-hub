import type { NobelLaureate } from "../types";

// マイケル・ヤング（2017年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（マイケル・ヤングの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const MWYOUNG: NobelLaureate = {
  id: "mwyoung",
  group: "world",
  name: "マイケル・ヤング",
  reading: "まいける・やんぐ",
  nameEn: "Michael W. Young",
  year: 2017,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries of molecular mechanisms controlling the circadian rhythm",
  motivationJa:
    "体内時計（概日リズム）をつかさどる分子のしくみの発見に対して（ジェフリー・ホール、マイケル・ロスバッシュと3人で受賞）",
  living: true,
  hitokoto:
    "体内時計のしくみを明らかにしたアメリカの科学者。11、12歳のころ、渡り鳥が体内時計を使うことを本で知った。",
  data: [
    ["生まれ", "1949年3月28日、アメリカのフロリダ州マイアミ"],
    ["受賞", "2017年 ノーベル生理学・医学賞（ホール、ロスバッシュと3分の1ずつ）"],
    ["受賞のときの所属", "ロックフェラー大学（アメリカ）"],
    ["学び", "1975年 テキサス大学で博士"],
    ["しごと", "スタンフォード大学、1978年からロックフェラー大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "生き物の体の中には、昼と夜にあわせて体のリズムを調整する「体内時計」がある。でも、その時計がどのようなしくみで動いているのかはわかっていなかった。",
      fig: "clock-question",
    },
    {
      title: "どう考えたか",
      body: "1984年、ホール、ロスバッシュ、ヤングは、ショウジョウバエで、体内時計にかかわる遺伝子（period）をとり出した。この遺伝子からできるたんぱく質は、夜にたまり、昼にこわされる。",
      fig: "clock-per",
    },
    {
      title: "どう確かめられたか",
      body: "ほかのたんぱく質も加わって、細胞の中で自分でリズムをきざむ時計のしくみができている。同じしくみは、ほかの動物や植物にも当てはまる。",
      fig: "clock-loop",
    },
  ],
  stories: [
    {
      title: "渡り鳥の時計",
      body: "11、12歳のころ、渡り鳥が体内時計を使っていると書かれた本を読んだ。",
    },
    {
      title: "脳の模型",
      body: "プラモデルで、脳や人体の模型をつくった。",
    },
    {
      title: "石切り場の池",
      body: "家の近くの古い石切り場の池で、オタマジャクシやは虫類をさがした。",
    },
  ],
  impact: {
    lead: "体内時計のしくみの発見は、眠りや健康の研究に大きな手がかりをあたえました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "period 遺伝子",
        value: "1984年",
        note: "ショウジョウバエで、体内時計にかかわる遺伝子をとり出した。",
        source: {
          label: "NobelPrize.org「Jeffrey C. Hall – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/2017/hall/facts/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジェフリー・ホール（同じ年に受賞）", href: "/learn/nobel/jchall" },
    { label: "マイケル・ロスバッシュ（同じ年に受賞）", href: "/learn/nobel/rosbash" },
    { label: "トーマス・モーガン（ショウジョウバエの遺伝学）", href: "/learn/nobel/morgan" },
    { label: "中学理科（生物のからだのつくり）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Michael W. Young – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2017/young/facts/",
    },
    {
      label: "NobelPrize.org「Michael W. Young – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2017/young/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
