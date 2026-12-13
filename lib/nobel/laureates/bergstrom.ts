import type { NobelLaureate } from "../types";

// スネ・ベリストローム（1982年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1982年 生理学・医学賞の summary、press release、ベリストロームの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// biographical に子どものころの話がないので、「こぼれ話」は学びとしごとの話だけにした。

export const BERGSTROM: NobelLaureate = {
  id: "bergstrom",
  group: "world",
  name: "スネ・ベリストローム",
  reading: "すね・べりすとろーむ",
  nameEn: "Sune K. Bergström",
  year: 1982,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning prostaglandins and related biologically active substances",
  motivationJa:
    "プロスタグランジンと、それに関係する、体の中ではたらく物質についての発見に対して（ベンクト・サムエルソン、ジョン・ベインと3人で受賞）",
  living: false,
  hitokoto:
    "体のはたらきをととのえる物質、プロスタグランジンをとり出して、そのつくりを初めて明らかにした人。",
  data: [
    ["生まれ", "1916年1月10日、スウェーデンのストックホルム"],
    ["亡くなった日", "2004年8月15日、スウェーデンのストックホルム"],
    ["受賞", "1982年 ノーベル生理学・医学賞（サムエルソン、ベインと3分の1ずつ）"],
    ["受賞のときの所属", "カロリンスカ研究所（スウェーデンのストックホルム）"],
    ["学び", "1944年 カロリンスカ研究所で医学の博士"],
    [
      "しごと",
      "1947〜58年 ルンド大学の教授、1958〜80年 カロリンスカ研究所の教授（1969〜77年 学長）",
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
      body: "1950年代、ベリストロームは、プロスタグランジン（PGE と PGF）を純粋にとり出し、そのつくりを明らかにした。そして、プロスタグランジンが、あぶらのなかま（不飽和脂肪酸）からできることを示した。",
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
      title: "外国で研究をつむ",
      body: "若いころ、ロンドン、ニューヨーク、スイスのバーゼルなどで研究をした。",
    },
    {
      title: "ルンドからストックホルムへ",
      body: "1947年からルンド大学の教授、1958年からカロリンスカ研究所の教授になった。",
    },
    {
      title: "研究所をまとめる",
      body: "1969年から77年まで、カロリンスカ研究所の学長をつとめた。",
    },
  ],
  impact: {
    lead: "プロスタグランジンのなかまの研究は、たくさんのくすりにつながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "プロスタグランジンのつくり",
        value: "1950年代",
        note: "PGE と PGF を純粋にとり出し、つくりを明らかにした。",
        source: {
          label: "NobelPrize.org「Sune K. Bergström – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1982/bergstrom/facts/",
        },
      },
      {
        label: "くすりとして",
        value: "胃のかいようなど",
        note: "プロスタグランジンは、胃のかいようのおそれをへらすくすりなどに使われている。",
        source: {
          label: "NobelPrize.org「Sune K. Bergström – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1982/bergstrom/facts/",
        },
      },
    ],
    moneyNote:
      "くすりの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ベンクト・サムエルソン（同じ年に受賞・共同研究）", href: "/learn/nobel/samuelsson" },
    { label: "ジョン・ベイン（同じ年に受賞）", href: "/learn/nobel/vane" },
    { label: "ウルフ・フォン・オイラー（このような物質を初めて見つけた1人）", href: "/learn/nobel/voneuler" },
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
      label: "NobelPrize.org「Sune K. Bergström – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1982/bergstrom/facts/",
    },
    {
      label: "NobelPrize.org「Sune K. Bergström – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1982/bergstrom/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
