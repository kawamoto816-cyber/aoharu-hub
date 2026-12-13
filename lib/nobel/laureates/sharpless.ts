import type { NobelLaureate } from "../types";

// バリー・シャープレス（2001年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2001年 化学賞の press release、バリー・シャープレスの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const SHARPLESS: NobelLaureate = {
  id: "sharpless",
  group: "world",
  name: "バリー・シャープレス",
  reading: "ばりー・しゃーぷれす",
  nameEn: "K. Barry Sharpless",
  year: 2001,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for his work on chirally catalysed oxidation reactions",
  motivationJa:
    "鏡うつしの片方の形だけをつくる触媒で、酸化の反応を研究したことに対して（受賞の2分の1。残りはノールズと野依良治）",
  living: true,
  hitokoto:
    "酸素を足す反応で、片方の形だけをつくる触媒を開発した化学者。2022年にも化学賞を受けた。つりが大すき。",
  data: [
    ["生まれ", "1941年4月28日、アメリカのペンシルベニア州フィラデルフィア"],
    ["受賞", "2001年 ノーベル化学賞（受賞の2分の1）、2022年にもノーベル化学賞"],
    ["受賞のときの所属", "スクリプス研究所（アメリカのラホヤ）"],
    ["学び", "1963年 ダートマス大学、1968年 スタンフォード大学で博士"],
    ["しごと", "マサチューセッツ工科大学で教えた、1990年からスクリプス研究所"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "多くの分子には、右手と左手のように、たがいに鏡うつしになった2つの形がある。体の中では片方の形だけがはたらくことが多く、もう片方は害になることもある。ノーベル財団の発表は、1960年代のサリドマイドの薬害を例に挙げている。",
      fig: "noyori-mirror",
    },
    {
      title: "どう考えたか",
      body: "片方の形だけをもつ触媒を使えば、ほしい形の分子だけをつくれる。ノールズは1968年に、分子に水素を足す反応でこの方法を示した。シャープレスは1970年代に、酸素を足す反応（酸化）で同じような触媒を開発した。触媒の分子1個で、ほしい形の分子を数百万個もつくれる。",
      fig: "noyori-catalyst",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、ノールズの方法がパーキンソン病のくすり L-DOPA を工場でつくることにつながり、抗生物質や心臓のくすりなどの生産にも使われていると書いている。2001年の化学賞は、半分をノールズと野依良治が分け、のこり半分をシャープレスが受けた。",
      fig: "noyori-share",
    },
  ],
  stories: [
    {
      title: "海へ行く",
      body: "つりにむちゅうで、高校の卒業アルバムには「海に行ってきます」と書かれていた。",
    },
    {
      title: "研究室の犬",
      body: "飼い犬のライオネルは、マサチューセッツ工科大学の研究室によく遊びに来ていた。",
    },
  ],
  impact: {
    lead: "片方の形だけをつくる触媒は、くすりづくりの大切な技術になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "酸化の反応",
        value: "1970年代",
        note: "片方の形だけをつくる触媒で、酸素を足す反応を開発した。",
        source: {
          label: "NobelPrize.org「K. Barry Sharpless – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/2001/sharpless/facts/",
        },
      },
      {
        label: "2度目の受賞",
        value: "2022年",
        note: "2022年にもノーベル化学賞を受けた。",
        source: {
          label: "NobelPrize.org「K. Barry Sharpless – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/2001/sharpless/facts/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "野依良治（同じ年に受賞）", href: "/learn/nobel/noyori" },
    { label: "ウィリアム・ノールズ（同じ年に受賞）", href: "/learn/nobel/knowles" },
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2001年10月10日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2001/press-release/",
    },
    {
      label: "NobelPrize.org「K. Barry Sharpless – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2001/sharpless/facts/",
    },
    {
      label: "NobelPrize.org「K. Barry Sharpless – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2001/sharpless/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
