import type { NobelLaureate } from "../types";

// 根岸英一（2010年 化学賞。ヘック、鈴木章と3人で受賞、取り分は3分の1）。2021年6月6日に亡くなった（ノーベル財団の facts）。
// 事実は nobelprize.org（facts・図解「Illustrated information」）とパデュー大学化学科の経歴ページで確かめた（2026-12-04）。私生活にはふれない。
// 反応を始めた時期は、facts が「1970年代のなかば」、図解が「1977年」なので両方書く。受賞歴の年は確かめられなかったので書かない。
// 図は鈴木章のページと同じもの。肖像は BloodIce（CC BY-SA 4.0）。

export const NEGISHI: NobelLaureate = {
  id: "negishi",
  name: "根岸英一",
  reading: "ねぎし えいいち",
  nameEn: "Ei-ichi Negishi",
  year: 2010,
  field: "chemistry",
  share: 1 / 3,
  motivationEn: "for palladium-catalyzed cross couplings in organic synthesis",
  motivationJa:
    "有機合成におけるパラジウム触媒クロスカップリング（ヘック、鈴木章と3人で受賞）",
  living: false,
  hitokoto:
    "炭素と炭素をつなぐ反応に、亜鉛を使う方法を開発した人。海の生きものからとれる、がん細胞にはたらく物質を、たくさんつくることにも使われた。",
  photo: {
    src: "/media/nobel/negishi.jpg",
    width: 760,
    height: 733,
    alt: "めがねをかけ、黄色いネクタイをしめた根岸英一の写真",
    caption: "根岸英一（2010年12月、ストックホルム大学でのノーベル講演）",
    credit: {
      via: "Wikimedia Commons",
      author: "BloodIce",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Ei-ichi_Negishi.jpg",
    },
  },
  data: [
    ["生まれ", "1935年7月14日、中国の長春"],
    ["亡くなった日", "2021年6月6日、アメリカ・インディアナポリス"],
    ["受賞", "2010年 ノーベル化学賞（ヘック、鈴木章と3人で、3分の1ずつ）"],
    ["受賞のときの所属", "パデュー大学（アメリカ）"],
    [
      "大学",
      "東京大学を卒業し、1960年にアメリカへ。1963年 ペンシルベニア大学で博士号",
    ],
    [
      "研究の場所",
      "1966年 パデュー大学の研究員、1972年 シラキュース大学の助教授（1976年 准教授）、1979年からパデュー大学。2019年に退職",
    ],
    ["開発した反応", "1977年、亜鉛を使う方法を開発（根岸反応）"],
    ["論文", "400編以上"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "薬やプラスチックなど、私たちのまわりの多くのものは、炭素原子がつながった骨組みをもっている。新しい分子をつくるには、炭素と炭素をねらったとおりにつなぎたい。ところが、炭素はもともと安定した元素で、炭素原子どうしはなかなか反応しない。",
      fig: "coupling-meet",
    },
    {
      title: "どう考えたか",
      body: "かぎは、パラジウムという金属だった。2つの炭素原子をパラジウム原子の上で出会わせると、たがいに近づいて反応が始まる。パラジウムは反応を速めるが、できあがったものの一部にはならない。ヘックが1960年代の末にパラジウムの研究を始め、根岸は1970年代のなかばからこの反応にとりくんだ。ノーベル財団の図解によると、1977年に亜鉛を使う方法を開発している。2年後の1979年には、鈴木章がホウ素を使いはじめた。",
      fig: "coupling-three",
    },
    {
      title: "どう確かめられたか",
      body: "この反応は、世界中の研究室と工場で使われるようになった。ノーベル財団によると、パラジウムを使ったクロスカップリングは、製薬会社で行われる反応のおよそ4分の1で使われている。根岸の反応は、海綿からとれる物質「ディスコデルモリド」を、実験室でたくさんつくるのに使われた。",
      fig: "coupling-use",
    },
  ],
  stories: [
    {
      title: "海の底33メートルの海綿",
      body: "ディスコデルモリドは、カリブ海の深さ33メートルでとれた海綿から見つかった物質だ。はじめの実験で、がん細胞に害をあたえることがわかった。そこで、根岸の反応を使って、実験室でたくさんつくられた。",
    },
    {
      title: "ブラウン教授との出会い",
      body: "根岸は1962年、ペンシルベニア大学で学んでいたときに、パデュー大学のブラウン教授と出会った。1966年にはブラウンのもとで研究員になっている。1999年には、ブラウンの名前がついた特別教授の、最初の1人になった。",
    },
    {
      title: "パデュー大学で30年あまり",
      body: "シラキュース大学で助教授・准教授をつとめたあと、1979年にパデュー大学の教員になった。パデュー大学は、根岸がここで30年以上研究したと紹介している。",
    },
  ],
  impact: {
    lead: "この反応は、研究室だけでなく工場でも使われています。ノーベル財団は、使われている場面を具体的に挙げています。",
    items: [
      {
        label: "薬づくり",
        value: "製薬会社の反応の約4分の1",
        note: "パラジウムを使ったクロスカップリング（3人の反応をあわせたもの）は、製薬会社で行われる反応のおよそ4分の1で使われているとされる。",
        source: {
          label: "NobelPrize.org 2010年化学賞 Illustrated information",
          url: "https://nobelprize.org/prizes/chemistry/2010/illustrated-information",
        },
      },
      {
        label: "がんの研究",
        value: "ディスコデルモリドの合成",
        note: "海綿からとれる、がん細胞にはたらく物質を、根岸の反応を使って大量につくった。",
        source: {
          label: "NobelPrize.org 2010年化学賞 Illustrated information",
          url: "https://nobelprize.org/prizes/chemistry/2010/illustrated-information",
        },
      },
    ],
    moneyNote:
      "この研究の経済効果を金額で示した公的な資料は、今回さがした範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "リチャード・ヘック（同じ年に受賞）", href: "/learn/nobel/heck" },
    { label: "中学理科（化学変化と原子・分子）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・有機化合物と触媒）", href: "/learn/ko-rika" },
    { label: "鈴木章（いっしょに受賞）", href: "/learn/nobel/suzuki" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Ei-ichi Negishi – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2010/negishi/facts/",
    },
    {
      label: "NobelPrize.org「2010年化学賞 Illustrated information」",
      url: "https://nobelprize.org/prizes/chemistry/2010/illustrated-information",
    },
    {
      label: "Purdue University Department of Chemistry「Ei-ichi Negishi」",
      url: "https://www.chem.purdue.edu/negishi/bio.html",
    },
  ],
  checkedAt: "2026-12-04",
};
