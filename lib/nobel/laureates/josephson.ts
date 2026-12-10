import type { NobelLaureate } from "../types";

// ブライアン・ジョセフソン（1973年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1973年 物理学賞の summary、facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts のことばだけ。予言したときの年齢や立場は資料にないので書かない。
// facts に亡くなった日がないので、存命としてあつかう（肖像・私生活はのせない）。
// biographical の「その他」にある、物理以外の講演の話は書かない。

export const JOSEPHSON: NobelLaureate = {
  id: "josephson",
  group: "world",
  name: "ブライアン・ジョセフソン",
  reading: "ぶらいあん・じょせふそん",
  nameEn: "Brian D. Josephson",
  year: 1973,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for his theoretical predictions of the properties of a supercurrent through a tunnel barrier, in particular those phenomena which are generally known as the Josephson effects",
  motivationJa:
    "トンネルのかべを通りぬける超伝導の電流の性質を、理論で予言したことに対して。とくに「ジョセフソン効果」とよばれる現象（賞の半分。残りの半分は江崎玲於奈とジェーバー）",
  living: true,
  hitokoto:
    "1962年、2つの超伝導体のあいだにうすい絶縁体をはさむと、電圧をかけなくても電流が流れることなどを、理論で予言した物理学者。",
  data: [
    ["生まれ", "1940年1月4日、イギリスのウェールズ・カーディフ"],
    [
      "受賞",
      "1973年 ノーベル物理学賞（賞の半分。残りの半分は江崎玲於奈とアイヴァー・ジェーバー）",
    ],
    ["受賞のときの所属", "ケンブリッジ大学（イギリス）"],
    [
      "学び",
      "カーディフ高校。ケンブリッジ大学で1960年 学士、1964年 修士・博士",
    ],
    [
      "しごと",
      "1962年 ケンブリッジ大学トリニティ・カレッジのフェロー、1964〜65年 イリノイ大学、1974年から ケンブリッジ大学の物理学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "量子の物理では、物質は波でもあり、粒でもある。そのため、古い物理学では通れないはずのかべを、粒が通りぬけることがある（トンネル効果）。では、超伝導体どうしのあいだでは、どんなことが起きるのだろうか。",
      fig: "josephson-tunnel",
    },
    {
      title: "どう考えたか",
      body: "超伝導体とは、低い温度で電気抵抗がまったくなくなる物質だ。ジョセフソンは1962年、2つの超伝導体のあいだにうすい絶縁体をはさんだときに起きることを、理論で考えた。",
      fig: "josephson-sandwich",
    },
    {
      title: "どう確かめられたか",
      body: "予言は、思いがけないものだった。電圧をかけなくても、うすい絶縁体をこえて電流が流れる。そして、直流の電圧をかけると、交流の電流が生まれる。これらは「ジョセフソン効果」とよばれる。",
      fig: "josephson-effects",
    },
  ],
  stories: [
    {
      title: "ケンブリッジで学び、教える",
      body: "カーディフ高校を出て、ケンブリッジ大学で学んだ。1962年にトリニティ・カレッジのフェローとなり、1974年からケンブリッジ大学の物理学の教授をつとめた。",
    },
    {
      title: "同じ年の受賞者",
      body: "1973年の物理学賞は、半分がジョセフソン、残りの半分を、半導体のトンネル現象を見つけた江崎玲於奈と、超伝導体のトンネル現象を見つけたジェーバーが分け合った。",
    },
    {
      title: "いくつもの賞",
      body: "ノーベル財団の経歴ページによると、1972年には、イギリスの物理学会のガスリー・メダルや、王立協会のヒューズ・メダルなどを受けている。",
    },
  ],
  impact: {
    lead: "超伝導とトンネル効果を結びつけた予言は、新しい研究の道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "予言",
        value: "1962年",
        note: "2つの超伝導体のあいだのうすい絶縁体を、電流が通りぬけることなどを予言した。",
        source: {
          label: "NobelPrize.org「Brian D. Josephson – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1973/josephson/facts/",
        },
      },
      {
        label: "賞の分け方",
        value: "2分の1",
        note: "1973年の物理学賞の半分。残りの半分は、江崎玲於奈とジェーバーが4分の1ずつ。",
        source: {
          label: "NobelPrize.org「The Nobel Prize in Physics 1973」",
          url: "https://www.nobelprize.org/prizes/physics/1973/summary/",
        },
      },
    ],
    moneyNote:
      "ジョセフソン効果の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "江崎玲於奈（1973年に一緒に受賞。半導体のトンネル現象）",
      href: "/learn/nobel/esaki",
    },
    {
      label:
        "アイヴァー・ジェーバー（1973年に一緒に受賞。超伝導体のトンネル現象）",
      href: "/learn/nobel/giaever",
    },
    {
      label: "カメルリング・オネス（超伝導の発見）",
      href: "/learn/nobel/onnes",
    },
    { label: "中学理科（電流と回路）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・電子と原子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1973」",
      url: "https://www.nobelprize.org/prizes/physics/1973/summary/",
    },
    {
      label: "NobelPrize.org「Brian D. Josephson – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1973/josephson/facts/",
    },
    {
      label: "NobelPrize.org「Brian D. Josephson – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1973/josephson/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
