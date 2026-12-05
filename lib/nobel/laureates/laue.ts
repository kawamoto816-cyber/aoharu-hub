import type { NobelLaureate } from "../types";

// マックス・フォン・ラウエ（1914年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1914年の summary）で確かめた（2026-12-05）。授賞式のスピーチのページは読めなかった。
// 亡くなった日は facts「4月23日」、biographical「4月24日」でちがうので「1960年4月」と書く。事故のくわしい話は書かない。
// 発見のときの所属は、facts「ミュンヘン」、biographical「1912年にチューリッヒの教授」でちがうので書かない。

export const LAUE: NobelLaureate = {
  id: "laue",
  group: "world",
  name: "マックス・フォン・ラウエ",
  reading: "まっくす・ふぉん・らうえ",
  nameEn: "Max von Laue",
  year: 1914,
  field: "physics",
  share: 1,
  motivationEn: "for his discovery of the diffraction of X-rays by crystals",
  motivationJa: "結晶によるX線の回折の発見に対して（単独受賞）",
  living: false,
  hitokoto:
    "X線を結晶に当てると、規則正しい模様（回折の模様）ができることを1912年に示した人。X線が波であることと、結晶の中で原子が規則正しくならんでいることが、同時にわかった。",
  photo: {
    src: "/media/nobel/laue.jpg",
    width: 400,
    height: 566,
    alt: "口ひげの男性が座り、紙を手にしている白黒の肖像",
    caption: "マックス・フォン・ラウエ（1914年）",
    credit: {
      via: "Wikimedia Commons",
      author: "Nobel Foundation（Les Prix Nobel 1914）",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Max_von_Laue.jpg",
    },
  },
  data: [
    ["生まれ", "1879年10月9日、ドイツのコブレンツの近く"],
    ["亡くなった日", "1960年4月、ベルリン"],
    ["受賞", "1914年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "フランクフルト大学"],
    [
      "学び",
      "シュトラスブルク、ゲッティンゲン、ミュンヘンの大学。1902年からベルリン大学でプランクに学び、1903年 博士",
    ],
    [
      "しごと",
      "1905年 プランクの助手、1909年 ミュンヘン大学、1914年 フランクフルト大学、1919年 ベルリン大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "X線は、物を通りぬける見えない光のようなものだが、その正体ははっきりしていなかった。また、結晶の中で原子がどうならんでいるのかも、直接は確かめられていなかった。",
      fig: "laue-unknown",
    },
    {
      title: "どう考えたか",
      body: "ラウエは、光の波が、規則正しくならんだ粒の中を通るときのことを考えていた。そして1912年、結晶の原子のならびを、すきまのある「格子」と考え、X線を当てれば回折の模様ができるはずだと思いついた。",
      fig: "laue-grating",
    },
    {
      title: "どう確かめられたか",
      body: "フリードリッヒとクニッピングが実験をし、何度かの失敗のあと、考えが正しいことを確かめた。ラウエが数式で説明し、1912年に発表した。X線が波（電磁波）であることがわかり、模様から結晶のつくりを調べる道もひらけた。",
      fig: "laue-pattern",
    },
  ],
  stories: [
    {
      title: "スキー旅行での議論",
      body: "biographical によると、ラウエはこの考えを、ゾンマーフェルトやヴィーンたちとのスキー旅行で話した。みんなは、うまくいかないのではと反対した。",
    },
    {
      title: "ブラッグ父子へ",
      body: "この発見は、ブラッグ父子が、X線で結晶のつくりを調べる研究へと道をひらいた。",
    },
    {
      title: "相対性理論の本",
      body: "1911年には特殊相対性理論の本を、1921年には一般相対性理論の本を書いた。超伝導の研究もした。",
    },
  ],
  impact: {
    lead: "X線の回折は、結晶の中の原子のならびを調べる方法の出発点になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "発見を発表",
        value: "1912年",
        note: "X線を結晶に当てると回折の模様ができることを示した。",
        source: {
          label: "NobelPrize.org「Max von Laue – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1914/laue/biographical/",
        },
      },
      {
        label: "相対性理論の論文",
        value: "8本（1907〜1911年）",
        note: "相対性理論について書いた論文の数。",
        source: {
          label: "NobelPrize.org「Max von Laue – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1914/laue/biographical/",
        },
      },
    ],
    moneyNote:
      "X線の回折の発見の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（物理・波の回折）", href: "/learn/ko-rika" },
    { label: "レントゲン（X線の発見）", href: "/learn/nobel/rontgen" },
    { label: "プランク（ラウエの先生）", href: "/learn/nobel/planck" },
    { label: "ブラッグ父子（X線で結晶を調べる）", href: "/learn/nobel/bragg" },
    { label: "バークラ（元素ごとの特性X線）", href: "/learn/nobel/barkla" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1914」",
      url: "https://www.nobelprize.org/prizes/physics/1914/summary/",
    },
    {
      label: "NobelPrize.org「Max von Laue – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1914/laue/facts/",
    },
    {
      label: "NobelPrize.org「Max von Laue – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1914/laue/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
