import type { NobelLaureate } from "../types";

// エドモンド・フィッシャー（1992年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1992年 生理学・医学賞の press release、エドモンド・フィッシャーの facts、biographical）で確かめた（2026-12-13）。戦争、迫害、家族のことは書かない。

export const EHFISCHER: NobelLaureate = {
  id: "ehfischer",
  group: "world",
  name: "エドモンド・フィッシャー",
  reading: "えどもんど・ふぃっしゃー",
  nameEn: "Edmond H. Fischer",
  year: 1992,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries concerning reversible protein phosphorylation as a biological regulatory mechanism",
  motivationJa:
    "たんぱく質にリン酸をつけたりはずしたりすることが、体のはたらきをととのえるしくみであることの発見に対して（エドウィン・クレブスと2分の1ずつ）",
  living: false,
  hitokoto:
    "クレブスといっしょに、たんぱく質の「リン酸のスイッチ」を見つけた生化学者。ピアノも音楽学校で学んだ。",
  data: [
    ["生まれ", "1920年4月6日、中国の上海"],
    ["亡くなった日", "2021年8月27日、アメリカのワシントン州シアトル"],
    ["受賞", "1992年 ノーベル生理学・医学賞（クレブスと2分の1ずつ）"],
    ["受賞のときの所属", "ワシントン大学（アメリカのシアトル）"],
    ["学び", "1935年からジュネーブのカルヴァン学校、ジュネーブの化学の学校（生物学と化学、化学技術者の資格）"],
    ["しごと", "1950年 ジュネーブ大学で初めての酵素学の授業、カリフォルニア工科大学をへて、ワシントン大学の教授"],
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
      title: "音楽学校でピアノ",
      body: "1935〜39年ごろ、ジュネーブの音楽学校に入ってピアノを学んだ。でも音楽は仕事ではなく、楽しみとしてつづけることにした。",
    },
    {
      title: "友だちとのやくそく",
      body: "学校で一生の友だちができ、1人は科学、もう1人は医学に進もうとやくそくした。",
    },
    {
      title: "顕微鏡より試験管",
      body: "微生物学者になりたかったが、先生から、これからの微生物学には顕微鏡より試験管が役立つと言われ、化学を学んだ。",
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
          label: "NobelPrize.org「Edmond H. Fischer – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1992/fischer/facts/",
        },
      },
      {
        label: "ジュネーブ大学の授業",
        value: "1950年",
        note: "ジュネーブ大学で、初めての酵素学の授業を受けもった。",
        source: {
          label: "NobelPrize.org「Edmond H. Fischer – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1992/fischer/biographical/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "エドウィン・クレブス（同じ年に受賞・共同研究）", href: "/learn/nobel/egkrebs" },
    { label: "アール・サザーランド（サイクリック AMP）", href: "/learn/nobel/sutherland" },
    { label: "高校理科（生物・代謝と酵素）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1992年）」",
      url: "https://www.nobelprize.org/prizes/medicine/1992/press-release/",
    },
    {
      label: "NobelPrize.org「Edmond H. Fischer – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1992/fischer/facts/",
    },
    {
      label: "NobelPrize.org「Edmond H. Fischer – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1992/fischer/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
