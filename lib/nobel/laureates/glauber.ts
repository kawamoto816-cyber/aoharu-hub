import type { NobelLaureate } from "../types";

// ロイ・グラウバー（2005年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2005年 物理学賞の press release、ロイ・グラウバーの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const GLAUBER: NobelLaureate = {
  id: "glauber",
  group: "world",
  name: "ロイ・グラウバー",
  reading: "ろい・ぐらうばー",
  nameEn: "Roy J. Glauber",
  year: 2005,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for his contribution to the quantum theory of optical coherence",
  motivationJa:
    "光のコヒーレンス（そろい方）の量子論に貢献したことに対して（受賞の2分の1。残りはホールとヘンシュ）",
  living: false,
  hitokoto:
    "光を量子の考えで説明し、電球の光とレーザーの光のちがいを明らかにした「量子光学」の生みの親。10代で望遠鏡をつくって月食を写真にとった。",
  data: [
    ["生まれ", "1925年9月1日、アメリカのニューヨーク"],
    ["亡くなった日", "2018年12月26日、アメリカのマサチューセッツ州ニュートン"],
    ["受賞", "2005年 ノーベル物理学賞（受賞の2分の1）"],
    ["受賞のときの所属", "ハーバード大学（アメリカ）"],
    ["学び", "1941年 ハーバード大学に入学、1949年 同大学で物理学の博士"],
    ["しごと", "ハーバード大学"],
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
      title: "ラジオの中の人",
      body: "4歳のとき、ラジオの中に人がいると思ってふたを開けたら、光る真空管しかなかった。",
    },
    {
      title: "手づくりの望遠鏡",
      body: "10代で反射望遠鏡をつくり、1938年11月8日の月食を写真にとった。",
    },
    {
      title: "あやつり人形の劇",
      body: "小学5年のとき、1か月かけてあやつり人形の劇をつくって上演した。",
    },
  ],
  impact: {
    lead: "光の量子の理論と精密な測定は、光の科学を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "量子光学の理論",
        value: "1963年",
        note: "光を量子の考えで説明する理論をつくった。",
        source: {
          label: "NobelPrize.org「Roy J. Glauber – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/2005/glauber/facts/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジョン・ホール（同じ年に受賞）", href: "/learn/nobel/jlhall" },
    { label: "テオドール・ヘンシュ（同じ年に受賞）", href: "/learn/nobel/hansch" },
    { label: "アルベルト・アインシュタイン（光のつぶ）", href: "/learn/nobel/einstein" },
    { label: "アーサー・ショーロー（レーザー分光）", href: "/learn/nobel/schawlow" },
    { label: "高校理科（物理・波と光）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2005年10月4日）」",
      url: "https://www.nobelprize.org/prizes/physics/2005/press-release/",
    },
    {
      label: "NobelPrize.org「Roy J. Glauber – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2005/glauber/facts/",
    },
    {
      label: "NobelPrize.org「Roy J. Glauber – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2005/glauber/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
