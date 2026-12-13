import type { NobelLaureate } from "../types";

// エドワード・ルイス（1995年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1995年 生理学・医学賞の press release、エドワード・ルイスの facts、biographical）で確かめた（2026-12-13）。戦争、核実験、家族のことは書かない。
// biographical に子どものころの話がないので、「こぼれ話」は研究の話にした。

export const EBLEWIS: NobelLaureate = {
  id: "eblewis",
  group: "world",
  name: "エドワード・ルイス",
  reading: "えどわーど・るいす",
  nameEn: "Edward B. Lewis",
  year: 1995,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning the genetic control of early embryonic development",
  motivationJa:
    "体ができはじめるころのしくみを、遺伝子がどうコントロールしているかについての発見に対して（クリスティアーネ・ニュスライン＝フォルハルト、エリック・ヴィーシャウスと3人で受賞）",
  living: false,
  hitokoto:
    "はねが4まいあるショウジョウバエを調べ、体の部分をつくる遺伝子が、体と同じ順番で染色体にならんでいることを見つけた人。",
  data: [
    ["生まれ", "1918年5月20日、アメリカのペンシルベニア州ウィルクスバリ"],
    ["亡くなった日", "2004年7月21日、アメリカのカリフォルニア州パサデナ"],
    ["受賞", "1995年 ノーベル生理学・医学賞（ニュスライン＝フォルハルト、ヴィーシャウスと3分の1ずつ）"],
    ["受賞のときの所属", "カリフォルニア工科大学（アメリカ）"],
    ["学び", "1939年 ミネソタ大学、1942年 カリフォルニア工科大学で博士"],
    ["しごと", "1946年からカリフォルニア工科大学（1956年 教授）、1947〜48年 イギリスのケンブリッジ大学"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "1つの受精卵が分かれてふえ、少しずつ心臓や神経などちがう細胞になって、体ができていく。そのしくみは遺伝子が決めていると考えられていたが、どの遺伝子がどうはたらくのかはわかっていなかった。",
      fig: "fly-question",
    },
    {
      title: "どう考えたか",
      body: "ルイスは、はねが4まいある変わったショウジョウバエなどを調べた。1970年代、体の部分をつくる遺伝子が、頭からしっぽまでの体の順番と同じ順番で、染色体にならんでいることを見つけた。",
      fig: "fly-hox",
    },
    {
      title: "どう確かめられたか",
      body: "ショウジョウバエでわかったこのしくみは、人をふくむほかの動物にもあてはまる。ノーベル財団の発表は、生まれつきの体の形の異常を理解するのに役立つと書いている。",
      fig: "fly-use",
    },
  ],
  stories: [
    {
      title: "4まいばねのハエ",
      body: "1940年代のはじめから、はねが4まいある変わったハエに心をひかれ、そのしくみを遺伝子から調べた。",
    },
    {
      title: "ケンブリッジで研究",
      body: "1947〜48年、奨学金でイギリスのケンブリッジ大学で研究した。",
    },
    {
      title: "時代を先取り",
      body: "1978年、自分の研究と考えをまとめて発表した。それをきっかけに、ほかの動物でもにた遺伝子がさがされるようになった。",
    },
  ],
  impact: {
    lead: "体づくりの遺伝子の発見は、動物の体ができるしくみの理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "体の順番と遺伝子の順番",
        value: "1970年代",
        note: "体の部分をつくる遺伝子が、体と同じ順番で染色体にならんでいることを見つけた。",
        source: {
          label: "NobelPrize.org「Edward B. Lewis – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1995/lewis/facts/",
        },
      },
      {
        label: "1978年のまとめ",
        value: "ほかの動物の研究へ",
        note: "研究をまとめた発表が、ほかの動物でにた遺伝子をさがすきっかけになった。",
        source: {
          label: "NobelPrize.org「Press release（1995年10月9日）」",
          url: "https://www.nobelprize.org/prizes/medicine/1995/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "クリスティアーネ・ニュスライン＝フォルハルト（同じ年に受賞）", href: "/learn/nobel/nussleinvolhard" },
    { label: "エリック・ヴィーシャウス（同じ年に受賞）", href: "/learn/nobel/wieschaus" },
    { label: "トーマス・ハント・モーガン（ショウジョウバエの遺伝）", href: "/learn/nobel/morgan" },
    { label: "高校理科（生物・発生と遺伝子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1995年10月9日）」",
      url: "https://www.nobelprize.org/prizes/medicine/1995/press-release/",
    },
    {
      label: "NobelPrize.org「Edward B. Lewis – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1995/lewis/facts/",
    },
    {
      label: "NobelPrize.org「Edward B. Lewis – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1995/lewis/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
