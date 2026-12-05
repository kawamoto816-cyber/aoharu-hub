import type { NobelLaureate } from "../types";

// ピーター・デバイ（1936年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1936年の summary）で確かめた（2026-12-05）。
// 「デバイ・ヒュッケルの理論」は読んだページにないので書かない。ヨーロッパをはなれた理由は書かれていないので書かない。
// 亡くなった場所は facts だけなので書かない。

export const DEBYE: NobelLaureate = {
  id: "debye",
  group: "world",
  name: "ピーター・デバイ",
  reading: "ぴーたー・でばい",
  nameEn: "Petrus (Peter) Josephus Wilhelmus Debye",
  year: 1936,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his contributions to our knowledge of molecular structure through his investigations on dipole moments and on the diffraction of X-rays and electrons in gases",
  motivationJa:
    "双極子モーメントと、気体でのX線・電子線の回折の研究を通して、分子のつくりの理解に役立ったことに対して（単独受賞）",
  living: false,
  hitokoto:
    "分子の中で電気がどうかたよっているかを調べる方法や、X線と電子線で気体の分子の形を調べる方法をつくった人。分子の形を知る大切な道具になった。",
  photo: {
    src: "/media/nobel/debye.jpg",
    width: 280,
    height: 396,
    alt: "めがねの男性の白黒の肖像写真",
    caption: "ピーター・デバイ（1936年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Debye.jpg",
    },
  },
  data: [
    ["生まれ", "1884年3月24日、オランダのマーストリヒト"],
    ["亡くなった日", "1966年11月2日"],
    ["受賞", "1936年 ノーベル化学賞（単独受賞）"],
    [
      "受賞のときの所属",
      "ベルリン大学、カイザー・ヴィルヘルム物理学研究所（ベルリン）",
    ],
    [
      "学び",
      "アーヘン工科大学（1905年 電気工学の学位）、ミュンヘン大学（1908年 物理学の博士）",
    ],
    [
      "しごと",
      "1912年 ユトレヒト大学の教授、1914年 ゲッティンゲン大学、1940年 アメリカのコーネル大学の化学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "分子がどんな形をしているか、原子がどうならんでいるかを知ることは、化学のいちばん大切な仕事のひとつだ。でも、目に見えない分子の形を、どうやって調べればよいのだろうか。",
      fig: "debye-question",
    },
    {
      title: "どう考えたか",
      body: "デバイは1912年、分子の中で電気（プラスとマイナス）がどのようにかたよっているかを調べる方法をつくった。このかたよりの大きさを「双極子モーメント」という。これが、分子の形を知る大切な手がかりになった。",
      fig: "debye-dipole",
    },
    {
      title: "どう確かめられたか",
      body: "そのころ、X線は結晶のつくりを調べる道具になりつつあった。デバイは、X線や電子線を気体の分子にあて、その広がり方（回折）から、気体の分子の形を調べる方法も開発した。",
      fig: "debye-diffraction",
    },
  ],
  stories: [
    {
      title: "電気工学から物理学へ",
      body: "はじめはアーヘン工科大学で電気工学を学び、1905年に学位をとった。そのあとミュンヘン大学で物理学を学び、1908年に博士になった。",
    },
    {
      title: "いろいろな国の大学で",
      body: "スイスのチューリッヒ、オランダのユトレヒト、ドイツのゲッティンゲン、ライプツィヒ、ベルリン、そしてアメリカのコーネル大学と、いろいろな国の大学で研究し、教えた。",
    },
    {
      title: "雑誌の編集も",
      body: "1915年から1940年まで、物理学の雑誌『フィジカーリッシェ・ツァイトシュリフト』の編集者をつとめた。",
    },
  ],
  impact: {
    lead: "デバイの方法は、分子の形を明らかにする化学の研究で大切な道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "分子の電気のかたよりを調べる方法",
        value: "1912年",
        note: "分子の形を調べるうえで重要になった。",
        source: {
          label: "NobelPrize.org「Peter Debye – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1936/debye/facts/",
        },
      },
      {
        label: "アメリカでの研究",
        value: "1940年から",
        note: "コーネル大学で化学の教授をつとめた。",
        source: {
          label: "NobelPrize.org「Peter Debye – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1936/debye/biographical/",
        },
      },
    ],
    moneyNote:
      "分子のつくりの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（化学・分子の形）", href: "/learn/ko-rika" },
    { label: "ラウエ（X線と結晶）", href: "/learn/nobel/laue" },
    { label: "ブラッグ（X線で結晶を調べる）", href: "/learn/nobel/bragg" },
    { label: "ド・ブロイ（電子の波）", href: "/learn/nobel/broglie" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1936」",
      url: "https://www.nobelprize.org/prizes/chemistry/1936/summary/",
    },
    {
      label: "NobelPrize.org「Peter Debye – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1936/debye/facts/",
    },
    {
      label: "NobelPrize.org「Peter Debye – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1936/debye/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
