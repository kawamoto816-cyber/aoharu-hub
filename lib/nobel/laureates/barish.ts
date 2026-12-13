import type { NobelLaureate } from "../types";

// バリー・バリッシュ（2017年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2017年 物理学賞の press release、バリー・バリッシュの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const BARISH: NobelLaureate = {
  id: "barish",
  group: "world",
  name: "バリー・バリッシュ",
  reading: "ばりー・ばりっしゅ",
  nameEn: "Barry C. Barish",
  year: 2017,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for decisive contributions to the LIGO detector and the observation of gravitational waves",
  motivationJa:
    "重力波の検出器 LIGO と重力波の観測への決定的な貢献に対して（キップ・ソーンと4分の1ずつ。残りの2分の1はワイス）",
  living: true,
  hitokoto:
    "重力波の検出器 LIGO の計画をまとめ、完成にみちびいた物理学者。子どものころは小説家になりたかった。",
  data: [
    ["生まれ", "1936年1月27日、アメリカのネブラスカ州オマハ"],
    ["受賞", "2017年 ノーベル物理学賞（ソーンと4分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア工科大学（アメリカ）"],
    ["学び", "1962年 カリフォルニア大学バークレー校で博士"],
    ["しごと", "1963年からカリフォルニア工科大学"],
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
      title: "小説家になりたい",
      body: "本を読むのが大すきで、何になりたいかと聞かれると「小説家」と答えていた。",
    },
    {
      title: "スポーツ",
      body: "学校のあとはフットボールやバスケットボール、テニスをして、高校ではテニス部で3年間プレーした。",
    },
    {
      title: "物理との出会い",
      body: "大学で受けた最初の物理の授業で、物理が大すきになった。",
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
      label: "NobelPrize.org「Barry C. Barish – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2017/barish/facts/",
    },
    {
      label: "NobelPrize.org「Barry C. Barish – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2017/barish/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
