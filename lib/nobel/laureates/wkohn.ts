import type { NobelLaureate } from "../types";

// ウォルター・コーン（1998年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1998年 化学賞の press release、ウォルター・コーンの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const WKOHN: NobelLaureate = {
  id: "wkohn",
  group: "world",
  name: "ウォルター・コーン",
  reading: "うぉるたー・こーん",
  nameEn: "Walter Kohn",
  year: 1998,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for his development of the density-functional theory",
  motivationJa:
    "密度汎関数理論を発展させたことに対して（受賞の2分の1。残りはジョン・ポープル）",
  living: false,
  hitokoto:
    "電子1つ1つを追わなくても、電子の「密度」がわかれば分子を計算できることを示した物理学者。7歳ごろ「物知らず教授」の仮装をした。",
  data: [
    ["生まれ", "1923年3月9日、オーストリアのウィーン"],
    ["亡くなった日", "2016年4月19日、アメリカのカリフォルニア州サンタバーバラ"],
    ["受賞", "1998年 ノーベル化学賞（受賞の2分の1）"],
    ["受賞のときの所属", "カリフォルニア大学サンタバーバラ校（アメリカ）"],
    ["学び", "カナダのトロント大学、1948年 ハーバード大学で博士"],
    ["しごと", "1950〜60年 カーネギー工科大学、1960〜79年 カリフォルニア大学サンディエゴ校、1979年からカリフォルニア大学サンタバーバラ校"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "分子の性質は、その中の電子の動きで決まる。でも、電子が多いと、1つ1つの動きを計算するのはとてもむずかしかった。",
      fig: "dft-many",
    },
    {
      title: "どう考えたか",
      body: "1964年、コーンは、電子1つ1つを追わなくても、空間の各点にどれだけ電子があるか（電子の密度）がわかればよいことを示した（密度汎関数理論）。ポープルは、量子力学で分子の性質や反応を予想するコンピュータのプログラムをつくり、1970年に発表した。",
      fig: "dft-density",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、この方法が、くすりの分子がたんぱく質とどうはたらき合うかを調べること、宇宙にある分子を見分けること、フロンがオゾンをこわすしくみを調べることなどに使われていると書いている。",
      fig: "dft-use",
    },
  ],
  stories: [
    {
      title: "物知らず教授",
      body: "7歳ごろ、シルクハットとおもちゃのめがねで「物知らず教授」の仮装をして、仮装パーティーに出た。",
    },
    {
      title: "ローラーブレード",
      body: "年をとってからも、毎週30分、海ぞいをローラーブレードで走った。",
    },
  ],
  impact: {
    lead: "コンピュータで分子を計算する方法は、化学の研究の大切な道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "密度汎関数理論",
        value: "1964年",
        note: "電子の密度から分子の性質を計算する理論を示した。",
        source: {
          label: "NobelPrize.org「Walter Kohn – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1998/kohn/facts/",
        },
      },
      {
        label: "くすりの研究",
        value: "現在",
        note: "くすりの分子とたんぱく質のはたらき合いを調べるのに使われている。",
        source: {
          label: "NobelPrize.org「Press release（1998年10月13日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1998/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジョン・ポープル（同じ年に受賞）", href: "/learn/nobel/pople" },
    { label: "福井謙一（量子化学）", href: "/learn/nobel/fukui" },
    { label: "高校理科（化学・原子と分子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1998年10月13日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1998/press-release/",
    },
    {
      label: "NobelPrize.org「Walter Kohn – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1998/kohn/facts/",
    },
    {
      label: "NobelPrize.org「Walter Kohn – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1998/kohn/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
