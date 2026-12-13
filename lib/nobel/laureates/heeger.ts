import type { NobelLaureate } from "../types";

// アラン・ヒーガー（2000年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2000年 化学賞の press release、アラン・ヒーガーの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const HEEGER: NobelLaureate = {
  id: "heeger",
  group: "world",
  name: "アラン・ヒーガー",
  reading: "あらん・ひーがー",
  nameEn: "Alan J. Heeger",
  year: 2000,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the discovery and development of conductive polymers",
  motivationJa:
    "電気を通すプラスチック（導電性ポリマー）の発見と発展に対して（白川英樹、アラン・マクダイアミッドと3人で受賞）",
  living: true,
  hitokoto:
    "白川英樹、マクダイアミッドとともに、電気を通すプラスチックを生み出した物理学者。ちょっとした聞きまちがいが共同研究のきっかけになった。",
  data: [
    ["生まれ", "1936年1月22日、アメリカのアイオワ州スーシティ"],
    ["受賞", "2000年 ノーベル化学賞（白川英樹、マクダイアミッドと3分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア大学サンタバーバラ校（アメリカ）"],
    ["学び", "ネブラスカ大学（物理学と数学）、カリフォルニア大学バークレー校で博士"],
    ["しごと", "ペンシルベニア大学で20年あまり、その後カリフォルニア大学サンタバーバラ校"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "プラスチックは、同じつくりが規則正しくくり返されて長い鎖になった分子（ポリマー）でできている。金属とちがって電気を通さないと教えられてきた。じっさい、電線の銅線のまわりをおおう絶縁体に使われている。",
      fig: "shirakawa-common",
    },
    {
      title: "どう考えたか",
      body: "白川・ヒーガー・マクダイアミッドの3人は、1970年代の終わりに、電気を通すポリマーを作れることを示した。条件は2つ。炭素の原子のあいだの結合が、1本と2本で交互に並んでいること。そして「ドーピング」をすること。ドーピングとは、電子を取りのぞく（酸化）か、加える（還元）こと。",
      fig: "shirakawa-chain",
    },
    {
      title: "どう確かめられたか",
      body: "ドーピングでできた「穴」や余分な電子は、分子の鎖にそって動くことができる。そのため、ポリマーが電気を通すようになる。ノーベル財団は、この発見から、写真フィルムの帯電防止、コンピュータの画面を電磁波から守るシールド、日ざしをさえぎる「スマート」窓、発光ダイオード、太陽電池、携帯電話の表示画面などへの応用が生まれたと発表している。",
      fig: "shirakawa-move",
    },
  ],
  stories: [
    {
      title: "聞きまちがいから",
      body: "ヒーガーが話した物質の名前を、ある化学者が「スズ（金属）」と聞きまちがえた。それが共同研究のはじまりになった。",
    },
    {
      title: "実験の道へ",
      body: "理論の研究者になるより実験のほうが向いているとアドバイスされ、実験の道を選んだ。",
    },
  ],
  impact: {
    lead: "電気を通すプラスチックは、新しい電子部品の材料になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "導電性ポリマー",
        value: "1970年代の終わり",
        note: "白川英樹たちと、電気を通すポリマーを作れることを示した。",
        source: {
          label: "NobelPrize.org「Press release（2000年10月10日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2000/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "白川英樹（同じ年に受賞）", href: "/learn/nobel/shirakawa" },
    { label: "アラン・マクダイアミッド（同じ年に受賞）", href: "/learn/nobel/macdiarmid" },
    { label: "中学理科（電流とそのはたらき）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2000年10月10日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2000/press-release/",
    },
    {
      label: "NobelPrize.org「Alan J. Heeger – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2000/heeger/facts/",
    },
    {
      label: "NobelPrize.org「Alan J. Heeger – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2000/heeger/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
