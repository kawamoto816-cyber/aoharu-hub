import type { NobelLaureate } from "../types";

// リチャード・アクセル（2004年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2004年 生理学・医学賞の press release、リチャード・アクセルの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const AXEL: NobelLaureate = {
  id: "axel",
  group: "world",
  name: "リチャード・アクセル",
  reading: "りちゃーど・あくせる",
  nameEn: "Richard Axel",
  year: 2004,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries of odorant receptors and the organization of the olfactory system",
  motivationJa:
    "においの受容体と、においを感じるしくみの組み立てを発見したことに対して（リンダ・バックと2分の1ずつ）",
  living: true,
  hitokoto:
    "リンダ・バックとともに、においを受けとる受容体の遺伝子と、においを見分けるしくみを明らかにした医学者。",
  data: [
    ["生まれ", "1946年7月2日、アメリカのニューヨーク"],
    ["受賞", "2004年 ノーベル生理学・医学賞（バックと2分の1ずつ）"],
    ["受賞のときの所属", "コロンビア大学（アメリカのニューヨーク）"],
    ["学び", "コロンビア大学、ジョンズ・ホプキンス大学で医学の学位"],
    ["しごと", "コロンビア大学、アメリカ国立衛生研究所、1974年からコロンビア大学"],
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
      title: "11歳の配達",
      body: "11歳のころ、歯医者さんに入れ歯をとどける仕事をした。",
    },
    {
      title: "シェイクスピアとキャベツ",
      body: "アルバイト先の料理人が、キャベツを切りながらシェイクスピアを語ってくれた。",
    },
    {
      title: "2点と54点",
      body: "高校のバスケットボールの試合で、身長2メートルをこえる相手と戦い、自分は2点、相手は54点だった。",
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
    { label: "リンダ・バック（同じ年に受賞）", href: "/learn/nobel/lbuck" },
    { label: "ヒューベルとウィーセル（見るしくみ）", href: "/learn/nobel/hubel" },
    { label: "中学理科（刺激と反応）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2004年10月4日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2004/press-release/",
    },
    {
      label: "NobelPrize.org「Richard Axel – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2004/axel/facts/",
    },
    {
      label: "NobelPrize.org「Richard Axel – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2004/axel/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
