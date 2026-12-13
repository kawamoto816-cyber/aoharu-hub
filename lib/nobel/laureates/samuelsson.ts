import type { NobelLaureate } from "../types";

// ベンクト・サムエルソン（1982年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1982年 生理学・医学賞の summary、press release、サムエルソンの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const SAMUELSSON: NobelLaureate = {
  id: "samuelsson",
  group: "world",
  name: "ベンクト・サムエルソン",
  reading: "べんくと・さむえるそん",
  nameEn: "Bengt I. Samuelsson",
  year: 1982,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning prostaglandins and related biologically active substances",
  motivationJa:
    "プロスタグランジンと、それに関係する、体の中ではたらく物質についての発見に対して（スネ・ベリストローム、ジョン・ベインと3人で受賞）",
  living: false,
  hitokoto:
    "プロスタグランジンのなかまがどのようにでき、どうかわっていくのかを、くわしく明らかにした人。",
  data: [
    ["生まれ", "1934年5月21日、スウェーデンのハルムスタッド"],
    ["亡くなった日", "2024年7月5日、スウェーデンのメッレ"],
    ["受賞", "1982年 ノーベル生理学・医学賞（ベリストローム、ベインと3分の1ずつ）"],
    ["受賞のときの所属", "カロリンスカ研究所（スウェーデンのストックホルム）"],
    [
      "学び",
      "ルンド大学で医学、カロリンスカ研究所で生化学の研究（1960年 博士論文）、1961年 医師の学位",
    ],
    [
      "しごと",
      "1961〜62年 ハーバード大学、1967〜72年 ストックホルムの王立獣医大学の教授、1973年からカロリンスカ研究所の教授（1983〜95年 学長）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "プロスタグランジンは、体のはたらきをととのえるホルモンのような物質で、体が傷ついたりしたときにはたらく。50年ほど前に、フォン・オイラーたちが、はじめてこのような物質を見つけていた。でも、どんなつくりで、どうできるのかはわかっていなかった。",
      fig: "pg-what",
    },
    {
      title: "どう考えたか",
      body: "1960〜70年代、サムエルソンは、プロスタグランジンがあぶらのなかまからどのようにでき、どうかわっていくのかをくわしく調べた。そのとちゅうで、トロンボキサンやロイコトリエンなどの、新しいなかまを見つけた。",
      fig: "pg-path",
    },
    {
      title: "どう確かめられたか",
      body: "プロスタグランジンのなかまのはたらきがわかり、くすりづくりにつながった。ノーベル財団の発表は、胃のかいようや、血の流れの病気、いたみをおさえることなどにかかわると書いている。また、アスピリンのはたらきもわかった。",
      fig: "pg-use",
    },
  ],
  stories: [
    {
      title: "医学と研究を同時に",
      body: "ルンド大学で医学を学び、そのあとカロリンスカ研究所にうつって、医学の勉強とならんで生化学の研究をした。",
    },
    {
      title: "コレステロールから",
      body: "最初に興味をもったのは、コレステロールが体の中でかわるしくみだった。そのあと、ベリストロームといっしょにプロスタグランジンの研究をした。",
    },
    {
      title: "ハーバードで1年",
      body: "1961〜62年に、アメリカのハーバード大学の化学の研究室で研究した。",
    },
  ],
  impact: {
    lead: "プロスタグランジンのなかまの研究は、たくさんのくすりにつながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "新しいなかまの発見",
        value: "1960〜70年代",
        note: "トロンボキサン、ロイコトリエンなどを見つけ、プロスタグランジンができる道すじを明らかにした。",
        source: {
          label: "NobelPrize.org「Bengt I. Samuelsson – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1982/samuelsson/facts/",
        },
      },
      {
        label: "くすりづくりへ",
        value: "血のかたまり・炎症・アレルギー",
        note: "この研究は、血のかたまり、炎症、アレルギーのくすりをつくるのに役立った。",
        source: {
          label: "NobelPrize.org「Bengt I. Samuelsson – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1982/samuelsson/facts/",
        },
      },
    ],
    moneyNote:
      "くすりの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "スネ・ベリストローム（同じ年に受賞・共同研究）", href: "/learn/nobel/bergstrom" },
    { label: "ジョン・ベイン（同じ年に受賞）", href: "/learn/nobel/vane" },
    { label: "高校理科（生物・神経とホルモン）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1982」",
      url: "https://www.nobelprize.org/prizes/medicine/1982/summary/",
    },
    {
      label: "NobelPrize.org「Press release（1982年10月11日）」",
      url: "https://www.nobelprize.org/prizes/medicine/1982/press-release/",
    },
    {
      label: "NobelPrize.org「Bengt I. Samuelsson – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1982/samuelsson/facts/",
    },
    {
      label: "NobelPrize.org「Bengt I. Samuelsson – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1982/samuelsson/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
