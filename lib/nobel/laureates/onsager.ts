import type { NobelLaureate } from "../types";

// ラルス・オンサーガー（1968年 化学賞、ひとりで受賞）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical）で確かめた（2026-12-06）。1968年の summary は読めなかった。
// 「熱と電気の流れ」などの具体的な例は読んだページにないので書かない。図も、資料のことばだけで表す。
// 亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const ONSAGER: NobelLaureate = {
  id: "onsager",
  group: "world",
  name: "ラルス・オンサーガー",
  reading: "らるす・おんさーがー",
  nameEn: "Lars Onsager",
  year: 1968,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for the discovery of the reciprocal relations bearing his name, which are fundamental for the thermodynamics of irreversible processes",
  motivationJa:
    "自分の名前がついた「相反定理」の発見に対して。この関係は、もとにもどらない変化の熱力学の土台になっている",
  living: false,
  hitokoto:
    "一方向にしか進まない変化（不可逆過程）を、数式でまとめて説明できる「オンサーガーの相反定理」を見つけた、ノルウェー生まれの化学者。",
  data: [
    ["生まれ", "1903年11月27日、ノルウェーのクリスチャニア（今のオスロ）"],
    ["亡くなった日", "1976年10月5日"],
    ["受賞", "1968年 ノーベル化学賞（ひとりで受賞）"],
    ["受賞のときの所属", "イェール大学（アメリカ）"],
    [
      "学び",
      "1925年 ノルウェー工科大学で化学工学を卒業、1935年 イェール大学で博士",
    ],
    [
      "しごと",
      "ブラウン大学の講師、1934年から イェール大学、1945〜1972年 理論化学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "熱力学は、熱と、熱がほかのエネルギーに変わることを調べる学問で、原子や分子の動きを統計で表す。変化の中には、一方向にしか進まず、もとにもどらないもの（不可逆過程）がある。",
      fig: "onsager-heat",
    },
    {
      title: "どう考えたか",
      body: "オンサーガーは、いろいろな不可逆過程を表す数式を調べた。",
      fig: "onsager-oneway",
    },
    {
      title: "どう確かめられたか",
      body: "1931年、それらのあいだのつながりを見つけ、のちに「相反定理」とよばれる式にまとめた。これで、不可逆過程を完全に表せるようになった。",
      fig: "onsager-relations",
    },
  ],
  stories: [
    {
      title: "とび級",
      body: "オスロのフログネル学校で、すぐに1学年とばすようにすすめられ、1920年に卒業した。",
    },
    {
      title: "デバイのもとで",
      body: "大学を出たあと、スイスのチューリッヒで、デバイとヒュッケルのもとで約2年すごした。",
    },
    {
      title: "アイゲンのすすめで",
      body: "1962年、アイゲンのすすめで、脳や神経を研究する仲間のグループに加わった。",
    },
  ],
  impact: {
    lead: "もとにもどらない変化を、まとめて表す道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "相反定理",
        value: "1931年",
        note: "不可逆過程の数式のあいだのつながりを見つけた。",
        source: {
          label: "NobelPrize.org「Lars Onsager – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1968/onsager/facts/",
        },
      },
      {
        label: "イェール大学の教授",
        value: "1945〜1972年",
        note: "ギブズ記念の理論化学の教授をつとめた。",
        source: {
          label: "NobelPrize.org「Lars Onsager – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1968/onsager/biographical/",
        },
      },
    ],
    moneyNote:
      "熱力学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（エネルギーの変わり方）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・熱化学）", href: "/learn/ko-rika" },
    { label: "デバイ（チューリッヒでの先生）", href: "/learn/nobel/debye" },
    { label: "アイゲン（神経の研究にさそった）", href: "/learn/nobel/eigen" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Lars Onsager – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1968/onsager/facts/",
    },
    {
      label: "NobelPrize.org「Lars Onsager – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1968/onsager/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
