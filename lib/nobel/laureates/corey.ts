import type { NobelLaureate } from "../types";

// イライアス・コーリー（1990年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1990年 化学賞の press release、イライアス・コーリーの facts、biographical）で確かめた（2026-12-13）。戦争、軍備、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const COREY: NobelLaureate = {
  id: "corey",
  group: "world",
  name: "イライアス・コーリー",
  reading: "いらいあす・こーりー",
  nameEn: "Elias James Corey",
  year: 1990,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his development of the theory and methodology of organic synthesis",
  motivationJa:
    "有機化合物を人の手でつくる（有機合成）理論と方法を発展させたことに対して（単独受賞）",
  living: true,
  hitokoto:
    "つくりたい分子から「逆にたどって」材料を考える方法（逆合成解析）を生み出し、100ほどの大切な物質をつくった化学者。",
  data: [
    ["生まれ", "1928年7月12日、アメリカのマサチューセッツ州メシュエン"],
    ["受賞", "1990年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "ハーバード大学（アメリカ）"],
    ["学び", "16歳で高校を卒業、1945年からマサチューセッツ工科大学（1950年までに博士の研究を終える）"],
    ["しごと", "1950年 イリノイ大学（1956年 27歳で教授）、1959年からハーバード大学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "くすりなどに使われる複雑な炭素の化合物を、かんたんで安い材料から人の手でつくりたい。でも、どこから手をつければよいか、決まった考え方がなかった。",
      fig: "retro-target",
    },
    {
      title: "どう考えたか",
      body: "1950年代の終わりから、コーリーは、つくりたい分子からぎゃくにたどる方法（逆合成解析）を考えた。どの結びつきを切ればよいかを考えて、分子をより小さな部分に分けていき、手に入る材料にたどりつくまでくり返す。",
      fig: "retro-back",
    },
    {
      title: "どう確かめられたか",
      body: "材料がわかったら、こんどは順番に組み立てる。この考え方はコンピューターでも使える。コーリーはこの方法で100ほどの大切な天然の物質をつくった。ノーベル財団の発表は、くすりの物質が手に入りやすくなったことも書いている。",
      fig: "retro-use",
    },
  ],
  stories: [
    {
      title: "スポーツが大すき",
      body: "子どものころは、フットボールや野球、山歩きが大すきだった。",
    },
    {
      title: "化学にめざめる",
      body: "はじめは電子工学に興味があったが、大学のすばらしい先生たちと、実験の問題を解く楽しさで、化学に夢中になった。",
    },
    {
      title: "1957年のひらめき",
      body: "1957年10月、合成の計画を筋道立てて考える方法を思いついた。その年、スウェーデンでベリストロームをたずね、プロスタグランジンにも興味をもった。",
    },
  ],
  impact: {
    lead: "逆合成解析は、複雑な分子をつくる道すじを考える基本の方法になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "逆合成解析",
        value: "1950年代の終わりから",
        note: "つくりたい分子から逆にたどって、材料と道すじを考える方法を生み出した。",
        source: {
          label: "NobelPrize.org「Elias James Corey – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1990/corey/facts/",
        },
      },
      {
        label: "つくった物質",
        value: "100ほど",
        note: "ノーベル財団の発表は、植物のホルモンやプロスタグランジンなど、100ほどの大切な天然の物質をつくったと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1990年10月17日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1990/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ロバート・ウッドワード（合成の計画を見せた）", href: "/learn/nobel/woodward" },
    { label: "スネ・ベリストローム（プロスタグランジン）", href: "/learn/nobel/bergstrom" },
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1990年10月17日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1990/press-release/",
    },
    {
      label: "NobelPrize.org「Elias James Corey – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1990/corey/facts/",
    },
    {
      label: "NobelPrize.org「Elias James Corey – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1990/corey/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
