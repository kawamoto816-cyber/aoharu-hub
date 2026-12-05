import type { NobelLaureate } from "../types";

// ヴィクトル・グリニャール（1912年 化学賞、サバティエと共同・各1/2）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1912年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。
// 第一次世界大戦中の仕事は、子どもも読むページなので書かない。授賞式に出たかは書かない。
// 1900年5月11日にアカデミーで発表したのはモアッサン（biographical）。モアッサンのページとリンクする。

export const GRIGNARD: NobelLaureate = {
  id: "grignard",
  group: "world",
  name: "ヴィクトル・グリニャール",
  reading: "ゔぃくとる・ぐりにゃーる",
  nameEn: "Victor Grignard",
  year: 1912,
  field: "chemistry",
  share: 0.5,
  motivationEn:
    "for the discovery of the so-called Grignard reagent, which in recent years has greatly advanced the progress of organic chemistry",
  motivationJa:
    "近年の有機化学を大きく進めた「グリニャール試薬」の発見に対して（サバティエと共同受賞）",
  living: false,
  hitokoto:
    "マグネシウムを使って、炭素と炭素をつなぐ方法（グリニャール試薬）を見つけた人。かんたんな有機化合物から、もっと複雑な有機化合物をつくれるようになった。",
  photo: {
    src: "/media/nobel/grignard.jpg",
    width: 400,
    height: 524,
    alt: "口ひげの男性の白黒の肖像写真",
    caption: "ヴィクトル・グリニャール（1912年）",
    credit: {
      via: "Wikimedia Commons",
      author: "Generalstabens Litografiska Anstalt（ストックホルム）",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Viktor-grignard_(cropped).jpg",
    },
  },
  data: [
    ["生まれ", "1871年5月6日、フランスのシェルブール"],
    ["亡くなった日", "1935年12月13日、フランスのリヨン"],
    ["受賞", "1912年 ノーベル化学賞（ポール・サバティエと共同。賞を半分ずつ）"],
    ["受賞のときの所属", "ナンシー大学"],
    [
      "学び",
      "リヨン大学の理学部。はじめは数学を学び、1894年 数学の学士。1901年 博士",
    ],
    [
      "しごと",
      "1905年 ブザンソン大学、1910年 ナンシー大学の有機化学の教授、1919年 リヨン大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "有機化合物は、炭素がつながってできている。かんたんな有機化合物から、複雑なものをつくるには、炭素と炭素をつなぐ、よい方法が必要だった。",
      fig: "grignard-carbon",
    },
    {
      title: "どう考えたか",
      body: "1899年、バルビエにすすめられて、グリニャールはマグネシウムをふくむ有機化合物の研究を始めた。エーテルの中で、金属のマグネシウムに、塩素・臭素・ヨウ素をふくむ有機化合物を反応させると、エーテルにとけるマグネシウムの有機化合物ができた。",
      fig: "grignard-reagent",
    },
    {
      title: "どう確かめられたか",
      body: "このマグネシウムの化合物（グリニャール試薬）を使うと、炭素と炭素をつなぐことができた。1900年5月11日、モアッサンが、この発見をパリの科学アカデミーに発表した。授賞式のスピーチは、手順がかんたんで、材料が安く、たくさんとれて、使い道がとても広いとのべている。",
      fig: "grignard-join",
    },
  ],
  stories: [
    {
      title: "数学から化学へ",
      body: "はじめは数学を学び、一度は数学の試験に落ちた。1894年に数学の学士になったあと、リヨン大学で化学の仕事についた。",
    },
    {
      title: "バルビエとの長いつながり",
      body: "バルビエといっしょに1898年に最初の論文を書き、1899年にはバルビエのすすめで、この研究を始めた。1919年には、リヨン大学でバルビエのあとをついで教授になった。",
    },
    {
      title: "6,000をこえる引用",
      body: "グリニャールの論文は約170本。biographical によると、1935年に亡くなるころには、彼の方法についての文献の引用が6,000をこえていた。",
    },
  ],
  impact: {
    lead: "グリニャール試薬は、有機化合物をつくる化学（有機合成）を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "論文",
        value: "約170本",
        note: "グリニャールが書いた論文の数。",
        source: {
          label: "NobelPrize.org「Victor Grignard – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1912/grignard/biographical/",
        },
      },
      {
        label: "文献での引用",
        value: "6,000以上",
        note: "1935年に亡くなるころまでの、文献での引用の数。",
        source: {
          label: "NobelPrize.org「Victor Grignard – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1912/grignard/biographical/",
        },
      },
    ],
    moneyNote:
      "グリニャール試薬の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
    {
      label: "モアッサン（発見を発表した化学者）",
      href: "/learn/nobel/moissan",
    },
    { label: "鈴木章（炭素どうしをつなぐ反応）", href: "/learn/nobel/suzuki" },
    {
      label: "根岸英一（炭素どうしをつなぐ反応）",
      href: "/learn/nobel/negishi",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1912」",
      url: "https://www.nobelprize.org/prizes/chemistry/1912/summary/",
    },
    {
      label: "NobelPrize.org「Victor Grignard – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1912/grignard/facts/",
    },
    {
      label: "NobelPrize.org「Victor Grignard – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1912/grignard/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1912年 化学賞）",
      url: "https://www.nobelprize.org/prizes/chemistry/1912/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};
