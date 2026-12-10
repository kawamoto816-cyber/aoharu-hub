import type { NobelLaureate } from "../types";

// ゴッドフリー・ハウンスフィールド（1979年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1979年 生理学・医学賞のハウンスフィールドの facts、biographical）で確かめた（2026-12-11）。研究の説明は facts のことばだけ。
// 戦争、家族のことは書かない。子どものころのあぶない実験（まねされると困るもの）は書かない。

export const HOUNSFIELD: NobelLaureate = {
  id: "hounsfield",
  group: "world",
  name: "ゴッドフリー・ハウンスフィールド",
  reading: "ごっどふりー・はうんすふぃーるど",
  nameEn: "Godfrey N. Hounsfield",
  year: 1979,
  field: "medicine",
  share: 1 / 2,
  motivationEn: "for the development of computer assisted tomography",
  motivationJa:
    "コンピューターを使った断層撮影（CT）を開発したことに対して（アラン・コーマックと2分の1ずつ）",
  living: false,
  hitokoto:
    "いろいろな向きからX線を当てて記録し、コンピューターで体の断面の画像をつくる装置（CT スキャナー）をつくった技術者。",
  data: [
    ["生まれ", "1919年8月28日、イギリスのニューアーク"],
    ["亡くなった日", "2004年8月12日、イギリスのキングストン・アポン・テムズ"],
    ["受賞", "1979年 ノーベル生理学・医学賞（コーマックと2分の1ずつ）"],
    ["受賞のときの所属", "EMI中央研究所（イギリスのロンドン）"],
    [
      "学び",
      "ニューアークのマグナス・グラマー・スクール、ロンドンのファラデー・ハウス電気工学カレッジ",
    ],
    [
      "しごと",
      "1951年からEMI。1958年ごろ、イギリスで初めてのトランジスタだけのコンピューターをつくるチームをひきいた。1967年にCT スキャナーのアイデアを得た",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "X線で体をうつすと、骨などのかげは見える。でも、体を輪切りにしたような断面は、1方向からのX線写真ではわからない。",
      fig: "ct-xray",
    },
    {
      title: "どう考えたか",
      body: "1960年代、ハウンスフィールドは、いろいろな向きから体にX線を当て、体を通ったX線を記録する装置をつくった。",
      fig: "ct-angles",
    },
    {
      title: "どう確かめられたか",
      body: "いろいろな向きから体を通ったX線の強さを記録し、コンピューターで計算すると、体の断面の画像ができる。これが「CT（コンピューター断層撮影）」で、立体の画像をつくる土台にもなった。",
      fig: "ct-image",
    },
  ],
  stories: [
    {
      title: "農場の機械が大好き",
      body: "農場で育ち、農場の機械や電気の道具に心をひかれた。11歳から18歳のころ、電気で音を記録する機械を自分でつくった。",
    },
    {
      title: "ひとりでおぼえたピアノ",
      body: "音楽が好きで、ピアノは自分でおぼえてひいた。のちには、いなかを歩くのも楽しんだ。",
    },
    {
      title: "コンピューターづくりから CT へ",
      body: "会社では、イギリスで初めてのトランジスタだけでできたコンピューターづくりをひきいた。そのあと、1967年に CT スキャナーのアイデアを思いついた。",
    },
  ],
  impact: {
    lead: "CT は、体を切らずに体の中の断面を見られるようにし、医療を大きく変えました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "CT スキャナー",
        value: "1960年代（アイデアは1967年）",
        note: "いろいろな向きからX線を当てて記録し、計算で断面の画像をつくる装置をつくった。",
        source: {
          label: "NobelPrize.org「Godfrey N. Hounsfield – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1979/hounsfield/facts/",
        },
      },
      {
        label: "トランジスタのコンピューター",
        value: "1958年ごろから",
        note: "イギリスで初めてのトランジスタだけのコンピューターをつくるチームをひきいた。",
        source: {
          label: "NobelPrize.org「Godfrey N. Hounsfield – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1979/hounsfield/biographical/",
        },
      },
    ],
    moneyNote:
      "医療の画像の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ヴィルヘルム・レントゲン（X線を見つけた）", href: "/learn/nobel/rontgen" },
    {
      label: "アラン・コーマック（同じ年に受賞）",
      href: "/learn/nobel/cormack",
    },
    { label: "中学理科（光と音・放射線）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子と放射線）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1979」",
      url: "https://www.nobelprize.org/prizes/medicine/1979/summary/",
    },
    {
      label: "NobelPrize.org「Godfrey N. Hounsfield – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1979/hounsfield/facts/",
    },
    {
      label: "NobelPrize.org「Godfrey N. Hounsfield – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1979/hounsfield/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
