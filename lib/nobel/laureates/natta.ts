import type { NobelLaureate } from "../types";

// ジュリオ・ナッタ（1963年 化学賞、半分。のこり半分はチーグラー）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1963年の summary）で確かめた（2026-12-06）。
// 触媒を見つけた年は「1955年」（facts）、研究を始めた年は「1953年」（biographical）なので、出典名をつけて書く。
// 製品の商品名は書かない。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const NATTA: NobelLaureate = {
  id: "natta",
  group: "world",
  name: "ジュリオ・ナッタ",
  reading: "じゅりお・なった",
  nameEn: "Giulio Natta",
  year: 1963,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for their discoveries in the field of the chemistry and technology of high polymers",
  motivationJa:
    "高分子（ポリマー）の化学と技術の分野での発見に対して（チーグラーと半分ずつ）",
  living: false,
  hitokoto:
    "プラスチックの長い分子のくさりを、部品の向きをそろえてつくる触媒を見つけた、イタリアの化学者。",
  data: [
    ["生まれ", "1903年2月26日、イタリアのインペリア"],
    ["亡くなった日", "1979年5月2日"],
    ["受賞", "1963年 ノーベル化学賞（チーグラーとともに。半分）"],
    ["受賞のときの所属", "ミラノ工科大学（イタリア）"],
    ["学び", "1924年 ミラノ工科大学で化学工学を卒業"],
    [
      "しごと",
      "1933年 パヴィア大学の教授、ローマ大学、1936年 トリノ工科大学、1938年 ミラノ工科大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "プラスチックは、小さな分子が長いくさりのようにつながった、とても大きな分子でできている。",
      fig: "natta-chain",
    },
    {
      title: "どう考えたか",
      body: "チーグラーが、触媒を使ってこのくさりをつくる方法を考え出した。ナッタは、その方法をさらに発展させた。biographical によると、1953年にイタリアの化学会社の助けを受けて、この研究を始めた。",
      fig: "natta-catalyst",
    },
    {
      title: "どう確かめられたか",
      body: "facts によると、1955年、くさりの部品が決まった向きにそろうようにつくる触媒を見つけた。これで、ゴムのような材料や、布のような材料をつくれるようになった。biographical によると、1957年には工場で大量につくられるようになった。",
      fig: "natta-order",
    },
  ],
  stories: [
    {
      title: "結晶を調べることから",
      body: "若いころは、X 線や電子線を使って、固体の結晶を調べる研究をしていた。",
    },
    {
      title: "合成ゴムの研究",
      body: "1938年からは、合成ゴムの研究にも取りくんだ。",
    },
    {
      title: "700以上の論文",
      body: "700以上の論文を書き、そのうち約500が、部品の向きがそろったポリマーについてのものだった。",
    },
  ],
  impact: {
    lead: "部品の向きがそろったポリマーをつくる道を開き、新しいプラスチックや繊維につながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "向きをそろえる触媒",
        value: "1955年",
        note: "ゴムや布のような材料をつくれるようになった。",
        source: {
          label: "NobelPrize.org「Giulio Natta – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1963/natta/facts/",
        },
      },
      {
        label: "工場での生産",
        value: "1957年",
        note: "向きのそろったポリプロピレンが工場で大量につくられるようになった。",
        source: {
          label: "NobelPrize.org「Giulio Natta – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1963/natta/biographical/",
        },
      },
    ],
    moneyNote:
      "ポリマーの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（プラスチックの性質）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・高分子）", href: "/learn/ko-rika" },
    {
      label: "シュタウディンガー（高分子の考え）",
      href: "/learn/nobel/staudinger",
    },
    { label: "チーグラー（いっしょに受賞）", href: "/learn/nobel/ziegler" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1963」",
      url: "https://www.nobelprize.org/prizes/chemistry/1963/summary/",
    },
    {
      label: "NobelPrize.org「Giulio Natta – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1963/natta/facts/",
    },
    {
      label: "NobelPrize.org「Giulio Natta – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1963/natta/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
