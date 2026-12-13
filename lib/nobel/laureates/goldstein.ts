import type { NobelLaureate } from "../types";

// ジョセフ・ゴールドスタイン（1985年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1985年 生理学・医学賞の press release、ゴールドスタインの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const GOLDSTEIN: NobelLaureate = {
  id: "goldstein",
  group: "world",
  name: "ジョセフ・ゴールドスタイン",
  reading: "じょせふ・ごーるどすたいん",
  nameEn: "Joseph L. Goldstein",
  year: 1985,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries concerning the regulation of cholesterol metabolism",
  motivationJa:
    "体の中でコレステロールの量がととのえられるしくみについての発見に対して（マイケル・ブラウンと2分の1ずつ）",
  living: true,
  hitokoto:
    "ブラウンといっしょに LDL 受容体を見つけ、コレステロールを下げるくすりのもとになる発見をした医学者。",
  data: [
    ["生まれ", "1940年4月18日、アメリカのサウスカロライナ州サムター"],
    ["受賞", "1985年 ノーベル生理学・医学賞（ブラウンと2分の1ずつ）"],
    ["受賞のときの所属", "テキサス大学サウスウェスタン医療センター（アメリカのダラス）"],
    ["学び", "1962年 ワシントン・アンド・リー大学（化学）、1966年 テキサス大学サウスウェスタン医学校で医学の学位"],
    ["しごと", "1968〜70年 アメリカ国立衛生研究所（ニーレンバーグのもと）、1970〜72年 ワシントン大学（シアトル）、1972年からテキサス大学（1976年 教授）"],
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
      title: "ブリッジのコンビ",
      body: "国立衛生研究所にいたころ、ブラウンとトランプのブリッジに夢中になった。ブリッジのコンビは、研究のコンビのためしにもなったという。",
    },
    {
      title: "患者さんから生まれた疑問",
      body: "1968〜70年、生まれつきコレステロールがとても多い患者さんをみたことで、この病気への疑問がわいた。",
    },
    {
      title: "先生のさそい",
      body: "医学校の先生セルディンにはげまされ、遺伝学を学んでダラスにもどれば研究の職をあげると言われた。",
    },
  ],
  impact: {
    lead: "LDL 受容体の発見は、血の中のコレステロールを下げる治療の道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "LDL 受容体の発見",
        value: "1973年",
        note: "細胞がコレステロールをとりこむ受容体を、ブラウンとともに見つけた。",
        source: {
          label: "NobelPrize.org「Joseph L. Goldstein – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1985/goldstein/facts/",
        },
      },
      {
        label: "スタチンのもとに",
        value: "コレステロールを下げるくすり",
        note: "この発見は、血の中のコレステロールを下げるくすり（スタチン）のもとになった。",
        source: {
          label: "NobelPrize.org「Joseph L. Goldstein – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1985/goldstein/facts/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "マイケル・ブラウン（同じ年に受賞・共同研究）", href: "/learn/nobel/mbrown" },
    { label: "マーシャル・ニーレンバーグ（研究所の先生）", href: "/learn/nobel/nirenberg" },
    { label: "中学理科（体のつくりとはたらき）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1985年）」",
      url: "https://www.nobelprize.org/prizes/medicine/1985/press-release/",
    },
    {
      label: "NobelPrize.org「Joseph L. Goldstein – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1985/goldstein/facts/",
    },
    {
      label: "NobelPrize.org「Joseph L. Goldstein – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1985/goldstein/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
