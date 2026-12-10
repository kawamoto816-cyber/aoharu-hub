import type { NobelLaureate } from "../types";

// ウラジミール・プレローグ（1975年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1975年 化学賞のプレローグの facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts のことばだけ。国をうつったいきさつ（戦争）、家族のことは書かない。

export const PRELOG: NobelLaureate = {
  id: "prelog",
  group: "world",
  name: "ウラジミール・プレローグ",
  reading: "うらじみーる・ぷれろーぐ",
  nameEn: "Vladimir Prelog",
  year: 1975,
  field: "chemistry",
  share: 1 / 2,
  motivationEn: "for his research into the stereochemistry of organic molecules and reactions",
  motivationJa: "有機分子とその反応の立体化学（分子の形の向き）の研究に対して（ジョン・コーンフォースと2人で受賞）",
  living: false,
  hitokoto:
    "分子の形と、その分子がどう反応するかのつながりを調べた化学者。右手と左手のように、鏡にうつした形の2つの分子も研究した。",
  data: [
    ["生まれ", "1906年7月23日、サラエボ（当時はオーストリア＝ハンガリー、いまのボスニア・ヘルツェゴビナ）"],
    ["亡くなった日", "1998年1月7日、スイスのチューリッヒ"],
    ["受賞", "1975年 ノーベル化学賞（コーンフォースと2分の1ずつ）"],
    ["受賞のときの所属", "スイス連邦工科大学（ETH）チューリッヒ校"],
    ["学び", "1924〜29年 プラハのチェコ工科大学で化学を学ぶ、1929年 博士"],
    [
      "しごと",
      "1929年 プラハの化学薬品の研究所、1935年 ザグレブ大学、1941年 チューリッヒのETH（1952年 教授、1957年 研究室の長）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "有機分子は、炭素などの原子がつながってできている。分子の形がちがうと、反応のしかたも変わる。では、分子のつくりと反応のしかたには、どんなつながりがあるのだろうか。",
      fig: "prelog-shape",
    },
    {
      title: "どう考えたか",
      body: "1940年代の終わりごろから、プレローグは、中くらいの大きさの輪になった分子や、分子の中のはなれた部分どうしがふれあうことでおこる反応を調べた。",
      fig: "prelog-ring",
    },
    {
      title: "どう確かめられたか",
      body: "プレローグは、右手と左手のように、鏡にうつすと重なり合う2つの形がある物質も調べ、その2つの形がそれぞれどう反応するのかを研究した。",
      fig: "prelog-mirror",
    },
  ],
  stories: [
    {
      title: "サラエボからザグレブへ",
      body: "サラエボで生まれ、1915年にザグレブへうつって学校にかよった。",
    },
    {
      title: "プラハで化学を学ぶ",
      body: "1924年から29年まで、プラハのチェコ工科大学で化学を学び、博士になった。",
    },
    {
      title: "ルジチカのあとをつぐ",
      body: "1941年からチューリッヒのETHで研究した。長く協力したレオポルト・ルジチカのあとをついで、1957年に研究室の長になった。1959年にスイスの市民になった。",
    },
  ],
  impact: {
    lead: "分子の形と反応のつながりの研究は、有機化学の土台の1つになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "立体化学の研究",
        value: "1940年代の終わりから",
        note: "分子のつくりと反応のしかたのつながりを調べた。",
        source: {
          label: "NobelPrize.org「Vladimir Prelog – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1975/prelog/facts/",
        },
      },
      {
        label: "ETHの研究室の長",
        value: "1957年",
        note: "チューリッヒのETHの有機化学研究室の長になった。",
        source: {
          label: "NobelPrize.org「Vladimir Prelog – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1975/prelog/biographical/",
        },
      },
    ],
    moneyNote:
      "立体化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジョン・コーンフォース（同じ年に受賞・酵素の反応の立体化学）", href: "/learn/nobel/cornforth" },
    { label: "レオポルト・ルジチカ（ETHで長く協力した）", href: "/learn/nobel/ruzicka" },
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1975」",
      url: "https://www.nobelprize.org/prizes/chemistry/1975/summary/",
    },
    {
      label: "NobelPrize.org「Vladimir Prelog – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1975/prelog/facts/",
    },
    {
      label: "NobelPrize.org「Vladimir Prelog – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1975/prelog/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
