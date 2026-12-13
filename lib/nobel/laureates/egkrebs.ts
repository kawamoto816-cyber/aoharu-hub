import type { NobelLaureate } from "../types";

// エドウィン・クレブス（1992年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1992年 生理学・医学賞の press release、エドウィン・クレブスの facts、biographical）で確かめた（2026-12-13）。戦争、迫害、家族のことは書かない。

export const EGKREBS: NobelLaureate = {
  id: "egkrebs",
  group: "world",
  name: "エドウィン・クレブス",
  reading: "えどうぃん・くれぶす",
  nameEn: "Edwin G. Krebs",
  year: 1992,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries concerning reversible protein phosphorylation as a biological regulatory mechanism",
  motivationJa:
    "たんぱく質にリン酸をつけたりはずしたりすることが、体のはたらきをととのえるしくみであることの発見に対して（エドモンド・フィッシャーと2分の1ずつ）",
  living: false,
  hitokoto:
    "フィッシャーといっしょに、たんぱく質の「リン酸のスイッチ」を見つけた生化学者。子どものころは山歩きや切手集めが大すき。",
  data: [
    ["生まれ", "1918年6月6日、アメリカのアイオワ州ランシング"],
    ["亡くなった日", "2009年12月21日、アメリカのワシントン州シアトル"],
    ["受賞", "1992年 ノーベル生理学・医学賞（フィッシャーと2分の1ずつ）"],
    ["受賞のときの所属", "ワシントン大学（アメリカのシアトル）"],
    ["学び", "1936〜40年 イリノイ大学、1940〜43年 セントルイスのワシントン大学医学部、のちにコリ夫妻の研究室"],
    ["しごと", "1948年 ワシントン大学（シアトル）、1968年 カリフォルニア大学デービス校、1977年からワシントン大学の薬理学の主任"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "筋肉や肝臓には、糖をたくわえた「グリコーゲン」がある。体はこれを分解してエネルギーにする。分解する酵素（ホスホリラーゼ）が、はたらいたり休んだりするのは、どんなしくみなのだろうか。",
      fig: "pp-question",
    },
    {
      title: "どう考えたか",
      body: "1950年代のなかごろ、フィッシャーとクレブスは、たんぱく質にリン酸がくっつくとはたらき始め、リン酸がはずれると止まることを見つけた。リン酸をつけたりはずしたりするのも、べつの酵素がおこなう。",
      fig: "pp-switch",
    },
    {
      title: "どう確かめられたか",
      body: "このリン酸のスイッチは、体のいろいろなはたらきをととのえるしくみだとわかった。ノーベル財団の発表は、移植の拒絶をおさえるくすりや、ある白血病の理解、血圧や炎症のくすりの開発にかかわると書いている。",
      fig: "pp-use",
    },
  ],
  stories: [
    {
      title: "山歩きと切手",
      body: "子どものころ、山歩き、空き地での野球、つり、切手集めが大すきで、西部の歴史の小説もよく読んだ。",
    },
    {
      title: "友だちと話すための無線",
      body: "10代のころ、シカゴへひっこした友だちと話すために、アマチュア無線を始めた。",
    },
    {
      title: "初めての楽しい授業",
      body: "1939〜40年ごろ、大学4年で有機化学の研究をした。それが初めて楽しいと思えた「授業」だったという。",
    },
  ],
  impact: {
    lead: "リン酸のスイッチの発見は、体のはたらきのととのえ方の理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "リン酸のスイッチ",
        value: "1950年代のなかごろ",
        note: "たんぱく質にリン酸がつくとはたらき、はずれると止まるしくみを見つけた。",
        source: {
          label: "NobelPrize.org「Edwin G. Krebs – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1992/krebs/facts/",
        },
      },
      {
        label: "たんぱく質をリン酸化する酵素",
        value: "そのあとの研究",
        note: "リン酸をつける酵素（キナーゼ）のいくつかを見つけた。",
        source: {
          label: "NobelPrize.org「Press release（1992年）」",
          url: "https://www.nobelprize.org/prizes/medicine/1992/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "エドモンド・フィッシャー（同じ年に受賞・共同研究）", href: "/learn/nobel/ehfischer" },
    { label: "カール・コリ、ゲルティー・コリ（研究室で学んだ）", href: "/learn/nobel/ccori" },
    { label: "高校理科（生物・代謝と酵素）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1992年）」",
      url: "https://www.nobelprize.org/prizes/medicine/1992/press-release/",
    },
    {
      label: "NobelPrize.org「Edwin G. Krebs – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1992/krebs/facts/",
    },
    {
      label: "NobelPrize.org「Edwin G. Krebs – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1992/krebs/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
