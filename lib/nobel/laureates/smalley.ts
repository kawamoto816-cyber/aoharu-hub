import type { NobelLaureate } from "../types";

// リチャード・スモーリー（1996年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1996年 化学賞の press release、リチャード・スモーリーの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const SMALLEY: NobelLaureate = {
  id: "smalley",
  group: "world",
  name: "リチャード・スモーリー",
  reading: "りちゃーど・すもーりー",
  nameEn: "Richard E. Smalley",
  year: 1996,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for their discovery of fullerenes",
  motivationJa:
    "フラーレンを発見したことに対して（ロバート・カール、ハロルド・クロトーと3人で受賞）",
  living: false,
  hitokoto:
    "サッカーボールの形の炭素の分子を見つけた3人の1人。子どものころは地下室の工作室で機械を分解しては直していた。",
  data: [
    ["生まれ", "1943年6月6日、アメリカのオハイオ州アクロン"],
    ["亡くなった日", "2005年10月28日、アメリカのテキサス州ヒューストン"],
    ["受賞", "1996年 ノーベル化学賞（カール、クロトーと3分の1ずつ）"],
    ["受賞のときの所属", "ライス大学（アメリカのヒューストン）"],
    ["学び", "ホープ大学、1965年 ミシガン大学、1973年 プリンストン大学で化学の博士"],
    ["しごと", "1965年から化学会社、1973年 シカゴ大学、1976年からライス大学（1981年 化学の教授）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "炭素だけでできた物質には、ダイヤモンドや黒鉛（えんぴつのしん）などがある。ほかの形はあるのだろうか。",
      fig: "c60-question",
    },
    {
      title: "どう考えたか",
      body: "1985年、カール、クロトー、スモーリーは、ライス大学で11日間の実験をした。黒鉛にレーザーを当てて炭素のガスにし、それがかたまるときに、60こや70こ の炭素の原子でできたものがたくさんできることを見つけた。",
      fig: "c60-laser",
    },
    {
      title: "どう確かめられたか",
      body: "いちばん多い60この炭素は、5角形12まいと6角形20まいでできた、サッカーボールのような中空のボールだった。建築家バックミンスター・フラーにちなんで「フラーレン」と名づけられた。ノーベル財団の発表は、新しい材料や触媒などの研究が進んでいると書いている。",
      fig: "c60-ball",
    },
  ],
  stories: [
    {
      title: "地下室の工作室",
      body: "子どものころ、家の地下室の工作室でものをつくり、機械を分解して直すことをおぼえた。",
    },
    {
      title: "製図の授業",
      body: "機械の図面をかく製図を学び、高校まで授業をとりつづけた。",
    },
    {
      title: "屋根裏で化学",
      body: "1959年の秋、家の屋根裏部屋でひとりで化学を本気で学び始めた。人生の分かれ道だったという。",
    },
  ],
  impact: {
    lead: "フラーレンの発見は、炭素の新しい形の化学をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "フラーレン",
        value: "1985年",
        note: "60この炭素でできたサッカーボールのような分子を見つけた。",
        source: {
          label: "NobelPrize.org「Richard E. Smalley – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1996/smalley/facts/",
        },
      },
      {
        label: "ライス大学",
        value: "1976年から",
        note: "ライス大学で研究し、化学と物理の教授をつとめた。",
        source: {
          label: "NobelPrize.org「Richard E. Smalley – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1996/smalley/biographical/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ロバート・カール（同じ年に受賞・共同研究）", href: "/learn/nobel/rcurl" },
    { label: "ハロルド・クロトー（同じ年に受賞・共同研究）", href: "/learn/nobel/kroto" },
    { label: "中学理科（物質のすがた）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1996年）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1996/press-release/",
    },
    {
      label: "NobelPrize.org「Richard E. Smalley – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1996/smalley/facts/",
    },
    {
      label: "NobelPrize.org「Richard E. Smalley – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1996/smalley/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
