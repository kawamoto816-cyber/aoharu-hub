import type { NobelLaureate } from "../types";

// ライナー・ワイス（2017年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2017年 物理学賞の press release、ライナー・ワイスの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const RWEISS: NobelLaureate = {
  id: "rweiss",
  group: "world",
  name: "ライナー・ワイス",
  reading: "らいなー・わいす",
  nameEn: "Rainer Weiss",
  year: 2017,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for decisive contributions to the LIGO detector and the observation of gravitational waves",
  motivationJa:
    "重力波の検出器 LIGO と重力波の観測への決定的な貢献に対して（受賞の2分の1。残りはバリッシュとソーン）",
  living: false,
  hitokoto:
    "レーザーで重力波をとらえる検出器を考えた物理学者。10代のころはラジオを修理しておこづかいをかせいだ。",
  data: [
    ["生まれ", "1932年9月29日、ドイツのベルリン"],
    ["亡くなった日", "2025年8月25日、アメリカのマサチューセッツ州ケンブリッジ"],
    ["受賞", "2017年 ノーベル物理学賞（受賞の2分の1）"],
    ["受賞のときの所属", "LIGO/VIRGO 共同研究、マサチューセッツ工科大学（アメリカ）"],
    ["学び", "1962年 マサチューセッツ工科大学で博士"],
    ["しごと", "タフツ大学、プリンストン大学、マサチューセッツ工科大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "重いものが動くと、時空（時間と空間）にさざなみのような「重力波」が広がる。でも、そのゆれはとても小さく、とらえるのはむずかしかった。",
      fig: "gw-ripple",
    },
    {
      title: "どう考えたか",
      body: "ワイスは1970年代なかばに、レーザーを使った重力波の検出器（干渉計）を設計した。ソーンは理論で、バリッシュは計画をまとめて、アメリカの検出器 LIGO の完成をみちびいた。LIGO は、原子核よりも何千倍も小さいのびちぢみをはかれる。",
      fig: "gw-ligo",
    },
    {
      title: "どう確かめられたか",
      body: "2015年9月14日、LIGO は、2つのブラックホールがぶつかってできた重力波を初めてとらえた。その波は13億年かけて地球にとどいた。ノーベル財団の発表は、これが天文学に大きな変化をもたらすと書いている。",
      fig: "gw-bh",
    },
  ],
  stories: [
    {
      title: "ラジオの修理",
      body: "中古の部品で無線機や音響装置をつくり、ラジオを修理しておこづかいをかせいだ。",
    },
    {
      title: "学校の無線局",
      body: "学校のアマチュア無線局の送信機や、体育館の音響装置をつくった。",
    },
    {
      title: "スピーカーを直す",
      body: "火事にあった映画館のスピーカーをもらい、友だちと地下鉄で持ち帰って直した。",
    },
  ],
  impact: {
    lead: "重力波の観測は、宇宙を見る新しい方法をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "干渉計の設計",
        value: "1970年代なかば",
        note: "レーザーを使った重力波の検出器を設計した。",
        source: {
          label: "NobelPrize.org「Press release（2017年10月3日）」",
          url: "https://www.nobelprize.org/prizes/physics/2017/press-release/",
        },
      },
      {
        label: "重力波の初観測",
        value: "2015年9月14日",
        note: "2つのブラックホールの衝突からの重力波を初めてとらえた。",
        source: {
          label: "NobelPrize.org「Press release（2017年10月3日）」",
          url: "https://www.nobelprize.org/prizes/physics/2017/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "バリー・バリッシュ（同じ年に受賞）", href: "/learn/nobel/barish" },
    { label: "キップ・ソーン（同じ年に受賞）", href: "/learn/nobel/thorne" },
    { label: "アルベルト・アインシュタイン（重力の理論）", href: "/learn/nobel/einstein" },
    { label: "ラッセル・ハルス（連星パルサー）", href: "/learn/nobel/hulse" },
    { label: "中学理科（地球と宇宙）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2017年10月3日）」",
      url: "https://www.nobelprize.org/prizes/physics/2017/press-release/",
    },
    {
      label: "NobelPrize.org「Rainer Weiss – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2017/weiss/facts/",
    },
    {
      label: "NobelPrize.org「Rainer Weiss – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2017/weiss/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
