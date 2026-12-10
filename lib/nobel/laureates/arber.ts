import type { NobelLaureate } from "../types";

// ヴェルナー・アーバー（1978年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1978年 生理学・医学賞のアーバーの facts、biographical）で確かめた（2026-12-11）。公式サイトに亡くなった日の記載がないので living: true。
// 研究の説明は facts のことばだけ。家族のことは書かない。

export const ARBER: NobelLaureate = {
  id: "arber",
  group: "world",
  name: "ヴェルナー・アーバー",
  reading: "う゛ぇるなー・あーばー",
  nameEn: "Werner Arber",
  year: 1978,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for the discovery of restriction enzymes and their application to problems of molecular genetics",
  motivationJa:
    "制限酵素の発見と、それを分子遺伝学の問題に使ったことに対して（ダニエル・ネイサンズ、ハミルトン・スミスと3人で受賞）",
  living: true,
  hitokoto:
    "DNA を、決まった並びのところで切る「制限酵素」を見つけた人。遺伝子の研究の新しい道具になった。",
  data: [
    ["生まれ", "1929年6月3日、スイスのグレーニヒェン"],
    ["受賞", "1978年 ノーベル生理学・医学賞（ネイサンズ、スミスと3分の1ずつ）"],
    ["受賞のときの所属", "バーゼル大学 バイオセンター（スイス）"],
    [
      "学び",
      "1949〜53年 スイス連邦工科大学チューリッヒ校、1958年 博士（ジュネーブ大学）",
    ],
    [
      "しごと",
      "1953年からジュネーブ大学、1965年 分子遺伝学の教授、1971年からバーゼル大学",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "DNA は、遺伝のもとになる、とても長い分子だ。決まった場所で切ることができれば、遺伝子をくわしく調べられる。でも、そのための道具がなかった。",
      fig: "rz-long",
    },
    {
      title: "どう考えたか",
      body: "1960年代の終わりに、アーバーは「制限酵素」を見つけた。制限酵素は、DNA の中の、決まった並びがあるところで DNA を切る。",
      fig: "rz-cut",
    },
    {
      title: "どう確かめられたか",
      body: "この発見で、染色体の上の遺伝子の並び方を地図にしたり、遺伝子のつくりを調べたり、DNA を組みかえたりする道がひらけた。",
      fig: "rz-use",
    },
  ],
  stories: [
    {
      title: "村の学校から",
      body: "スイスのグレーニヒェンの村の学校にかよい、のちにチューリッヒで自然科学を学んだ。",
    },
    {
      title: "電子顕微鏡の助手",
      body: "1953年から、ジュネーブ大学で電子顕微鏡の助手として研究を始めた。",
    },
    {
      title: "バーゼルへ",
      body: "1971年から、バーゼル大学のバイオセンターで研究をつづけた。",
    },
  ],
  impact: {
    lead: "制限酵素は、DNA を決まった場所で切る道具として、遺伝子の研究を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "制限酵素の発見",
        value: "1960年代の終わり",
        note: "DNA を決まった並びのところで切る酵素を見つけた。",
        source: {
          label: "NobelPrize.org「Werner Arber – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1978/arber/facts/",
        },
      },
      {
        label: "バーゼル大学",
        value: "1971年から",
        note: "バーゼル大学のバイオセンターで研究した。",
        source: {
          label: "NobelPrize.org「Werner Arber – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1978/arber/biographical/",
        },
      },
    ],
    moneyNote:
      "遺伝子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "ダニエル・ネイサンズ（同じ年に受賞）",
      href: "/learn/nobel/nathans",
    },
    {
      label: "ハミルトン・スミス（同じ年に受賞）",
      href: "/learn/nobel/hsmith",
    },
    { label: "高校理科（生物・遺伝子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1978」",
      url: "https://www.nobelprize.org/prizes/medicine/1978/summary/",
    },
    {
      label: "NobelPrize.org「Werner Arber – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1978/arber/facts/",
    },
    {
      label: "NobelPrize.org「Werner Arber – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1978/arber/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
