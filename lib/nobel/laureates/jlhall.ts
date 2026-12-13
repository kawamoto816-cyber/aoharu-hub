import type { NobelLaureate } from "../types";

// ジョン・ホール（2005年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2005年 物理学賞の press release、ジョン・ホールの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const JLHALL: NobelLaureate = {
  id: "jlhall",
  group: "world",
  name: "ジョン・ホール",
  reading: "じょん・ほーる",
  nameEn: "John L. Hall",
  year: 2005,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for their contributions to the development of laser-based precision spectroscopy, including the optical frequency comb technique",
  motivationJa:
    "光周波数コムの技術をふくむ、レーザーによる精密な分光法の発展に貢献したことに対して（テオドール・ヘンシュと4分の1ずつ。残りの2分の1はグラウバー）",
  living: true,
  hitokoto:
    "レーザーで光の振動数をとても正確にはかる方法を完成させたアメリカの物理学者。山小屋の電気工事も自分でこなした。",
  data: [
    ["生まれ", "1934年8月21日、アメリカのコロラド州デンバー"],
    ["受賞", "2005年 ノーベル物理学賞（ヘンシュと4分の1ずつ）"],
    ["受賞のときの所属", "コロラド大学 JILA、アメリカ国立標準技術研究所（ボルダー）"],
    ["学び", "カーネギー工科大学（1956年 学士、1958年 修士、1961年 物理学の博士）"],
    ["しごと", "アメリカ国立標準局、1962年からJILA、2004年に退職"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "光は、波の性質と、つぶ（光子）の性質の両方をもっている。電球の光とレーザーの光は、どこがちがうのだろうか。",
      fig: "light-two",
    },
    {
      title: "どう考えたか",
      body: "1963年、グラウバーは、光を量子の考えで説明する理論をつくり、電球の光とレーザーの光のちがいを説明した（量子光学）。2000年ごろ、ホールとヘンシュは、光の振動数を、くしの歯のような目盛りではかる「光周波数コム」の方法を完成させ、光の振動数を約15けたの正確さではかれるようにした。",
      fig: "freq-comb",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、この技術が、とても正確な時計、GPS の改良、自然の定数が時間とともに変わるかどうかを調べる研究などに役立つと書いている。",
      fig: "comb-use",
    },
  ],
  stories: [
    {
      title: "自分で電気工事",
      body: "山小屋の電気の配線や水道の工事を自分でして、検査にも合格した。",
    },
    {
      title: "たまたま見つけた募集",
      body: "進路を考えていたとき、たまたま研究員の募集を見つけ、それが研究の道につながった。",
    },
  ],
  impact: {
    lead: "光の量子の理論と精密な測定は、光の科学を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "光周波数コム",
        value: "2000年ごろ",
        note: "光の振動数を約15けたの正確さではかる方法を完成させた。",
        source: {
          label: "NobelPrize.org「Press release（2005年10月4日）」",
          url: "https://www.nobelprize.org/prizes/physics/2005/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ロイ・グラウバー（同じ年に受賞）", href: "/learn/nobel/glauber" },
    { label: "テオドール・ヘンシュ（同じ年に受賞）", href: "/learn/nobel/hansch" },
    { label: "アーサー・ショーロー（レーザー分光）", href: "/learn/nobel/schawlow" },
    { label: "高校理科（物理・波と光）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2005年10月4日）」",
      url: "https://www.nobelprize.org/prizes/physics/2005/press-release/",
    },
    {
      label: "NobelPrize.org「John L. Hall – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2005/hall/facts/",
    },
    {
      label: "NobelPrize.org「John L. Hall – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2005/hall/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
