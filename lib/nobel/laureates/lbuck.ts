import type { NobelLaureate } from "../types";

// リンダ・バック（2004年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2004年 生理学・医学賞の press release、リンダ・バックの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const LBUCK: NobelLaureate = {
  id: "lbuck",
  group: "world",
  name: "リンダ・バック",
  reading: "りんだ・ばっく",
  nameEn: "Linda B. Buck",
  year: 2004,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries of odorant receptors and the organization of the olfactory system",
  motivationJa:
    "においの受容体と、においを感じるしくみの組み立てを発見したことに対して（リチャード・アクセルと2分の1ずつ）",
  living: true,
  hitokoto:
    "アクセルの研究室で、においの受容体の遺伝子を見つけた科学者。はじめは心理学を学び、のちに免疫学から研究の道に入った。",
  data: [
    ["生まれ", "1947年1月29日、アメリカのワシントン州シアトル"],
    ["受賞", "2004年 ノーベル生理学・医学賞（アクセルと2分の1ずつ）"],
    ["受賞のときの所属", "フレッド・ハッチンソンがん研究センター（アメリカのシアトル）"],
    ["学び", "1975年 ワシントン大学（微生物学）、1980年 テキサス大学サウスウェスタン医療センターで免疫学の博士"],
    ["しごと", "コロンビア大学でアクセルと研究、1991年からハーバード大学医学部、2002年からフレッド・ハッチンソンがん研究センター"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "わたしたちは、約1万種類ものにおいをかぎ分けて覚えることができる。でも、鼻と脳がどうやってにおいを見分けているのかは、よくわかっていなかった。",
      fig: "smell-question",
    },
    {
      title: "どう考えたか",
      body: "1991年、アクセルとバックは、においを受けとる「受容体」をつくる遺伝子が約1000個あることを発表した。これは人の遺伝子の約3%にあたる。においを受けとる細胞は、それぞれ1種類の受容体しかもっていない。",
      fig: "smell-receptor",
    },
    {
      title: "どう確かめられたか",
      body: "同じ受容体をもつ細胞は、脳の同じ場所（糸球体）に信号を送る。脳は、たくさんの受容体からの信号を組み合わせた「模様」としてにおいを見分ける。ノーベル財団の発表は、同じしくみがフェロモンや味にも当てはまるようだと書いている。",
      fig: "smell-pattern",
    },
  ],
  stories: [
    {
      title: "心理学から",
      body: "はじめは心理学を学び、心のケアの仕事をしようかと考えていたが、免疫学に出会って研究の道に進んだ。",
    },
    {
      title: "1985年の論文",
      body: "1985年に読んだ、においを感じるしくみの論文が、研究の方向を大きく変えた。",
    },
  ],
  impact: {
    lead: "においのしくみの発見は、感覚の研究を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "においの受容体",
        value: "1991年",
        note: "においの受容体をつくる遺伝子が約1000個あることを発表した。",
        source: {
          label: "NobelPrize.org「Press release（2004年10月4日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2004/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "リチャード・アクセル（同じ年に受賞）", href: "/learn/nobel/axel" },
    { label: "ヒューベルとウィーセル（見るしくみ）", href: "/learn/nobel/hubel" },
    { label: "中学理科（刺激と反応）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2004年10月4日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2004/press-release/",
    },
    {
      label: "NobelPrize.org「Linda B. Buck – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2004/buck/facts/",
    },
    {
      label: "NobelPrize.org「Linda B. Buck – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2004/buck/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
