import type { NobelLaureate } from "../types";

// ジョン・ポープル（1998年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1998年 化学賞の press release、ジョン・ポープルの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const POPLE: NobelLaureate = {
  id: "pople",
  group: "world",
  name: "ジョン・ポープル",
  reading: "じょん・ぽーぷる",
  nameEn: "John A. Pople",
  year: 1998,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for his development of computational methods in quantum chemistry",
  motivationJa:
    "量子化学の計算方法を発展させたことに対して（受賞の2分の1。残りはウォルター・コーン）",
  living: false,
  hitokoto:
    "量子力学で分子の性質を予想するコンピュータのプログラムをつくった化学者。12歳ごろ、ごみ箱で見つけた微分積分の本を読みとおした。",
  data: [
    ["生まれ", "1925年10月31日、イギリスのバーナム・オン・シー"],
    ["亡くなった日", "2004年3月15日、アメリカのイリノイ州シカゴ"],
    ["受賞", "1998年 ノーベル化学賞（受賞の2分の1）"],
    ["受賞のときの所属", "ノースウェスタン大学（アメリカ）"],
    ["学び", "ブリストル・グラマースクール、1943年 ケンブリッジ大学トリニティ・カレッジ、1951年 同大学で数学の博士"],
    ["しごと", "1958年からイギリス国立物理学研究所、1964〜93年 カーネギー工科大学（のちのカーネギーメロン大学）、1993年からノースウェスタン大学"],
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
      title: "ごみ箱の本",
      body: "12歳ごろ、ごみ箱で見つけた微分積分の教科書を、さいごまで読みとおした。",
    },
    {
      title: "打順は何通り？",
      body: "クリケットのチームの打順が何通りあるかを自分で計算し、あとで教科書にのっている考え方（階乗）だと知った。",
    },
    {
      title: "わざとまちがえる",
      body: "学校で、かしこく見えすぎないように、宿題にわざとまちがいを入れたことがあった。",
    },
  ],
  impact: {
    lead: "コンピュータで分子を計算する方法は、化学の研究の大切な道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "GAUSSIAN",
        value: "1970年",
        note: "量子力学で分子を計算するプログラムを発表した。",
        source: {
          label: "NobelPrize.org「Press release（1998年10月13日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1998/press-release/",
        },
      },
      {
        label: "宇宙の分子",
        value: "現在",
        note: "宇宙にある分子を見分けるのにも使われている。",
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
    { label: "ウォルター・コーン（同じ年に受賞）", href: "/learn/nobel/wkohn" },
    { label: "福井謙一（量子化学）", href: "/learn/nobel/fukui" },
    { label: "高校理科（化学・原子と分子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1998年10月13日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1998/press-release/",
    },
    {
      label: "NobelPrize.org「John A. Pople – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1998/pople/facts/",
    },
    {
      label: "NobelPrize.org「John A. Pople – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1998/pople/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
