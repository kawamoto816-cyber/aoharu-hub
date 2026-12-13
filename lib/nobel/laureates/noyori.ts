import type { NobelLaureate } from "../types";

// 野依良治（2001年 化学賞。ノールズと賞の半分を分け、取り分は4分の1。のこり半分はシャープレス）。
// 事実は nobelprize.org（facts・プレスリリース）で確かめた（2026-12-04）。
// ノーベル財団の facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// 触媒の名前（BINAP など）や、工業で作られている具体的な製品名・生産量は、今回読んだページにないので書かない。

export const NOYORI: NobelLaureate = {
  id: "noyori",
  name: "野依良治",
  reading: "のより りょうじ",
  nameEn: "Ryoji Noyori",
  year: 2001,
  field: "chemistry",
  share: 0.25,
  motivationEn: "for their work on chirally catalysed hydrogenation reactions",
  motivationJa:
    "右手型・左手型のうち片方だけを作る触媒を使った、水素を足す反応の研究（ノールズと賞の半分を分けた）",
  living: true,
  hitokoto:
    "右手と左手のように、形が鏡うつしになった2つの分子。そのうち、ほしいほうだけを作り分ける「触媒」を発展させた人。薬づくりを大きく変えた。",
  data: [
    ["生まれ", "1938年9月3日、神戸"],
    [
      "受賞",
      "2001年 ノーベル化学賞（賞の半分をノールズと分け、のこり半分はシャープレス）",
    ],
    ["受賞のときの所属", "名古屋大学"],
    ["大学", "1967年 京都大学で博士号"],
    [
      "研究の場所",
      "1972年から名古屋大学の教授。2000年から名古屋大学 物質科学国際研究センター長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "多くの分子には、右手と左手のように、たがいに鏡うつしになった2つの形がある。部品は同じなのに、重ねあわせることはできない。生きものの体の中では、ふつう片方の形だけがはたらくので、1つの形は細胞に手ぶくろのようにぴったり合い、もう1つは害になることさえある。ノーベル財団は、1960年代のサリドマイドの薬害を例に挙げている。ところが、ふつうに分子を作ると、2つの形がまざってできてしまう。",
      fig: "noyori-mirror",
    },
    {
      title: "どう考えたか",
      body: "かぎは「触媒」だった。触媒は、自分はへらずに反応を速める物質である。触媒そのものを右手型か左手型の片方の形にしておけば、できる分子も片方の形だけになる。ノーベル財団によると、こうした触媒の分子1個で、ほしい形の分子を数百万個も作ることができる。野依は1968年に、分子に水素を足す反応で、このような触媒を使う方法を開発した。",
      fig: "noyori-catalyst",
    },
    {
      title: "どう確かめられたか",
      body: "アメリカのノールズの研究は、パーキンソン病の薬 L-DOPA を工場で作る方法につながった。野依はこの方法をさらに発展させ、いろいろな分子に使える触媒へとひろげた。2001年のノーベル化学賞は、半分をノールズと野依が分け、のこり半分を、酸化の反応で同じような触媒を開発したシャープレスが受けた。",
      fig: "noyori-share",
    },
  ],
  stories: [
    {
      title: "手ぶくろのように合う",
      body: "ノーベル財団は、分子の形と体の関係を、手と手ぶくろにたとえている。右手は右手用の手ぶくろにしか入らない。体の中の細胞も、分子の片方の形だけを受け入れることが多い。",
    },
    {
      title: "1個で数百万個",
      body: "触媒は、反応のあとも残って、何度でもはたらく。ノーベル財団は、片方の形だけを作る触媒の分子1個が、ほしい形の分子を数百万個作れると説明している。",
    },
    {
      title: "名古屋大学で",
      body: "野依は1967年に京都大学で博士号をとり、1972年から名古屋大学の化学の教授をつとめた。受賞のときの所属も名古屋大学である。",
    },
  ],
  impact: {
    lead: "この研究は、薬を作る工場で使われています。ノーベル財団は、3人の成果が多くの医薬品の工業生産に使われていると説明しています。",
    items: [
      {
        label: "作られている薬",
        value: "抗生物質・炎症をおさえる薬・心臓の薬など",
        note: "ノーベル財団のプレスリリースは、3人の成果が、抗生物質、抗炎症薬、心臓の薬などの工業的な合成に使われていると書いている。",
        source: {
          label: "NobelPrize.org 2001年化学賞 Press release",
          url: "https://www.nobelprize.org/prizes/chemistry/2001/press-release/",
        },
      },
      {
        label: "はじめの工業化",
        value: "パーキンソン病の薬 L-DOPA",
        note: "いっしょに受賞したノールズの研究が、L-DOPA を工場で作る方法につながった。野依は、この方法をいろいろな分子に使える触媒へと発展させた。",
        source: {
          label: "NobelPrize.org 2001年化学賞 Press release",
          url: "https://www.nobelprize.org/prizes/chemistry/2001/press-release/",
        },
      },
    ],
    moneyNote:
      "この研究の経済効果を金額で示した公的な資料は、今回さがした範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ウィリアム・ノールズ（同じ年に受賞）", href: "/learn/nobel/knowles" },
    { label: "バリー・シャープレス（同じ年に受賞）", href: "/learn/nobel/sharpless" },
    { label: "中学理科（化学変化と原子・分子）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・有機化合物と触媒）", href: "/learn/ko-rika" },
    {
      label: "硤合憲三（右手型・左手型の片寄りをふやす反応で化学賞）",
      href: "/learn/nobel/soai",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Ryoji Noyori – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2001/noyori/facts/",
    },
    {
      label:
        "NobelPrize.org「The Nobel Prize in Chemistry 2001 – Press release」",
      url: "https://www.nobelprize.org/prizes/chemistry/2001/press-release/",
    },
  ],
  checkedAt: "2026-12-04",
};
