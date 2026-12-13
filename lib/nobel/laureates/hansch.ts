import type { NobelLaureate } from "../types";

// テオドール・ヘンシュ（2005年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2005年 物理学賞の press release、テオドール・ヘンシュの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const HANSCH: NobelLaureate = {
  id: "hansch",
  group: "world",
  name: "テオドール・ヘンシュ",
  reading: "ておどーる・へんしゅ",
  nameEn: "Theodor W. Hänsch",
  year: 2005,
  field: "physics",
  share: 1 / 4,
  motivationEn:
    "for their contributions to the development of laser-based precision spectroscopy, including the optical frequency comb technique",
  motivationJa:
    "光周波数コムの技術をふくむ、レーザーによる精密な分光法の発展に貢献したことに対して（ジョン・ホールと4分の1ずつ。残りの2分の1はグラウバー）",
  living: true,
  hitokoto:
    "光周波数コムで、光の振動数をとても正確にはかれるようにしたドイツの物理学者。1976年に初期のアップルのコンピュータを買った。",
  data: [
    ["生まれ", "1941年10月30日、ドイツのハイデルベルク"],
    ["受賞", "2005年 ノーベル物理学賞（ホールと4分の1ずつ）"],
    ["受賞のときの所属", "マックス・プランク量子光学研究所、ミュンヘン大学（ドイツ）"],
    ["学び", "ハイデルベルク大学（物理学）、1969年 博士"],
    ["しごと", "1970年からスタンフォード大学でショーローと研究（1975年 教授）、1986年からミュンヘン大学とマックス・プランク量子光学研究所"],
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
      title: "研究所の顕微鏡",
      body: "子どものころ、金属の研究所で、白衣の研究者たちが顕微鏡をのぞかせてくれた。",
    },
    {
      title: "先生のことば",
      body: "スタンフォードで、先生のショーローに「開拓者は背中に矢を受けるものだ」と言われた。",
    },
    {
      title: "初期のコンピュータ",
      body: "1976年、むき出しの回路の板だけの、最初期のアップルのコンピュータを買った。",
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
    { label: "ジョン・ホール（同じ年に受賞）", href: "/learn/nobel/jlhall" },
    { label: "アーサー・ショーロー（レーザー分光）", href: "/learn/nobel/schawlow" },
    { label: "高校理科（物理・波と光）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2005年10月4日）」",
      url: "https://www.nobelprize.org/prizes/physics/2005/press-release/",
    },
    {
      label: "NobelPrize.org「Theodor W. Hänsch – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2005/hansch/facts/",
    },
    {
      label: "NobelPrize.org「Theodor W. Hänsch – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2005/hansch/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
