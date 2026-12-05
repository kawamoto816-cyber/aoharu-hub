import type { NobelLaureate } from "../types";

// グスタフ・ヘルツ（1925年 物理学賞、ジェイムス・フランクと2人で受賞）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1925年の summary）で確かめた（2026-12-05）。
// 電波の実験で知られるハインリッヒ・ヘルツとの親せき関係は、読んだページにないので書かない。
// 図は、同じ実験をしたフランクのページの図を使う。

export const GHERTZ: NobelLaureate = {
  id: "ghertz",
  group: "world",
  name: "グスタフ・ヘルツ",
  reading: "ぐすたふ・へるつ",
  nameEn: "Gustav Ludwig Hertz",
  year: 1925,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for their discovery of the laws governing the impact of an electron upon an atom",
  motivationJa:
    "電子が原子にぶつかるときのきまりを発見したことに対して（ジェイムス・フランクと2人で受賞）",
  living: false,
  hitokoto:
    "フランクといっしょに、電子を気体の原子にぶつける実験をして、ボーアの原子のモデルを実験でささえた人。のちには、ネオンの同位体を分ける方法も考えた。",
  photo: {
    src: "/media/nobel/ghertz.jpg",
    width: 280,
    height: 396,
    alt: "男性の白黒の肖像写真",
    caption: "グスタフ・ヘルツ（1925年ごろ）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "A. B. Lagrelius & Westphal",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Gustav_Hertz.jpg",
    },
  },
  data: [
    ["生まれ", "1887年7月22日、ドイツのハンブルク"],
    ["亡くなった日", "1975年10月30日、東ドイツのベルリン"],
    [
      "受賞",
      "1925年 ノーベル物理学賞（フランクと2人で受賞。実際にさずけられたのは1926年）",
    ],
    ["受賞のときの所属", "ハレ大学"],
    ["学び", "ゲッティンゲン、ミュンヘン、ベルリンの大学（1911年 卒業）"],
    [
      "しごと",
      "1920〜1925年 オランダのフィリップス社の研究所、1925年 ハレ大学、1928年 ベルリン工科大学",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ボーアは、原子の中の電子は、決まったエネルギーしかもてないという考えを出した。この考えは、実験でたしかめられるだろうか。",
      fig: "franck-bohr",
    },
    {
      title: "どう考えたか",
      body: "1913年から、ヘルツはフランクといっしょに、電子を原子にぶつける研究を始めた。1914年、うすい気体を入れた管に電圧をかけ、電子を走らせて、流れる電流を調べた。",
      fig: "franck-tube",
    },
    {
      title: "どう確かめられたか",
      body: "電流は、ある電圧で急にへった。電子が原子に、決まった量のエネルギーだけをわたしたからだ。結果は、ボーアの原子の考えと、ぴったり合っていた。",
      fig: "franck-drop",
    },
  ],
  stories: [
    {
      title: "戦争での大けが",
      body: "第一次世界大戦にかり出され、1915年に大けがをした。1917年にベルリン大学にもどり、研究を続けた。",
    },
    {
      title: "電球の会社で研究",
      body: "1920年から1925年まで、オランダにあるフィリップス社の電球工場の研究所ではたらいた。",
    },
    {
      title: "同位体を分ける",
      body: "1928年にベルリンにもどると、ネオンの同位体を、拡散を何段もくりかえして分ける方法を考えた。2人の息子も物理学者になった。",
    },
  ],
  impact: {
    lead: "電子と原子の衝突の実験は、原子のエネルギーがとびとびであることを示す、大切な証拠になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "実験",
        value: "1914年",
        note: "フランクとともに、気体の入った管で電子と原子の衝突を調べた。",
        source: {
          label: "NobelPrize.org「Gustav Hertz – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1925/hertz/facts/",
        },
      },
      {
        label: "ネオンの同位体を分ける",
        value: "1928年以後",
        note: "拡散を何段もくりかえす方法を考えた。",
        source: {
          label: "NobelPrize.org「Gustav Hertz – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1925/hertz/biographical/",
        },
      },
    ],
    moneyNote:
      "この実験の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（物理・原子）", href: "/learn/ko-rika" },
    { label: "フランク（いっしょに実験した）", href: "/learn/nobel/franck" },
    { label: "ボーア（原子のモデル）", href: "/learn/nobel/bohr" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1925」",
      url: "https://www.nobelprize.org/prizes/physics/1925/summary/",
    },
    {
      label: "NobelPrize.org「Gustav Hertz – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1925/hertz/facts/",
    },
    {
      label: "NobelPrize.org「Gustav Hertz – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1925/hertz/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
