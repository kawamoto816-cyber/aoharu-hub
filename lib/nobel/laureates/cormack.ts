import type { NobelLaureate } from "../types";

// アラン・コーマック（1979年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1979年 生理学・医学賞のコーマックの facts、biographical）で確かめた（2026-12-11）。研究の説明は facts のことばだけ。家族のことは書かない。
// 計算の方法を考えた時期は facts の「1957年ごろ」による（biographical では1956年にこの問題に出会い、1963・64年に発表）。

export const CORMACK: NobelLaureate = {
  id: "cormack",
  group: "world",
  name: "アラン・コーマック",
  reading: "あらん・こーまっく",
  nameEn: "Allan M. Cormack",
  year: 1979,
  field: "medicine",
  share: 1 / 2,
  motivationEn: "for the development of computer assisted tomography",
  motivationJa:
    "コンピューターを使った断層撮影（CT）を開発したことに対して（ゴッドフリー・ハウンスフィールドと2分の1ずつ）",
  living: false,
  hitokoto:
    "いろいろな向きから体を通ったX線から、体の断面の画像を計算でつくる方法を考えた物理学者。",
  data: [
    ["生まれ", "1924年2月23日、南アフリカのヨハネスブルグ"],
    [
      "亡くなった日",
      "1998年5月7日、アメリカのマサチューセッツ州ウィンチェスター",
    ],
    ["受賞", "1979年 ノーベル生理学・医学賞（ハウンスフィールドと2分の1ずつ）"],
    ["受賞のときの所属", "タフツ大学（アメリカ）"],
    [
      "学び",
      "ケープタウン大学（電気工学から物理学へ）、ケンブリッジ大学のキャベンディッシュ研究所で研究",
    ],
    [
      "しごと",
      "1950年 ケープタウン大学の講師、のちにアメリカのタフツ大学（1968〜76年 物理学科の長）",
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
      body: "1957年ごろ、コーマックは、いろいろな向きから体を通ったX線の記録から、体の断面を計算でもとめる方法を考えた。",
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
      title: "天文学が好き",
      body: "子どものころ、天文学の本に夢中になり、そこから数学や物理学にも興味がわいた。",
    },
    {
      title: "討論とテニス",
      body: "高校では、討論やテニスに打ちこみ、劇にも少し出た。",
    },
    {
      title: "山登りと音楽",
      body: "大学時代は、テーブル・マウンテンなどで山登りをし、音楽を聞いてすごした。",
    },
  ],
  impact: {
    lead: "CT は、体を切らずに体の中の断面を見られるようにし、医療を大きく変えました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "CT の計算の方法",
        value: "1957年ごろ",
        note: "いろいろな向きからのX線の記録から、断面を計算でもとめる方法を考えた。",
        source: {
          label: "NobelPrize.org「Allan M. Cormack – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1979/cormack/facts/",
        },
      },
      {
        label: "研究の発表",
        value: "1963年・1964年",
        note: "CT の計算についての研究を発表した。",
        source: {
          label: "NobelPrize.org「Allan M. Cormack – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1979/cormack/biographical/",
        },
      },
    ],
    moneyNote:
      "医療の画像の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ヴィルヘルム・レントゲン（X線を見つけた）", href: "/learn/nobel/rontgen" },
    {
      label: "ゴッドフリー・ハウンスフィールド（同じ年に受賞）",
      href: "/learn/nobel/hounsfield",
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
      label: "NobelPrize.org「Allan M. Cormack – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1979/cormack/facts/",
    },
    {
      label: "NobelPrize.org「Allan M. Cormack – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1979/cormack/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
