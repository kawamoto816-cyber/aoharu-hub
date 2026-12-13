import type { NobelLaureate } from "../types";

// デービッド・ワインランド（2012年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2012年 物理学賞の press release、デービッド・ワインランドの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const WINELAND: NobelLaureate = {
  id: "wineland",
  group: "world",
  name: "デービッド・ワインランド",
  reading: "でーびっど・わいんらんど",
  nameEn: "David J. Wineland",
  year: 2012,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for ground-breaking experimental methods that enable measuring and manipulation of individual quantum systems",
  motivationJa:
    "1つ1つの量子のつぶを、はかったりあやつったりできる画期的な実験方法に対して（セルジュ・アロシュと2分の1ずつ）",
  living: true,
  hitokoto:
    "電気をおびた原子を1つずつわなにとじこめ、光であやつる方法を開発したアメリカの物理学者。いまも模型飛行機をつくっている。",
  data: [
    ["生まれ", "1944年2月24日、アメリカのウィスコンシン州ミルウォーキー"],
    ["受賞", "2012年 ノーベル物理学賞（アロシュと2分の1ずつ）"],
    ["受賞のときの所属", "アメリカ国立標準技術研究所、コロラド大学（ボルダー）"],
    ["学び", "カリフォルニア大学デービス校、カリフォルニア大学バークレー校（物理学）、1970年 ハーバード大学で博士"],
    ["しごと", "シアトルでデーメルトのもとで研究、1975年からアメリカ国立標準局（のちの国立標準技術研究所）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子や光のつぶ1つ1つは、ふつうの物とはちがう「量子」のふしぎな性質をもつ。でも、まわりにふれるとその性質はすぐにこわれてしまうので、1つだけをとりだして調べるのはとてもむずかしかった。",
      fig: "qs-fragile",
    },
    {
      title: "どう考えたか",
      body: "ワインランドは1970年代のおわりから、電気をおびた原子（イオン）をわなにとじこめ、光でそのようすを調べて動かす方法を開発した。アロシュは1980年代から、光のつぶ（光子）を鏡の間にとじこめ、原子を通してそのようすを調べる方法を開発した。",
      fig: "qs-trap",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、この方法が新しい種類の量子コンピュータや、いまのセシウム原子時計より100倍以上正確な時計につながる可能性があると書いている。",
      fig: "qs-use",
    },
  ],
  stories: [
    {
      title: "模型飛行機",
      body: "子どものころ模型飛行機をつくり、いまも夜に模型飛行機をつくっている。",
    },
    {
      title: "14歳の車",
      body: "14歳で最初の車を買い、運転できる年になる前に、分解して修理した。",
    },
    {
      title: "「25人の天才とぼく」",
      body: "大学院の同級生26人のうち「25人は天才で自分だけちがう」と心配したが、みんなふつうのやる気のある学生だとわかった。",
    },
  ],
  impact: {
    lead: "量子のつぶを1つずつあつかう技術は、量子コンピュータや精密な時計への道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "イオンをとじこめる",
        value: "1970年代のおわりから",
        note: "電気をおびた原子をわなにとじこめ、光で調べてあやつる方法を開発した。",
        source: {
          label: "NobelPrize.org「David J. Wineland – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/2012/wineland/facts/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "セルジュ・アロシュ（同じ年に受賞）", href: "/learn/nobel/haroche" },
    { label: "ハンス・デーメルト（イオンのわな）", href: "/learn/nobel/dehmelt" },
    { label: "高校理科（物理・原子と光）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2012年10月9日）」",
      url: "https://www.nobelprize.org/prizes/physics/2012/press-release/",
    },
    {
      label: "NobelPrize.org「David J. Wineland – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2012/wineland/facts/",
    },
    {
      label: "NobelPrize.org「David J. Wineland – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2012/wineland/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
