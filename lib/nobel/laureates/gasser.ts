import type { NobelLaureate } from "../types";

// ハーバート・ガッサー（1944年 生理学・医学賞、アーランガーと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1944年の summary）で確かめた（2026-12-05）。
// 動物を使った実験のくわしいことは書かない。亡くなった場所は facts だけなので書かない。
// 写真はウェルカム・コレクションの CC BY 4.0 の肖像（Esselte の写真による印刷、1946年）。

export const GASSER: NobelLaureate = {
  id: "gasser",
  group: "world",
  name: "ハーバート・ガッサー",
  reading: "はーばーと・がっさー",
  nameEn: "Herbert Spencer Gasser",
  year: 1944,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries relating to the highly differentiated functions of single nerve fibres",
  motivationJa:
    "1本1本の神経線維が、それぞれちがうはたらきをもつことについての発見に対して（アーランガーと半分ずつ）",
  living: false,
  hitokoto:
    "先生のアーランガーとともに、神経の線維には太さのちがう種類があり、太いほど信号を速く伝えることを明らかにした人。のちにロックフェラー研究所の所長をつとめた。",
  photo: {
    src: "/media/nobel/gasser.jpg",
    width: 400,
    height: 575,
    alt: "めがねをかけた男性の白黒の肖像写真",
    caption: "ハーバート・ガッサー（1946年）",
    credit: {
      via: "Wikimedia Commons（ウェルカム・コレクション）",
      author: "Esselte",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Herbert_S._Gasser._Photomechanical_print_after_Esselte,_1946_Wellcome_V0026422.jpg",
    },
  },
  data: [
    ["生まれ", "1888年7月5日、アメリカのウィスコンシン州プラットビル"],
    ["亡くなった日", "1963年5月11日"],
    ["受賞", "1944年 ノーベル生理学・医学賞（アーランガーと半分ずつ）"],
    ["受賞のときの所属", "ロックフェラー医学研究所（アメリカ・ニューヨーク）"],
    [
      "学び",
      "ウィスコンシン大学（アーランガーのもとで生理学）、ジョンズ・ホプキンス医学校（1915年 医学博士）",
    ],
    [
      "しごと",
      "1921年 ワシントン大学の薬理学の教授、1931年 コーネル大学の生理学の教授、1935〜1953年 ロックフェラー医学研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "神経の信号は、弱い電気の流れや化学物質で伝えられる。神経の電気の信号を記録すると、とても複雑な形になった。なぜ複雑になるのだろうか。",
      fig: "gasser-question",
    },
    {
      title: "どう考えたか",
      body: "ガッサーは、完成したばかりの低い電圧の陰極線オシログラフを使って、神経を伝わる電気の信号を記録した。先生のアーランガーとともに研究した。",
      fig: "gasser-groups",
    },
    {
      title: "どう確かめられたか",
      body: "記録が複雑になるのは、神経線維のグループごとに信号の伝わる速さがちがうからだと示した。太い線維ほど信号を速く伝える。この研究は、痛みや反射のしくみの理解にもつながった。",
      fig: "gasser-arrive",
    },
  ],
  stories: [
    {
      title: "先生と生徒",
      body: "ウィスコンシン大学で、アーランガーのもとで生理学を学んだ。のちに2人で研究し、1944年にいっしょにノーベル賞を受けた。",
    },
    {
      title: "ヨーロッパで学ぶ",
      body: "1923〜1925年、ヨーロッパにわたり、A・V・ヒルやヘンリー・デールなどのもとで研究した。",
    },
    {
      title: "研究所をひきいる",
      body: "1935年から1953年まで、ニューヨークのロックフェラー医学研究所の所長をつとめた。",
    },
  ],
  impact: {
    lead: "神経線維のはたらきのちがいの発見は、痛みや反射のしくみの理解を進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "わかったこと",
        value: "太い線維ほど速い",
        note: "神経線維を太さで分け、太いほど信号を速く伝えることを示した。",
        source: {
          label: "NobelPrize.org「Herbert S. Gasser – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1944/gasser/facts/",
        },
      },
      {
        label: "研究所の所長",
        value: "18年間",
        note: "1935〜1953年、ロックフェラー医学研究所の所長をつとめた。",
        source: {
          label: "NobelPrize.org「Herbert S. Gasser – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1944/gasser/biographical/",
        },
      },
    ],
    moneyNote:
      "神経線維の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（刺激と反応）", href: "/learn/chu-rika" },
    {
      label: "アーランガー（先生・同じ年の受賞）",
      href: "/learn/nobel/erlanger",
    },
    { label: "ヒル（ヨーロッパで学んだ先）", href: "/learn/nobel/hill" },
    { label: "デール（ヨーロッパで学んだ先）", href: "/learn/nobel/dale" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1944」",
      url: "https://www.nobelprize.org/prizes/medicine/1944/summary/",
    },
    {
      label: "NobelPrize.org「Herbert S. Gasser – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1944/gasser/facts/",
    },
    {
      label: "NobelPrize.org「Herbert S. Gasser – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1944/gasser/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
