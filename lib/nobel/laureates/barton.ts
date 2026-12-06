import type { NobelLaureate } from "../types";

// デレク・バートン（1969年 化学賞、2分の1。ハッセルとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1969年の summary）で確かめた（2026-12-06）。
// 立体配座の説明と1950年代の研究は facts、1950年の論文と「配座解析」は biographical のことば。
// 1942〜1944年の仕事（戦争中）と、政府の委員のことは書かない。家族のことは書かない。
// 生まれた場所・亡くなった場所は facts だけ。亡くなった場所は書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const BARTON: NobelLaureate = {
  id: "barton",
  group: "world",
  name: "デレク・バートン",
  reading: "でれく・ばーとん",
  nameEn: "Derek H. R. Barton",
  year: 1969,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for their contributions to the development of the concept of conformation and its application in chemistry",
  motivationJa:
    "「立体配座」という考え方を育て、化学に使えるようにしたことへの貢献に対して（ハッセルとともに）",
  living: false,
  hitokoto:
    "分子が自由にとれる「かたち（立体配座）」を、コレステロールなど体にかかわる物質で調べ、反応の予想に役立てた、イギリスの化学者。",
  data: [
    ["生まれ", "1918年9月8日、イギリスのグレーブセンド"],
    ["亡くなった日", "1998年3月16日"],
    ["受賞", "1969年 ノーベル化学賞（2分の1）"],
    ["受賞のときの所属", "インペリアル・カレッジ（イギリス・ロンドン）"],
    ["学び", "1940年 インペリアル・カレッジを卒業、1942年 博士（有機化学）"],
    [
      "しごと",
      "1953年 バークベック・カレッジの教授、1955年 グラスゴー大学の教授、1957年 インペリアル・カレッジの教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "炭素の化合物のつくりは、原子どうしの結びつきで決まる。でも、そのつくりは完全にかたいわけではなく、ある程度やわらかい。",
      fig: "barton-flexible",
    },
    {
      title: "どう考えたか",
      body: "そのため、分子はいくつかのちがう「かたち（立体配座）」をとることができ、そのかたちによって、ほかの物質との反応のしかたが変わる。",
      fig: "barton-shapes",
    },
    {
      title: "どう確かめられたか",
      body: "1950年、バートンは、ステロイドのような分子には、とりやすいかたちがあることを示した。1950年代には、胆汁酸、性ホルモン、コルチゾン、コレステロールなど、体にかかわる物質のかたちを調べた。こうして「配座解析」が始まった。",
      fig: "barton-steroid",
    },
  ],
  stories: [
    {
      title: "短い論文から",
      body: "1950年、雑誌『エクスペリエンティア』に「ステロイドの核の立体配座」という短い論文を出した。ここから「配座解析」が始まった。",
    },
    {
      title: "ハッセルの結果を使って",
      body: "物理化学の研究者たちが集めた結果、とくにいっしょに受賞したハッセルの結果をもとに考えた。",
    },
    {
      title: "ハーバードで教える",
      body: "1949〜1950年、アメリカのハーバード大学で、天然の物質の化学を教える客員講師をつとめた。",
    },
  ],
  impact: {
    lead: "分子のかたちから、反応を予想する道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "体にかかわる物質",
        value: "1950年代",
        note: "胆汁酸、性ホルモン、コルチゾン、コレステロールなどのかたちを調べた。",
        source: {
          label: "NobelPrize.org「Derek H. R. Barton – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1969/barton/facts/",
        },
      },
      {
        label: "配座解析の使い道",
        value: "合成の計画など",
        note: "分子のつくりを決めること、有機合成の計画、反応のしくみを調べることに役立つ。",
        source: {
          label: "NobelPrize.org「Derek H. R. Barton – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1969/barton/biographical/",
        },
      },
    ],
    moneyNote:
      "分子のかたちの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（原子と分子）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
    { label: "ハッセル（同じ年に受賞）", href: "/learn/nobel/hassel" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1969」",
      url: "https://www.nobelprize.org/prizes/chemistry/1969/summary/",
    },
    {
      label: "NobelPrize.org「Derek H. R. Barton – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1969/barton/facts/",
    },
    {
      label: "NobelPrize.org「Derek H. R. Barton – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1969/barton/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
