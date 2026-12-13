import type { NobelLaureate } from "../types";

// アルフレッド・ギルマン（1994年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1994年 生理学・医学賞の press release、アルフレッド・ギルマンの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const AGILMAN: NobelLaureate = {
  id: "agilman",
  group: "world",
  name: "アルフレッド・ギルマン",
  reading: "あるふれっど・ぎるまん",
  nameEn: "Alfred G. Gilman",
  year: 1994,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discovery of G-proteins and the role of these proteins in signal transduction in cells",
  motivationJa:
    "G たんぱく質と、細胞の中で知らせを伝えるそのはたらきの発見に対して（マーティン・ロッドベルと2分の1ずつ）",
  living: false,
  hitokoto:
    "細胞の表面にとどいた知らせを中へ伝えるスイッチ「G たんぱく質」をとり出した人。子どものころは天文学者になるつもりだった。",
  data: [
    ["生まれ", "1941年7月1日、アメリカのコネチカット州ニューヘイブン"],
    ["亡くなった日", "2015年12月23日、アメリカのテキサス州ダラス"],
    ["受賞", "1994年 ノーベル生理学・医学賞（ロッドベルと2分の1ずつ）"],
    ["受賞のときの所属", "テキサス大学サウスウェスタン医療センター（アメリカのダラス）"],
    ["学び", "タフト・スクール、イェール大学（生化学）、1962年からケース・ウェスタン・リザーブ大学（医学と博士のコース）"],
    ["しごと", "1969〜71年 アメリカ国立衛生研究所（ニーレンバーグの研究室）、1971年 バージニア大学、1981年からダラスで薬理学の主任"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ホルモンなどの「手紙」は、細胞の表面の受容体にとどく。でも、その知らせが細胞の中へどうやって伝わるのかは、わかっていなかった。",
      fig: "g-signal",
    },
    {
      title: "どう考えたか",
      body: "ギルマンは、知らせを受けとっても反応しない、とくべつな細胞を調べた。その細胞には、知らせを伝える部品が足りなかった。1980年、その部品のたんぱく質をとり出した。GTP という物質とむすびつくので、「G たんぱく質」とよばれた。",
      fig: "g-protein",
    },
    {
      title: "どう確かめられたか",
      body: "G たんぱく質は、知らせをオンやオフにするスイッチのようにはたらく。ノーベル財団の発表は、目で見る、においをかぐ、味を感じるしくみにもかかわり、コレラのような病気では、このスイッチがオンのままになることを書いている。",
      fig: "g-use",
    },
  ],
  stories: [
    {
      title: "天文学者になりたかった",
      body: "1950年代のはじめ、天文学者になるつもりで、プラネタリウムにもよくかよった。でも天文学者があまり星をながめないと知り、生物学に進んだ。",
    },
    {
      title: "毎週の作文",
      body: "高校では毎週作文を書いた。英語の先生には、まだ実験の報告書のようだと言われたという。",
    },
    {
      title: "フットボール",
      body: "高校のフットボールチームにいたが、自分ではいちばん小さい選手だったと笑っていた。",
    },
  ],
  impact: {
    lead: "G たんぱく質の発見は、細胞が知らせを受けとるしくみの理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "G たんぱく質をとり出す",
        value: "1980年",
        note: "知らせを伝えるたんぱく質（G たんぱく質）をとり出した。",
        source: {
          label: "NobelPrize.org「Alfred G. Gilman – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1994/gilman/facts/",
        },
      },
      {
        label: "見る、かぐ、味わう",
        value: "いろいろな G たんぱく質",
        note: "ノーベル財団の発表は、目やにおい、味のしくみにも G たんぱく質がかかわると書いている。",
        source: {
          label: "NobelPrize.org「Press release（1994年10月10日）」",
          url: "https://www.nobelprize.org/prizes/medicine/1994/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "マーティン・ロッドベル（同じ年に受賞）", href: "/learn/nobel/rodbell" },
    { label: "マーシャル・ニーレンバーグ（研究室で学んだ）", href: "/learn/nobel/nirenberg" },
    { label: "アール・サザーランド（サイクリック AMP）", href: "/learn/nobel/sutherland" },
    { label: "高校理科（生物・神経とホルモン）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1994年10月10日）」",
      url: "https://www.nobelprize.org/prizes/medicine/1994/press-release/",
    },
    {
      label: "NobelPrize.org「Alfred G. Gilman – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1994/gilman/facts/",
    },
    {
      label: "NobelPrize.org「Alfred G. Gilman – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1994/gilman/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
