import type { NobelLaureate } from "../types";

// マイケル・ロスバッシュ（2017年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（マイケル・ロスバッシュの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const ROSBASH: NobelLaureate = {
  id: "rosbash",
  group: "world",
  name: "マイケル・ロスバッシュ",
  reading: "まいける・ろすばっしゅ",
  nameEn: "Michael Rosbash",
  year: 2017,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries of molecular mechanisms controlling the circadian rhythm",
  motivationJa:
    "体内時計（概日リズム）をつかさどる分子のしくみの発見に対して（ジェフリー・ホール、マイケル・ヤングと3人で受賞）",
  living: true,
  hitokoto:
    "ホールとともに、体内時計の遺伝子としくみを調べたアメリカの科学者。大学院のころ、白い車に青いドアをつけて走った。",
  data: [
    ["生まれ", "1944年3月7日、アメリカのミズーリ州カンザスシティ"],
    ["受賞", "2017年 ノーベル生理学・医学賞（ホール、ヤングと3分の1ずつ）"],
    ["受賞のときの所属", "ブランダイス大学、ハワード・ヒューズ医学研究所（アメリカ）"],
    ["学び", "カリフォルニア工科大学、パリで1年、1970年 マサチューセッツ工科大学で博士"],
    ["しごと", "イギリスのエディンバラ大学で約3年、1974年からブランダイス大学"],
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
      title: "青いドアの車",
      body: "大学院のころ、先生と同じ古い車をもっていて、ドアを1まいとりかえたので、1年間「白い車に青いドア」で走った。",
    },
    {
      title: "「研究室にいたい」",
      body: "先生のシャツの「研究室にいたい（あるいはテニス）」という言葉に、研究の楽しさを感じた。",
    },
    {
      title: "パリの1年",
      body: "パリで1年すごし、フランス語を身につけてヨーロッパを旅した。",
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
    { label: "マイケル・ヤング（同じ年に受賞）", href: "/learn/nobel/mwyoung" },
    { label: "トーマス・モーガン（ショウジョウバエの遺伝学）", href: "/learn/nobel/morgan" },
    { label: "中学理科（生物のからだのつくり）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Michael Rosbash – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2017/rosbash/facts/",
    },
    {
      label: "NobelPrize.org「Michael Rosbash – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2017/rosbash/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
