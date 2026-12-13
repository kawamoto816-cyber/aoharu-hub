import type { NobelLaureate } from "../types";

// ロバート・カール（1996年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1996年 化学賞の press release、ロバート・カールの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const RCURL: NobelLaureate = {
  id: "rcurl",
  group: "world",
  name: "ロバート・カール",
  reading: "ろばーと・かーる",
  nameEn: "Robert F. Curl Jr.",
  year: 1996,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for their discovery of fullerenes",
  motivationJa:
    "フラーレンを発見したことに対して（ハロルド・クロトー、リチャード・スモーリーと3人で受賞）",
  living: false,
  hitokoto:
    "サッカーボールの形をした炭素の分子「フラーレン」を見つけた3人の1人。9歳で化学の実験セットをもらい、化学者になると決めた。",
  data: [
    ["生まれ", "1933年8月23日、アメリカのテキサス州アリス"],
    ["亡くなった日", "2022年7月3日、アメリカのテキサス州ヒューストン"],
    ["受賞", "1996年 ノーベル化学賞（クロトー、スモーリーと3分の1ずつ）"],
    ["受賞のときの所属", "ライス大学（アメリカのヒューストン）"],
    ["学び", "ライス大学、1957年 カリフォルニア大学バークレー校で化学の博士"],
    ["しごと", "ハーバード大学で研究、1958年からライス大学（1967年 教授）"],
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
      title: "9歳の化学セット",
      body: "9歳で化学の実験セットをもらい、1週間もしないうちに化学者になると決めた。",
    },
    {
      title: "高校のとくべつな課題",
      body: "高校の先生が、空気のよごれをとる装置をつくるとくべつな課題をやらせてくれた。",
    },
    {
      title: "ライス大学で研究",
      body: "1958年から、ふるさとテキサスのライス大学で研究と教育をつづけた。",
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
          label: "NobelPrize.org「Robert F. Curl Jr. – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1996/curl/facts/",
        },
      },
      {
        label: "11日間の実験",
        value: "1985年",
        note: "ノーベル財団の発表は、ライス大学で11日間の実験がおこなわれたと書いている。",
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
    { label: "ハロルド・クロトー（同じ年に受賞・共同研究）", href: "/learn/nobel/kroto" },
    { label: "リチャード・スモーリー（同じ年に受賞・共同研究）", href: "/learn/nobel/smalley" },
    { label: "中学理科（物質のすがた）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1996年）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1996/press-release/",
    },
    {
      label: "NobelPrize.org「Robert F. Curl Jr. – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1996/curl/facts/",
    },
    {
      label: "NobelPrize.org「Robert F. Curl Jr. – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1996/curl/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
