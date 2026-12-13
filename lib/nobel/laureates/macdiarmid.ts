import type { NobelLaureate } from "../types";

// アラン・マクダイアミッド（2000年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2000年 化学賞の press release、アラン・マクダイアミッドの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const MACDIARMID: NobelLaureate = {
  id: "macdiarmid",
  group: "world",
  name: "アラン・マクダイアミッド",
  reading: "あらん・まくだいあみっど",
  nameEn: "Alan G. MacDiarmid",
  year: 2000,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for the discovery and development of conductive polymers",
  motivationJa:
    "電気を通すプラスチック（導電性ポリマー）の発見と発展に対して（白川英樹、アラン・ヒーガーと3人で受賞）",
  living: false,
  hitokoto:
    "ニュージーランド生まれの化学者。白川英樹、ヒーガーとともに、電気を通すプラスチックを生み出した。10代のころは自転車で牛乳を配達した。",
  data: [
    ["生まれ", "1927年4月14日、ニュージーランドのマスタートン"],
    ["亡くなった日", "2007年2月7日、アメリカのペンシルベニア州ドレクセルヒル"],
    ["受賞", "2000年 ノーベル化学賞（白川英樹、ヒーガーと3分の1ずつ）"],
    ["受賞のときの所属", "ペンシルベニア大学（アメリカ）"],
    ["学び", "ウェリントンのビクトリア大学（学士と修士）、1950年からアメリカのウィスコンシン大学で博士、イギリスのケンブリッジ大学"],
    ["しごと", "セント・アンドルーズ大学、その後ペンシルベニア大学で45年にわたって研究"],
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
      title: "朝は牛乳、夕方は新聞",
      body: "10代のころ、学校の前に自転車で牛乳を配達し、学校のあとは新聞を配った。",
    },
    {
      title: "1000倍のまちがい",
      body: "白川英樹の研究室で、学生が触媒を1000倍もこくしてしまったことから、銀色にかがやくポリアセチレンのうすい膜ができた。それが電気を通すポリマーの研究につながった。",
    },
    {
      title: "化学の本",
      body: "子どものころ、化学の子ども向けの本を1年以上借りて、くりかえし読んだ。",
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
    { label: "アラン・ヒーガー（同じ年に受賞）", href: "/learn/nobel/heeger" },
    { label: "中学理科（電流とそのはたらき）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2000年10月10日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2000/press-release/",
    },
    {
      label: "NobelPrize.org「Alan G. MacDiarmid – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2000/macdiarmid/facts/",
    },
    {
      label: "NobelPrize.org「Alan G. MacDiarmid – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2000/macdiarmid/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
