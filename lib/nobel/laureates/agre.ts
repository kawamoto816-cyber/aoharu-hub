import type { NobelLaureate } from "../types";

// ピーター・アグレ（2003年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2003年 化学賞の press release、ピーター・アグレの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// 水チャネルの年は press release の1988年にした。facts は1990年、biographical は1991年の実験を書いており、資料によって書き方がちがう。

export const AGRE: NobelLaureate = {
  id: "agre",
  group: "world",
  name: "ピーター・アグレ",
  reading: "ぴーたー・あぐれ",
  nameEn: "Peter Agre",
  year: 2003,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for the discovery of water channels",
  motivationJa:
    "水の通り道（水チャネル）を発見したことに対して（受賞の2分の1。残りはマキノン）",
  living: true,
  hitokoto:
    "細胞の膜で水だけを通す通り道「アクアポリン」を見つけた医学者。カナダの自然の中をカヌーで旅するのがすき。",
  data: [
    ["生まれ", "1949年1月30日、アメリカのミネソタ州ノースフィールド"],
    ["受賞", "2003年 ノーベル化学賞（受賞の2分の1）"],
    ["受賞のときの所属", "ジョンズ・ホプキンス大学 医学部（アメリカのボルティモア）"],
    ["学び", "1974年 ジョンズ・ホプキンス大学で医学の学位"],
    ["しごと", "クリーブランドとノースカロライナで医師の研修、1981年からジョンズ・ホプキンス大学（1993年 教授）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "細胞は、膜でつつまれている。水やイオン（電気をおびた原子）が膜をどうやって出入りするのかは、長いあいだなぞだった。",
      fig: "ch-membrane",
    },
    {
      title: "どう考えたか",
      body: "1988年、アグレは、膜にある1つのたんぱく質をとり出し、それが水だけを通す「水の通り道（水チャネル）」であることを確かめ、アクアポリンと名づけた。1998年、マキノンは、カリウムイオンだけを通す通り道（イオンチャネル）の立体の形を、原子の大きさまで明らかにした。",
      fig: "ch-channels",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、この発見が、腎臓が尿から水をとりもどすしくみや、腎臓、心臓、筋肉、神経の病気の理解に役立つと書いている。",
      fig: "ch-use",
    },
  ],
  stories: [
    {
      title: "ポップコーンのように",
      body: "水チャネルを入れたカエルの卵を真水に入れると、ポップコーンのようにはじけた。入れていない卵は、はじけなかった。",
    },
    {
      title: "アクアポリンという名前",
      body: "講演の前の昼ごはんのとき「アクアポリン」という名前が出て、みんながぴったりだと賛成した。",
    },
    {
      title: "カヌーの旅",
      body: "カナダの自然の中をカヌーで旅するのが大すきだ。",
    },
  ],
  impact: {
    lead: "細胞の膜の通り道の発見は、生き物のしくみの理解を深めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "アクアポリン",
        value: "1988年",
        note: "水だけを通す膜のたんぱく質をとり出し、のちに水チャネルだと確かめた。",
        source: {
          label: "NobelPrize.org「Press release（2003年10月8日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2003/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ロデリック・マキノン（同じ年に受賞）", href: "/learn/nobel/mackinnon" },
    { label: "アーウィン・ネーアー（イオンチャネルを調べる方法）", href: "/learn/nobel/neher" },
    { label: "中学理科（生物のからだと細胞）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2003年10月8日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2003/press-release/",
    },
    {
      label: "NobelPrize.org「Peter Agre – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2003/agre/facts/",
    },
    {
      label: "NobelPrize.org「Peter Agre – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2003/agre/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
