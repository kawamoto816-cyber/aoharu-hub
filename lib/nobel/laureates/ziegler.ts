import type { NobelLaureate } from "../types";

// カール・チーグラー（1963年 化学賞、半分。のこり半分はナッタ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1963年の summary）で確かめた（2026-12-06）。
// 「低い圧力」「ふつうの温度」ということばは読んだページにないので使わない。ポリエチレンの名前は biographical による。
// 戦争のあとの学会のことは書かない。亡くなった場所は facts だけなので書かない。図の1枚目はナッタのページと同じものを使う。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const ZIEGLER: NobelLaureate = {
  id: "ziegler",
  group: "world",
  name: "カール・チーグラー",
  reading: "かーる・ちーぐらー",
  nameEn: "Karl Ziegler",
  year: 1963,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for their discoveries in the field of the chemistry and technology of high polymers",
  motivationJa:
    "高分子（ポリマー）の化学と技術の分野での発見に対して（ナッタと半分ずつ）",
  living: false,
  hitokoto:
    "アルミニウムの化合物を触媒にして、プラスチックの長い分子のくさりを1つずつのばしていく方法を考え出した、ドイツの化学者。",
  data: [
    ["生まれ", "1898年11月26日、ドイツのヘルザ（カッセルの近く）"],
    ["亡くなった日", "1973年8月12日"],
    ["受賞", "1963年 ノーベル化学賞（ナッタとともに。半分）"],
    [
      "受賞のときの所属",
      "マックス・プランク石炭研究所（ドイツ、ミュールハイム・アン・デア・ルール）",
    ],
    ["学び", "1920年 マールブルク大学を卒業"],
    [
      "しごと",
      "ハイデルベルク大学の講師、1936年 ハレ大学の教授、1943〜1969年 マックス・プランク石炭研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "プラスチックは、小さな分子が長いくさりのようにつながった、とても大きな分子でできている。このくさりを、どうやってつくればよいか。",
      fig: "natta-chain",
    },
    {
      title: "どう考えたか",
      body: "1953年、チーグラーは、アルミニウムの化合物を触媒にして、くさりをつくる方法を考え出した。触媒は反応をはやめるが、できあがったものの一部にはならない。",
      fig: "ziegler-catalyst",
    },
    {
      title: "どう確かめられたか",
      body: "アルミニウムのまわりの電子のならび方のおかげで、分子が引きよせられ、くさりとアルミニウムの原子のあいだに入りこむ。こうして、くさりが1つずつのびていく。",
      fig: "ziegler-step",
    },
  ],
  stories: [
    {
      title: "シカゴで教える",
      body: "1936年、アメリカのシカゴ大学で、客員教授として講義をした。",
    },
    {
      title: "若いころの賞",
      body: "1935年、炭素の化合物の研究で、リービッヒ・メダルを受けた。",
    },
    {
      title: "家族の仕事",
      body: "1922年に結婚した。娘は医学博士、息子は物理学者で弁理士になった。",
    },
  ],
  impact: {
    lead: "プラスチックのくさりをつくる新しい触媒を見つけ、ナッタの研究にもつながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "アルミニウムの触媒",
        value: "1953年",
        note: "アルミニウムの化合物を触媒にして、くさりをつくる方法を考え出した。",
        source: {
          label: "NobelPrize.org「Karl Ziegler – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1963/ziegler/facts/",
        },
      },
      {
        label: "ポリエチレン",
        value: "密度の高いもの",
        note: "混ぜた触媒で、密度の高いポリエチレンをつくる方法などを見つけた。",
        source: {
          label: "NobelPrize.org「Karl Ziegler – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1963/ziegler/biographical/",
        },
      },
    ],
    moneyNote:
      "ポリマーの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（プラスチックの性質）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・高分子）", href: "/learn/ko-rika" },
    { label: "ナッタ（いっしょに受賞）", href: "/learn/nobel/natta" },
    {
      label: "シュタウディンガー（高分子の考え）",
      href: "/learn/nobel/staudinger",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1963」",
      url: "https://www.nobelprize.org/prizes/chemistry/1963/summary/",
    },
    {
      label: "NobelPrize.org「Karl Ziegler – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1963/ziegler/facts/",
    },
    {
      label: "NobelPrize.org「Karl Ziegler – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1963/ziegler/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
