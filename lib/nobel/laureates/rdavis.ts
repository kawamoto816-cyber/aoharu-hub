import type { NobelLaureate } from "../types";

// レイモンド・デイビス（2002年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（レイモンド・デイビスの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const RDAVIS: NobelLaureate = {
  id: "rdavis",
  group: "world",
  name: "レイモンド・デイビス",
  reading: "れいもんど・でいびす",
  nameEn: "Raymond Davis Jr.",
  year: 2002,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for pioneering contributions to astrophysics, in particular for the detection of cosmic neutrinos",
  motivationJa:
    "天体物理学を切りひらき、とくに宇宙からのニュートリノをとらえたことに対して（小柴昌俊と4分の1ずつ。残りの2分の1はジャコーニ）",
  living: false,
  hitokoto:
    "鉱山の地下深くに大きなタンクを置き、太陽から来るニュートリノを初めてとらえた化学者。小柴昌俊と同じ年に受賞した。",
  data: [
    ["生まれ", "1914年10月14日、アメリカのワシントン"],
    ["亡くなった日", "2006年5月31日、アメリカのニューヨーク州ブルーポイント"],
    ["受賞", "2002年 ノーベル物理学賞（小柴昌俊と4分の1ずつ）"],
    ["受賞のときの所属", "ペンシルベニア大学（アメリカ）"],
    ["学び", "1938年 メリーランド大学（化学）、1942年 イェール大学で博士"],
    ["しごと", "化学会社、1948年からブルックヘブン国立研究所、1984年に退職、その後ペンシルベニア大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "太陽の中では、水素がヘリウムに変わる反応でエネルギーが生まれ、そのときニュートリノという粒子も生まれる。ニュートリノは物質とほとんど反応しないので、つかまえるのがとてもむずかしい。",
      fig: "koshiba-neutrino",
    },
    {
      title: "どう考えたか",
      body: "1960年代から、デイビスは、鉱山の地下深くに液体を入れた大きなタンクを置き、太陽から来るニュートリノをつかまえる実験をつづけた。",
      fig: "davis-tank",
    },
    {
      title: "どう確かめられたか",
      body: "つかまえられたニュートリノは、予想のおよそ3分の1しかなかった。この食いちがいは、1980年代のおわりに日本のカミオカンデでも確かめられ、ニュートリノの研究を大きく進めるきっかけになった。",
      fig: "davis-third",
    },
  ],
  stories: [
    {
      title: "自分で選ぶ研究",
      body: "ブルックヘブン研究所の最初の日、図書館へ行って自分で研究のテーマを選ぶように言われた。",
    },
    {
      title: "いん石の通り道",
      body: "落ちてくるいん石が写真にとられ、その通り道を計算できたことを研究した。",
    },
    {
      title: "宇宙飛行士といっしょに",
      body: "アポロ12号が月から持ち帰ったものを調べるとき、宇宙飛行士といっしょに2週間、外に出ずにすごした。",
    },
  ],
  impact: {
    lead: "ニュートリノの観測は、宇宙を見る新しい窓をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "太陽のニュートリノ",
        value: "1960年代から",
        note: "鉱山のタンクで、太陽から来るニュートリノをとらえはじめた。",
        source: {
          label: "NobelPrize.org「Raymond Davis Jr. – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/2002/davis/facts/",
        },
      },
      {
        label: "予想の3分の1",
        value: "観測の結果",
        note: "とらえたニュートリノは予想のおよそ3分の1だった。",
        source: {
          label: "NobelPrize.org「Raymond Davis Jr. – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/2002/davis/biographical/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "小柴昌俊（同じ年に受賞）", href: "/learn/nobel/koshiba" },
    { label: "リカルド・ジャコーニ（同じ年に受賞）", href: "/learn/nobel/giacconi" },
    { label: "ハンス・ベーテ（太陽のエネルギー）", href: "/learn/nobel/bethe" },
    { label: "高校理科（物理・原子と原子核）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Raymond Davis Jr. – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2002/davis/facts/",
    },
    {
      label: "NobelPrize.org「Raymond Davis Jr. – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2002/davis/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
