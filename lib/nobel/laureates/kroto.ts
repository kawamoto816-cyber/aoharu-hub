import type { NobelLaureate } from "../types";

// ハロルド・クロトー（1996年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1996年 化学賞の press release、ハロルド・クロトーの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const KROTO: NobelLaureate = {
  id: "kroto",
  group: "world",
  name: "ハロルド・クロトー",
  reading: "はろるど・くろとー",
  nameEn: "Harold W. Kroto",
  year: 1996,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for their discovery of fullerenes",
  motivationJa:
    "フラーレンを発見したことに対して（ロバート・カール、リチャード・スモーリーと3人で受賞）",
  living: false,
  hitokoto:
    "サッカーボールの形の炭素の分子を見つけた3人の1人。デザインも得意で、本のカバーのコンクールで優勝した。",
  data: [
    ["生まれ", "1939年10月7日、イギリスのウィズビーチ"],
    ["亡くなった日", "2016年4月30日、イギリスのルイス"],
    ["受賞", "1996年 ノーベル化学賞（カール、スモーリーと3分の1ずつ）"],
    ["受賞のときの所属", "サセックス大学（イギリスのブライトン）"],
    ["学び", "1961年 シェフィールド大学（化学）、1964年 同大学で博士"],
    ["しごと", "カナダの国立研究所、アメリカのベル研究所をへて、1967年からサセックス大学（1985年 教授）"],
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
      title: "組み立てのおもちゃ",
      body: "子どものころ、金属の組み立てのおもちゃ（メカノ）でずっと遊び、ものづくりを学んだ。",
    },
    {
      title: "ポスターと本のカバー",
      body: "大学では学生の雑誌の表紙やポスターをデザインし、本のカバーの全国コンクールで優勝した。",
    },
    {
      title: "サセックス大学",
      body: "1967年からイギリスのサセックス大学で研究した。",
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
          label: "NobelPrize.org「Harold W. Kroto – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1996/kroto/facts/",
        },
      },
      {
        label: "サッカーボールの形",
        value: "5角形12まい、6角形20まい",
        note: "ノーベル財団の発表は、5角形12まいと6角形20まいのかごの形だと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1996年）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1996/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ロバート・カール（同じ年に受賞・共同研究）", href: "/learn/nobel/rcurl" },
    { label: "リチャード・スモーリー（同じ年に受賞・共同研究）", href: "/learn/nobel/smalley" },
    { label: "中学理科（物質のすがた）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1996年）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1996/press-release/",
    },
    {
      label: "NobelPrize.org「Sir Harold W. Kroto – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1996/kroto/facts/",
    },
    {
      label: "NobelPrize.org「Sir Harold W. Kroto – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1996/kroto/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
