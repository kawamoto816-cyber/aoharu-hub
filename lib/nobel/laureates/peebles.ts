import type { NobelLaureate } from "../types";

// ジェームズ・ピーブルズ（2019年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2019年 物理学賞の press release、ジェームズ・ピーブルズの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const PEEBLES: NobelLaureate = {
  id: "peebles",
  group: "world",
  name: "ジェームズ・ピーブルズ",
  reading: "じぇーむず・ぴーぶるず",
  nameEn: "James Peebles",
  year: 2019,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for theoretical discoveries in physical cosmology",
  motivationJa:
    "物理的宇宙論での理論的な発見に対して（受賞の2分の1。残りはマイヨールとケロー）",
  living: true,
  hitokoto:
    "理論で宇宙の歴史を読みとき、宇宙のほとんどがダークマターとダークエネルギーだと示したカナダ生まれの物理学者。子どものころは分解と組み立てが大すきだった。",
  data: [
    ["生まれ", "1935年4月25日、カナダのウィニペグ"],
    ["受賞", "2019年 ノーベル物理学賞（受賞の2分の1）"],
    ["受賞のときの所属", "プリンストン大学（アメリカ）"],
    ["学び", "マニトバ大学（工学から物理学へ）、1962年 プリンストン大学で博士"],
    ["しごと", "プリンストン大学（のちに名誉教授）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "宇宙は、約140億年前のとても熱くこいビッグバンからはじまった。約40万年後に光がまっすぐ進めるようになり、そのころの光がいまもとどいている。わたしたちの宇宙は、どんな歴史をたどり、宇宙のどこかにほかの惑星はあるのだろうか。",
      fig: "cosmo-bigbang",
    },
    {
      title: "どう考えたか",
      body: "1960年代なかばから、ピーブルズは理論で、宇宙のはじめの光にのこる手がかりを読みとき、ふつうの物質は宇宙の約5%で、のこりはダークマターとダークエネルギーだと示した。1995年10月、マイヨールとケローは、太陽ににた星をまわる木星のような惑星（ペガスス座51番星b）を見つけたと発表した。",
      fig: "cosmo-five",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、そのあと4000をこえる太陽系の外の惑星が見つかり、惑星ができるしくみの理論が見直されたと書いている。これからの研究で、ほかの場所に生命があるかがわかるかもしれない。",
      fig: "exo-planet",
    },
  ],
  stories: [
    {
      title: "コーヒーわかし器",
      body: "小さいころ、洗ったコーヒーわかし器を自分で組み立てたいとせがみ、ものを分解するのが大すきだった。",
    },
    {
      title: "かっ車のしくみ",
      body: "教科書で組み合わせたかっ車のしくみを知り、おもしろいと思った。のちに「物理とは、どこまでいってもかっ車だ」と書いている。",
    },
    {
      title: "模型飛行機",
      body: "模型飛行機づくりがすきで、自分には工学が向いていると考えた。",
    },
  ],
  impact: {
    lead: "宇宙の歴史と太陽系の外の惑星の発見は、宇宙の中のわたしたちの位置の見方を変えました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "宇宙論の理論",
        value: "1960年代なかばから",
        note: "宇宙のはじめの光の手がかりを理論で読みといた。",
        source: {
          label: "NobelPrize.org「Press release（2019年10月8日）」",
          url: "https://www.nobelprize.org/prizes/physics/2019/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ディディエ・ケロー（同じ年に受賞）", href: "/learn/nobel/queloz" },
    { label: "マザーとスムート（宇宙背景放射）", href: "/learn/nobel/mather" },
    { label: "中学理科（地球と宇宙）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2019年10月8日）」",
      url: "https://www.nobelprize.org/prizes/physics/2019/press-release/",
    },
    {
      label: "NobelPrize.org「James Peebles – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2019/peebles/facts/",
    },
    {
      label: "NobelPrize.org「James Peebles – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2019/peebles/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
