import type { NobelLaureate } from "../types";

// カール・ボッシュ（1931年 化学賞、ベルギウスと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1931年の summary）で確かめた（2026-12-05）。
// 温度・圧力の数値、「水素ぜい化」という言葉、石炭からガソリンをつくる話は読んだページにないので書かない。
// 会社の役職は、ページの書き方（1919年 BASF の社長など）にそろえる。

export const BOSCH: NobelLaureate = {
  id: "bosch",
  group: "world",
  name: "カール・ボッシュ",
  reading: "かーる・ぼっしゅ",
  nameEn: "Carl Bosch",
  year: 1931,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "in recognition of their contributions to the invention and development of chemical high pressure methods",
  motivationJa:
    "高い圧力を使う化学の方法を発明し、発展させた功績に対して（ベルギウスと半分ずつ）",
  living: false,
  hitokoto:
    "空気中の窒素からアンモニアをつくる方法を、大きな工場で使えるようにした人。肥料を大量につくれるようになり、世界の農業をささえた。",
  photo: {
    src: "/media/nobel/bosch.jpg",
    width: 280,
    height: 396,
    alt: "男性の白黒の肖像写真",
    caption: "カール・ボッシュ（1929年ごろ）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Carl_Bosch.jpg",
    },
  },
  data: [
    ["生まれ", "1874年8月27日、ドイツのケルン"],
    ["亡くなった日", "1940年4月26日"],
    ["受賞", "1931年 ノーベル化学賞（ベルギウスと半分ずつ）"],
    ["受賞のときの所属", "ハイデルベルク大学、IGファルベン社"],
    [
      "学び",
      "ベルリンの工科大学で冶金と機械工学、ライプツィヒ大学で化学（1898年 卒業）",
    ],
    [
      "しごと",
      "1899年 BASF社の化学者、1919年 BASF社の社長、1935年 IGファルベン社の会長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ハーバーは、空気中の窒素と水素からアンモニアをつくる方法を見つけた。アンモニアは肥料のもとになる。けれど、実験室の方法を、大きな工場で使えるようにするのはとてもむずかしかった。",
      fig: "bosch-question",
    },
    {
      title: "どう考えたか",
      body: "窒素と水素を反応させるには、高い圧力と高い温度が必要だ。ボッシュは、圧力や熱へのつよさがちがう何種類もの鋼を使い分けて、それにたえる装置をつくった。高価な触媒のかわりに、ほかの物質をくわえた純粋な鉄を使う方法も見つけた。",
      fig: "bosch-pressure",
    },
    {
      title: "どう確かめられたか",
      body: "1913年、オッパウに窒素の工場が開き、1917年にはさらに大きなロイナの工場も開いた。窒素肥料を工場でつくる方法が確立し、ほとんどすべての国に農業用の肥料が届けられるようになった。",
      fig: "bosch-factory",
    },
  ],
  stories: [
    {
      title: "機械も化学もわかる",
      body: "はじめはベルリンで冶金と機械工学を学び、そのあとライプツィヒで化学を学んだ。",
    },
    {
      title: "インディゴからアンモニアへ",
      body: "1899年にBASF社に入り、はじめは青い染料インディゴを合成でつくる仕事にくわわった。その後、空気中の窒素を使う研究に取り組んだ。",
    },
    {
      title: "ほかの工業にも広がる",
      body: "高い圧力を使う方法は、ほかの化学工業にも使われた。ロイナの工場では、メタノールの合成や油の水素化も行われるようになった。",
    },
  ],
  impact: {
    lead: "高い圧力の化学は、肥料をはじめ多くの物を工場でつくる土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "オッパウの窒素工場",
        value: "1913年",
        note: "アンモニアを大きな工場でつくり始めた。",
        source: {
          label: "NobelPrize.org「Carl Bosch – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1931/bosch/biographical/",
        },
      },
      {
        label: "ロイナの工場",
        value: "1917年",
        note: "さらに大きな工場。メタノールの合成なども行った。",
        source: {
          label: "NobelPrize.org「Carl Bosch – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1931/bosch/biographical/",
        },
      },
    ],
    moneyNote:
      "アンモニア工業の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ゲルハルト・エルトル（アンモニアができるしくみを解明）", href: "/learn/nobel/ertl" },
    { label: "中学理科（化学変化）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・化学平衡）", href: "/learn/ko-rika" },
    { label: "ベルギウス（石炭から油）", href: "/learn/nobel/bergius" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1931」",
      url: "https://www.nobelprize.org/prizes/chemistry/1931/summary/",
    },
    {
      label: "NobelPrize.org「Carl Bosch – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1931/bosch/facts/",
    },
    {
      label: "NobelPrize.org「Carl Bosch – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1931/bosch/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
