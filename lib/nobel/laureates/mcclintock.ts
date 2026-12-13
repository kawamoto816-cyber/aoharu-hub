import type { NobelLaureate } from "../types";

// バーバラ・マクリントック（1983年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1983年 生理学・医学賞の press release、マクリントックの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。

export const MCCLINTOCK: NobelLaureate = {
  id: "mcclintock",
  group: "world",
  name: "バーバラ・マクリントック",
  reading: "ばーばら・まくりんとっく",
  nameEn: "Barbara McClintock",
  year: 1983,
  field: "medicine",
  share: 1,
  motivationEn:
    "for her discovery of mobile genetic elements",
  motivationJa:
    "染色体の上を動く遺伝の因子（動く遺伝子）を発見したことに対して（単独受賞）",
  living: false,
  hitokoto:
    "トウモロコシのつぶのまだらもようから、染色体の上を「動く遺伝子」があることを見つけた人。",
  data: [
    ["生まれ", "1902年6月16日、アメリカのコネチカット州ハートフォード"],
    ["亡くなった日", "1992年9月2日、アメリカのニューヨーク州ハンティントン"],
    ["受賞", "1983年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "コールド・スプリング・ハーバー研究所（アメリカのニューヨーク州）"],
    ["学び", "1923年 コーネル大学 卒業、1925年 修士、1927年 博士"],
    ["しごと", "1927〜31年 コーネル大学の講師、1936〜41年 ミズーリ大学、1942年からワシントン・カーネギー研究所（コールド・スプリング・ハーバー）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "マクリントックは、トウモロコシのつぶの色などが、どう親から子へつたわるかを調べていた。つぶには、色のこいまだらもようが出ることがあった。このもようは、どうしてできるのだろうか。",
      fig: "mcc-kernel",
    },
    {
      title: "どう考えたか",
      body: "1940〜50年代、マクリントックは、遺伝の因子が染色体の上で場所をかえることを示した。9番目の染色体で、動く因子（Ds）と、それを動かす因子（Ac）を見つけた。",
      fig: "mcc-move",
    },
    {
      title: "どう確かめられたか",
      body: "動く因子が遺伝子のとなりに来ると、その遺伝子ははたらかなくなり、はなれるとまたはたらく。ノーベル財団の発表は、のちに細菌などでも動く遺伝子が見つかり、細菌がくすりにつよくなることなどにかかわるとわかったと書いている。",
      fig: "mcc-switch",
    },
  ],
  stories: [
    {
      title: "1本の電話",
      body: "1921年、大学でたった1つの遺伝学の授業を受けた。1922年1月、先生から大学院の授業にさそう電話があり、これで将来が決まったと書いている。",
    },
    {
      title: "染色体にむちゅう",
      body: "細胞の授業で染色体に出会い、遺伝のもとを運ぶものとして心をひかれた。卒業までに、細胞と遺伝の研究に進むと決めていた。",
    },
    {
      title: "トウモロコシの研究なかま",
      body: "コーネル大学では、のちにノーベル賞を受けるビードルたちと、トウモロコシの遺伝を研究するグループで学んだ。",
    },
  ],
  impact: {
    lead: "動く遺伝子の発見は、遺伝子のはたらきがかわるしくみの理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "動く遺伝子",
        value: "1940〜50年代",
        note: "遺伝の因子が染色体の上で場所をかえ、近くの遺伝子のはたらきを止めたり、もどしたりすることを示した。",
        source: {
          label: "NobelPrize.org「Barbara McClintock – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1983/mcclintock/facts/",
        },
      },
      {
        label: "ほかの生き物でも",
        value: "のちの研究",
        note: "ノーベル財団の発表は、細菌が抗生物質にきかなくなることなどにも、動く遺伝子がかかわるとわかったと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1983年）」",
          url: "https://www.nobelprize.org/prizes/medicine/1983/press-release/",
        },
      },
    ],
    moneyNote:
      "遺伝の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ジョージ・ビードル（コーネル大学の研究なかま）", href: "/learn/nobel/beadle" },
    { label: "高校理科（生物・遺伝子とそのはたらき）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1983年）」",
      url: "https://www.nobelprize.org/prizes/medicine/1983/press-release/",
    },
    {
      label: "NobelPrize.org「Barbara McClintock – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1983/mcclintock/facts/",
    },
    {
      label: "NobelPrize.org「Barbara McClintock – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1983/mcclintock/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
