import type { NobelLaureate } from "../types";

// ハンネス・アルヴェーン（1970年 物理学賞、2分の1。ネールとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1970年の summary）で確かめた（2026-12-08）。
// オーロラ・プラズマ・電磁流体力学の説明は facts のことば。「アルヴェーン波」は読んだページにないので書かない。
// 家族のことは両親の仕事だけにする。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const ALFVEN: NobelLaureate = {
  id: "alfven",
  group: "world",
  name: "ハンネス・アルヴェーン",
  reading: "はんねす・あるゔぇーん",
  nameEn: "Hannes Alfvén",
  year: 1970,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for fundamental work and discoveries in magnetohydro-dynamics with fruitful applications in different parts of plasma physics",
  motivationJa:
    "電磁流体力学（磁気流体力学）の基礎となる研究と発見に対して。プラズマ物理学のいろいろな分野で役立っている",
  living: false,
  hitokoto:
    "オーロラのしくみを考えるところから、プラズマの動き・電流・磁場の関係を調べる「電磁流体力学」をひらいた、スウェーデンの物理学者。",
  data: [
    ["生まれ", "1908年5月30日、スウェーデンのノルショーピング"],
    ["亡くなった日", "1995年4月2日"],
    ["受賞", "1970年 ノーベル物理学賞（2分の1）"],
    ["受賞のときの所属", "スウェーデン王立工科大学（ストックホルム）"],
    ["学び", "1926年からウプサラ大学、1934年 博士"],
    [
      "しごと",
      "1937年 ストックホルムのノーベル物理学研究所、1940年から 王立工科大学の教授（電気の理論・電子工学・プラズマ物理学）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "オーロラは、太陽から飛んでくる電気をおびた粒の流れが、地球の磁場にぶつかってできる。この粒の流れは、「プラズマ」という特別な状態の物質の例である。",
      fig: "alfven-aurora",
    },
    {
      title: "どう考えたか",
      body: "プラズマは、高い温度でできる、電子とイオン（電気をおびた原子）でできた気体である。アルヴェーンは1930年代の終わりから、オーロラの理論を考えた。",
      fig: "alfven-plasma",
    },
    {
      title: "どう確かめられたか",
      body: "オーロラの理論から、「電磁流体力学」が生まれた。プラズマの動き、電流と電場、磁場のあいだの関係をあつかう理論である。",
      fig: "alfven-mhd",
    },
  ],
  stories: [
    {
      title: "両親はお医者さん",
      body: "父のヨハネスと母のアンナ＝クララは、どちらも医師だった。",
    },
    {
      title: "ウプサラで学ぶ",
      body: "1926年にウプサラ大学に入り、1934年に博士となって、同じ大学で物理学の講師になった。",
    },
    {
      title: "宇宙と太陽系の本",
      body: "1948年に『宇宙の電気力学』、1956年に『太陽系の起源』という本を書いた。",
    },
  ],
  impact: {
    lead: "オーロラのしくみから、プラズマを調べる理論をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "電磁流体力学",
        value: "1930年代の終わりから",
        note: "オーロラの理論から、プラズマの動きと電流・磁場の関係をあつかう理論が生まれた。",
        source: {
          label: "NobelPrize.org「Hannes Alfvén – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1970/alfven/facts/",
        },
      },
      {
        label: "プラズマ物理学",
        value: "いろいろな分野で",
        note: "受賞の理由に、プラズマ物理学のいろいろな分野で役立っていると書かれている。",
        source: {
          label: "NobelPrize.org「The Nobel Prize in Physics 1970」",
          url: "https://www.nobelprize.org/prizes/physics/1970/summary/",
        },
      },
    ],
    moneyNote:
      "プラズマの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（電流と磁界）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・電磁気）", href: "/learn/ko-rika" },
    { label: "ネール（同じ年に受賞）", href: "/learn/nobel/neel" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1970」",
      url: "https://www.nobelprize.org/prizes/physics/1970/summary/",
    },
    {
      label: "NobelPrize.org「Hannes Alfvén – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1970/alfven/facts/",
    },
    {
      label: "NobelPrize.org「Hannes Alfvén – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1970/alfven/biographical/",
    },
  ],
  checkedAt: "2026-12-08",
};
