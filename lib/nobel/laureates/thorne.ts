import type { NobelLaureate } from "../types";

// キップ・ソーン（2017年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2017年 物理学賞の press release、キップ・ソーンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const THORNE: NobelLaureate = {
  id: "thorne",
  group: "world",
  name: "キップ・ソーン",
  reading: "きっぷ・そーん",
  nameEn: "Kip S. Thorne",
  year: 2017,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for decisive contributions to the LIGO detector and the observation of gravitational waves",
  motivationJa:
    "重力波の検出器 LIGO と重力波の観測への決定的な貢献に対して（バリー・バリッシュと4分の1ずつ。残りの2分の1はワイス）",
  living: true,
  hitokoto:
    "重力波の理論で LIGO の計画をささえた物理学者。8歳のとき、歩道に太陽系の縮尺模型をかいた。",
  data: [
    ["生まれ", "1940年6月1日、アメリカのユタ州ローガン"],
    ["受賞", "2017年 ノーベル物理学賞（バリッシュと4分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア工科大学（アメリカ）"],
    ["学び", "カリフォルニア工科大学、1965年 プリンストン大学で博士"],
    ["しごと", "1966年からカリフォルニア工科大学"],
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
      title: "歩道の太陽系",
      body: "8歳のとき、家の前の歩道に太陽系の縮尺模型をかいた。太陽は約1.4メートル、地球は1センチほど、冥王星は約5キロメートルはなれた所になった。",
    },
    {
      title: "1さつの本",
      body: "ガモフの科学の本『1, 2, 3…無限大』を3回読み、物理学者になろうと決めた。",
    },
    {
      title: "サックスとクラリネット",
      body: "高校のダンスバンドでサックスとクラリネットを演奏した。",
    },
  ],
  impact: {
    lead: "重力波の観測は、宇宙を見る新しい方法をひらきました。資料に書かれていることだけをのせます。",
    items: [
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
    { label: "ライナー・ワイス（同じ年に受賞）", href: "/learn/nobel/rweiss" },
    { label: "バリー・バリッシュ（同じ年に受賞）", href: "/learn/nobel/barish" },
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
      label: "NobelPrize.org「Kip S. Thorne – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2017/thorne/facts/",
    },
    {
      label: "NobelPrize.org「Kip S. Thorne – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2017/thorne/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
