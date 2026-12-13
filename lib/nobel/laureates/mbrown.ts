import type { NobelLaureate } from "../types";

// マイケル・ブラウン（1985年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1985年 生理学・医学賞の press release、ブラウンの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const MBROWN: NobelLaureate = {
  id: "mbrown",
  group: "world",
  name: "マイケル・ブラウン",
  reading: "まいける・ぶらうん",
  nameEn: "Michael S. Brown",
  year: 1985,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries concerning the regulation of cholesterol metabolism",
  motivationJa:
    "体の中でコレステロールの量がととのえられるしくみについての発見に対して（ジョセフ・ゴールドスタインと2分の1ずつ）",
  living: true,
  hitokoto:
    "ゴールドスタインといっしょに、細胞がコレステロールをとりこむ入り口（LDL 受容体）を見つけた医学者。",
  data: [
    ["生まれ", "1941年4月13日、アメリカのニューヨーク州ブルックリン"],
    ["受賞", "1985年 ノーベル生理学・医学賞（ゴールドスタインと2分の1ずつ）"],
    ["受賞のときの所属", "テキサス大学サウスウェスタン医療センター（アメリカのダラス）"],
    ["学び", "1962年 ペンシルベニア大学（化学）、1966年 同じ大学で医学の学位"],
    ["しごと", "1966〜68年 マサチューセッツ総合病院、1968〜71年 アメリカ国立衛生研究所、1971年からテキサス大学（1976年 教授）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "コレステロールは体に必要なものだが、血の中に多すぎると、血管がせまくなることがある。血の中では、コレステロールは LDL というつぶにのって運ばれる。細胞はどうやって LDL をとりこみ、コレステロールの量をととのえているのだろうか。",
      fig: "ldl-carry",
    },
    {
      title: "どう考えたか",
      body: "1973年、ブラウンとゴールドスタインは、細胞の表面に、LDL をつかまえてとりこむ「受容体」を見つけた。コレステロールが多いときは、細胞は受容体をへらし、自分でつくるコレステロールもへらす。",
      fig: "ldl-receptor",
    },
    {
      title: "どう確かめられたか",
      body: "生まれつき血の中のコレステロールが多くなる病気（家族性高コレステロール血症）は、はたらく受容体が足りないためだとわかった。この発見は、血の中のコレステロールを下げるくすり（スタチン）のもとになった。",
      fig: "ldl-use",
    },
  ],
  stories: [
    {
      title: "13歳でアマチュア無線",
      body: "13歳でアマチュア無線の免許をとり、それが科学への長い興味の始まりになった。",
    },
    {
      title: "大学新聞の編集",
      body: "ペンシルベニア大学では、大学新聞の仕事に多くの時間をつかい、編集長もつとめた。",
    },
    {
      title: "病院で出会った友だち",
      body: "1966〜68年に病院ではたらいたとき、同じ研修医のゴールドスタインと出会い、その友情が長い共同研究につながった。",
    },
  ],
  impact: {
    lead: "LDL 受容体の発見は、血の中のコレステロールを下げる治療の道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "LDL 受容体の発見",
        value: "1973年",
        note: "細胞の表面で LDL をとりこむ受容体を、ゴールドスタインとともに見つけた。",
        source: {
          label: "NobelPrize.org「Michael S. Brown – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1985/brown/facts/",
        },
      },
      {
        label: "ゴールドスタインとの共同研究",
        value: "1972年から",
        note: "ダラスで、ゴールドスタインとの共同研究を正式に始めた。",
        source: {
          label: "NobelPrize.org「Michael S. Brown – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1985/brown/biographical/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジョセフ・ゴールドスタイン（同じ年に受賞・共同研究）", href: "/learn/nobel/goldstein" },
    { label: "コンラート・ブロッホ（コレステロールのつくられ方）", href: "/learn/nobel/kbloch" },
    { label: "中学理科（体のつくりとはたらき）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1985年）」",
      url: "https://www.nobelprize.org/prizes/medicine/1985/press-release/",
    },
    {
      label: "NobelPrize.org「Michael S. Brown – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1985/brown/facts/",
    },
    {
      label: "NobelPrize.org「Michael S. Brown – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1985/brown/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
