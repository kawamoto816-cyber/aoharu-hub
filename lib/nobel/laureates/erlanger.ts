import type { NobelLaureate } from "../types";

// ジョセフ・アーランガー（1944年 生理学・医学賞、ガッサーと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1944年の summary）で確かめた（2026-12-05）。
// 動物を使った実験のくわしいことは書かない。神経線維の太さや速さの数字は読んだページにないので書かない。
// 亡くなった場所は facts だけなので書かない。写真はウェルカム・コレクションの CC BY 4.0 の肖像（Esselte 撮影）。

export const ERLANGER: NobelLaureate = {
  id: "erlanger",
  group: "world",
  name: "ジョセフ・アーランガー",
  reading: "じょせふ・あーらんがー",
  nameEn: "Joseph Erlanger",
  year: 1944,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for their discoveries relating to the highly differentiated functions of single nerve fibres",
  motivationJa:
    "1本1本の神経線維が、それぞれちがうはたらきをもつことについての発見に対して（ガッサーと半分ずつ）",
  living: false,
  hitokoto:
    "神経の線維には太さのちがう種類があり、太い線維ほど信号を速く伝えることを、教え子のガッサーとともに明らかにした人。",
  photo: {
    src: "/media/nobel/erlanger.jpg",
    width: 400,
    height: 572,
    alt: "丸いめがねをかけた男性の白黒の肖像写真",
    caption: "ジョセフ・アーランガー",
    credit: {
      via: "Wikimedia Commons（ウェルカム・コレクション）",
      author: "Esselte",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Joseph_Erlanger._Photograph_by_Esselte._Wellcome_V0026334.jpg",
    },
  },
  data: [
    ["生まれ", "1874年1月5日、アメリカのカリフォルニア州サンフランシスコ"],
    ["亡くなった日", "1965年12月5日"],
    ["受賞", "1944年 ノーベル生理学・医学賞（ガッサーと半分ずつ）"],
    ["受賞のときの所属", "ワシントン大学（アメリカ・セントルイス）"],
    [
      "学び",
      "カリフォルニア大学（化学）、ジョンズ・ホプキンス大学（1899年 医学博士）",
    ],
    [
      "しごと",
      "1906年 ウィスコンシン大学の最初の生理学教授、1910年 ワシントン大学の生理学教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "神経の信号は、弱い電気の流れや化学物質で伝えられる。神経はたくさんの細い線維のたばでできている。1本1本の線維は、みな同じようにはたらいているのだろうか。",
      fig: "erlanger-question",
    },
    {
      title: "どう考えたか",
      body: "1922年、アーランガーは教え子だったガッサーとともに、陰極線オシログラフ（電気の変化を画面にうつす装置）を使って、神経を伝わる電気の信号を調べ始めた。",
      fig: "erlanger-scope",
    },
    {
      title: "どう確かめられたか",
      body: "1920年代の研究で、神経線維を太さのちがう種類に分け、太い線維ほど信号を速く伝えることを示した。",
      fig: "erlanger-speed",
    },
  ],
  stories: [
    {
      title: "教え子と受賞",
      body: "ウィスコンシン大学の教授だったころ、ガッサーは教え子のひとりだった。のちに2人で研究し、1944年にいっしょにノーベル賞を受けた。",
    },
    {
      title: "血圧をはかる器械",
      body: "血圧計のしくみを研究し、血圧を記録できる血圧計を考えた。",
    },
    {
      title: "化学から医学へ",
      body: "カリフォルニア大学で化学を学んだあと、ジョンズ・ホプキンス大学で医学を学んだ。",
    },
  ],
  impact: {
    lead: "神経線維のはたらきのちがいの発見は、神経のしくみの理解を進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "オシログラフを使い始めた年",
        value: "1922年",
        note: "神経を伝わる電気の信号を調べるために使った。",
        source: {
          label: "NobelPrize.org「Joseph Erlanger – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1944/erlanger/biographical/",
        },
      },
      {
        label: "わかったこと",
        value: "太い線維ほど速い",
        note: "神経線維を太さで分け、太いほど信号を速く伝えることを示した。",
        source: {
          label: "NobelPrize.org「Joseph Erlanger – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1944/erlanger/facts/",
        },
      },
    ],
    moneyNote:
      "神経線維の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（刺激と反応）", href: "/learn/chu-rika" },
    { label: "エイドリアン（神経の信号）", href: "/learn/nobel/adrian" },
    { label: "シェリントン（反射のしくみ）", href: "/learn/nobel/sherrington" },
    { label: "ガッサー（教え子・同じ年の受賞）", href: "/learn/nobel/gasser" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1944」",
      url: "https://www.nobelprize.org/prizes/medicine/1944/summary/",
    },
    {
      label: "NobelPrize.org「Joseph Erlanger – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1944/erlanger/facts/",
    },
    {
      label: "NobelPrize.org「Joseph Erlanger – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1944/erlanger/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
