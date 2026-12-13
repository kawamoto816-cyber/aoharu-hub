import type { NobelLaureate } from "../types";

// ヘンリー・タウビー（1983年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1983年 化学賞の press release、タウビーの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// biographical は学歴と職歴の表だけなので、「こぼれ話」は学びとしごとの話だけにした。

export const TAUBE: NobelLaureate = {
  id: "taube",
  group: "world",
  name: "ヘンリー・タウビー",
  reading: "へんりー・たうびー",
  nameEn: "Henry Taube",
  year: 1983,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his work on the mechanisms of electron transfer reactions, especially in metal complexes",
  motivationJa:
    "電子がうつる反応のしくみ、とくに金属をふくむ化合物（金属錯体）での反応のしくみの研究に対して（単独受賞）",
  living: false,
  hitokoto:
    "金属のイオンのあいだで電子がうつるとき、分子が「橋」になっていることを示した化学者。",
  data: [
    ["生まれ", "1915年11月30日、カナダのサスカチュワン州ノイドルフ"],
    ["亡くなった日", "2005年11月16日、アメリカのカリフォルニア州スタンフォード"],
    ["受賞", "1983年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "スタンフォード大学（アメリカ）"],
    ["学び", "1935年 サスカチュワン大学 卒業、1937年 同じ大学で修士、1940年 カリフォルニア大学バークレー校で博士"],
    ["しごと", "1941〜46年 コーネル大学、1946〜61年 シカゴ大学、1962〜86年 スタンフォード大学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子は電子をもらったりわたしたりして、イオンになる。クロムやコバルトなどの金属は、電子を2つや3つ手ばなすことができる。水の中の金属イオンは、ほかのイオンや分子とむすびついて「錯体」になり、その中で金属のあいだを電子がうつる。でも、電子がどううつるのかはわかっていなかった。",
      fig: "taube-ions",
    },
    {
      title: "どう考えたか",
      body: "1950年ごろ、タウビーは、電子は金属から金属へじかにとびうつるのではなく、まず分子が2つの金属イオンのあいだに「橋」をかけ、その橋をわたってうつることを示した。",
      fig: "taube-bridge",
    },
    {
      title: "どう確かめられたか",
      body: "橋を長くしても、電子はうつった。ノーベル財団の発表は、タウビーの考えが、とくに生き物の化学（生化学）で役立ってきたこと、酸素を使う呼吸にも電子のうつりかわりがかかわることを書いている。",
      fig: "taube-use",
    },
  ],
  stories: [
    {
      title: "カナダで学ぶ",
      body: "カナダのサスカチュワン大学で学び、1935年に卒業、1937年に修士になった。",
    },
    {
      title: "バークレーで博士",
      body: "1940年に、アメリカのカリフォルニア大学バークレー校で博士になった。",
    },
    {
      title: "シカゴからスタンフォードへ",
      body: "シカゴ大学で化学科の長をつとめたあと、1962年からスタンフォード大学の教授になった。",
    },
  ],
  impact: {
    lead: "電子がうつるしくみの研究は、金属をふくむ化合物の化学や生化学の土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "電子の「橋」",
        value: "1950年ごろ",
        note: "金属イオンのあいだに分子が橋をかけ、そこを電子がうつることを示した。",
        source: {
          label: "NobelPrize.org「Henry Taube – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1983/taube/facts/",
        },
      },
      {
        label: "生化学での活用",
        value: "受賞までの10年ほど",
        note: "ノーベル財団の発表は、タウビーの考えが、とくに生化学で広く使われるようになったと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1983年10月19日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1983/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ルドルフ・マーカス（電子がうつる反応の理論）", href: "/learn/nobel/marcus" },
    { label: "高校理科（化学・酸化還元）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1983年10月19日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1983/press-release/",
    },
    {
      label: "NobelPrize.org「Henry Taube – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1983/taube/facts/",
    },
    {
      label: "NobelPrize.org「Henry Taube – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1983/taube/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
