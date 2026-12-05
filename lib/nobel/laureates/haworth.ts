import type { NobelLaureate } from "../types";

// ノーマン・ハース（ウォルター・ノーマン・ハース。1937年 化学賞、カラーと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1937年の speed read）で確かめた（2026-12-05）。
// 戦争中の仕事は書かない。亡くなった場所は facts だけなので書かない。
// 写真は、ウェルカム・コレクションの CC BY 4.0 の肖像を使う（下のサインの部分は切りとった）。

export const HAWORTH: NobelLaureate = {
  id: "haworth",
  group: "world",
  name: "ノーマン・ハース",
  reading: "のーまん・はーす",
  nameEn: "Walter Norman Haworth",
  year: 1937,
  field: "chemistry",
  share: 1 / 2,
  motivationEn: "for his investigations on carbohydrates and vitamin C",
  motivationJa: "炭水化物とビタミンCについての研究に対して（カラーと半分ずつ）",
  living: false,
  hitokoto:
    "砂糖やでんぷん、セルロースなど、炭水化物の分子の形を明らかにした人。ビタミンCの分子の形も決め、ビタミンCを人の手で作る道を開いた。",
  photo: {
    src: "/media/nobel/haworth.jpg",
    width: 400,
    height: 519,
    alt: "スーツ姿の男性の白黒の肖像写真",
    caption: "ノーマン・ハース",
    credit: {
      via: "Wikimedia Commons（ウェルカム・コレクション）",
      author: "作者不明",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Portrait_of_W.N._Haworth_Wellcome_L0020379.jpg",
    },
  },
  data: [
    ["生まれ", "1883年3月19日、イギリスのチョーリー（ランカシャー）"],
    ["亡くなった日", "1950年3月19日"],
    ["受賞", "1937年 ノーベル化学賞（カラーと半分ずつ）"],
    ["受賞のときの所属", "バーミンガム大学（イギリス）"],
    [
      "学び",
      "マンチェスター大学（1903年 入学、1906年 卒業）、ドイツのゲッティンゲン（1910年 博士）",
    ],
    [
      "しごと",
      "セント・アンドルーズ大学、ダラム大学をへて、1925〜1948年 バーミンガム大学の化学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "体は、炭水化物・タンパク質・脂肪のほかに、水や塩類、ビタミンとよばれる物質も必要とする。では、砂糖やでんぷんなどの炭水化物や、ビタミンCは、どんな分子の形をしているのだろうか。",
      fig: "haworth-question",
    },
    {
      title: "どう考えたか",
      body: "ハースは、糖をメタノールと反応させる方法を広げて、糖に目じるしをつけた物質を作り、それをもとに糖の形を調べた。1928年ごろまでに、麦芽糖や乳糖など、いろいろな糖や、でんぷん、セルロースの分子の形を明らかにした。",
      fig: "haworth-ring",
    },
    {
      title: "どう確かめられたか",
      body: "1933年、ハースはビタミンC（壊血病をふせぐ物質）の分子の形を決めた。この結果は、ビタミンCを人の手で作る道を開いた。ビタミンC（アスコルビン酸）を合成できたことで、商品として作る費用は大きく下がった。",
      fig: "haworth-vitaminc",
    },
  ],
  stories: [
    {
      title: "14歳で家の仕事へ",
      body: "14歳で学校をはなれ、父のもとでリノリウム（床にしく材料）のデザインと製造を学んだ。染料をあつかう仕事から化学に興味をもち、個人の指導を受けて大学の入学試験に合格した。",
    },
    {
      title: "最短で学位を",
      body: "マンチェスター大学ではパーキン（息子）のもとで学んだ。1910年に博士、1911年にマンチェスターで理学博士の学位をとり、これはできるかぎり短い期間でとったものだった。",
    },
    {
      title: "糖の本",
      body: "1929年には、糖の分子の形についての本『The Constitution of Sugars』を書いた。",
    },
  ],
  impact: {
    lead: "炭水化物とビタミンCの形を明らかにしたことは、ビタミンCを人の手で作ることにつながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ビタミンCの分子の形を決めた年",
        value: "1933年",
        note: "この結果が、ビタミンCを人の手で作る道を開いた。",
        source: {
          label: "NobelPrize.org「Norman Haworth – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1937/haworth/facts/",
        },
      },
      {
        label: "ビタミンCを作る費用",
        value: "大きく下がった",
        note: "アスコルビン酸の合成で、商品として作る費用が大きく下がった。",
        source: {
          label: "NobelPrize.org「Norman Haworth – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1937/haworth/biographical/",
        },
      },
    ],
    moneyNote:
      "炭水化物とビタミンCの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（消化と吸収）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・糖類）", href: "/learn/ko-rika" },
    {
      label: "セント＝ジェルジ（ビタミンCをとり出す）",
      href: "/learn/nobel/szentgyorgyi",
    },
    {
      label: "エミール・フィッシャー（糖の研究）",
      href: "/learn/nobel/efischer",
    },
    { label: "カラー（同じ年の受賞）", href: "/learn/nobel/karrer" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1937 – Speed read」",
      url: "https://www.nobelprize.org/prizes/chemistry/1937/speedread/",
    },
    {
      label: "NobelPrize.org「Norman Haworth – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1937/haworth/facts/",
    },
    {
      label: "NobelPrize.org「Norman Haworth – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1937/haworth/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
