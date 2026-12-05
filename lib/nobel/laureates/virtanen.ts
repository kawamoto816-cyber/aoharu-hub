import type { NobelLaureate } from "../types";

// アルトゥーリ・ヴィルタネン（1945年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1945年の summary）で確かめた（2026-12-05）。
// 亡くなった場所は facts だけなので書かない。根粒の窒素固定の話は biographical だけにある。
// 写真はアールネ・ピエティネン撮影の1934年の写真（パブリックドメイン）。

export const VIRTANEN: NobelLaureate = {
  id: "virtanen",
  group: "world",
  name: "アルトゥーリ・ヴィルタネン",
  reading: "あるとぅーり・ゔぃるたねん",
  nameEn: "Artturi Ilmari Virtanen",
  year: 1945,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his research and inventions in agricultural and nutrition chemistry, especially for his fodder preservation method",
  motivationJa:
    "農業と栄養の化学についての研究と発明、とくに家畜のえさ（飼料）を保存する方法に対して（単独受賞）",
  living: false,
  hitokoto:
    "冬の長いフィンランドで、牧草の栄養を失わずに保存する方法を考えた人。冬でも、夏と同じように栄養のある牛乳がとれるようにした。",
  photo: {
    src: "/media/nobel/virtanen.jpg",
    width: 400,
    height: 530,
    alt: "白衣を着て、フラスコがならぶ実験台の前に立つ男性の写真",
    caption: "研究室のヴィルタネン（1934年）",
    credit: {
      via: "Wikimedia Commons",
      author: "Aarne Pietinen",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source:
        "https://commons.wikimedia.org/wiki/File:Artturi-Ilmari-Virtanen-1934.jpg",
    },
  },
  data: [
    ["生まれ", "1895年1月15日、いまのフィンランドのヘルシンキ"],
    ["亡くなった日", "1973年11月11日"],
    ["受賞", "1945年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "ヘルシンキ大学（フィンランド）"],
    [
      "学び",
      "ヘルシンキ大学（化学・生物学・物理学、1919年 博士）、のちにチューリッヒとストックホルムで学ぶ",
    ],
    [
      "しごと",
      "1921年 乳業協同組合ヴァリオの研究所の所長、1931年 ヘルシンキの生化学研究所の所長、1939年 ヘルシンキ大学の生化学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "冬が寒い国で、一年じゅう栄養のある食べ物を手に入れるには、食べ物の栄養を保存しなければならない。牛のえさになる牧草の栄養を、冬までどう守ればよいのだろうか。",
      fig: "virtanen-question",
    },
    {
      title: "どう考えたか",
      body: "1932年、ヴィルタネンは塩酸と硫酸を使って、牧草の中で起こるある種の変化をおさえる方法を考えた。これで、草のタンパク質やビタミンを保存できるようになった。この方法は「AIV法」とよばれる。",
      fig: "virtanen-acid",
    },
    {
      title: "どう確かめられたか",
      body: "保存した牧草を食べた牛は、外国からえさを輸入しなくても、一年じゅう栄養のある牛乳を出せるようになった。冬でも、夏の牧草地と同じくらいビタミンのある牛乳をつくることが目標だった。",
      fig: "virtanen-milk",
    },
  ],
  stories: [
    {
      title: "乳業の研究所で",
      body: "大学を出たあと、フィンランドの乳業協同組合ヴァリオの研究所で化学者として働き、1921年に研究所の所長になった。乳製品の質をよくする研究も行った。",
    },
    {
      title: "マメの根の赤い色",
      body: "1925年ごろから、マメのなかまの植物の根にできる「根粒」が、空気中の窒素をとりこむしくみを調べた。根粒の赤い色素（レグヘモグロビン）が大切なはたらきをしていることを示した。",
    },
    {
      title: "ヨーロッパで学ぶ",
      body: "博士になったあと、チューリッヒで物理化学を、ストックホルムで細菌学と酵素の研究を学んだ。",
    },
  ],
  impact: {
    lead: "牧草の保存法は、寒い国でも一年じゅう栄養のある牛乳をつくることにつながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "保存法を考えた年",
        value: "1932年",
        note: "塩酸と硫酸を使い、牧草のタンパク質とビタミンを保存した。",
        source: {
          label: "NobelPrize.org「Artturi Ilmari Virtanen – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1945/virtanen/facts/",
        },
      },
      {
        label: "えさの輸入",
        value: "いらなくなった",
        note: "外国からえさを輸入しなくても、牛が一年じゅう栄養のある牛乳を出せるようになった。",
        source: {
          label: "NobelPrize.org「Artturi Ilmari Virtanen – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1945/virtanen/facts/",
        },
      },
    ],
    moneyNote:
      "牧草の保存法の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（微生物のはたらき）", href: "/learn/chu-rika" },
    { label: "ハーデン（発酵と補酵素）", href: "/learn/nobel/harden" },
    { label: "カラー（ビタミン）", href: "/learn/nobel/karrer" },
    { label: "高校理科（生物・窒素の循環）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1945」",
      url: "https://www.nobelprize.org/prizes/chemistry/1945/summary/",
    },
    {
      label: "NobelPrize.org「Artturi Ilmari Virtanen – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1945/virtanen/facts/",
    },
    {
      label: "NobelPrize.org「Artturi Ilmari Virtanen – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1945/virtanen/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
