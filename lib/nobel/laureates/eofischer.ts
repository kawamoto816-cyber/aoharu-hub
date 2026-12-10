import type { NobelLaureate } from "../types";

// エルンスト・オットー・フィッシャー（1973年 化学賞）。「世界の受賞者」。
// 1902年 化学賞のエミール・フィッシャー（efischer）とは別の人。
// 事実は nobelprize.org（1973年 化学賞の summary、facts、biographical）で確かめた（2026-12-11）。
// 研究の説明は facts のことばだけ。戦争中のことは書かない。

export const EOFISCHER: NobelLaureate = {
  id: "eofischer",
  group: "world",
  name: "エルンスト・オットー・フィッシャー",
  reading: "えるんすと・おっとー・ふぃっしゃー",
  nameEn: "Ernst Otto Fischer",
  year: 1973,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for their pioneering work, performed independently, on the chemistry of the organometallic, so called sandwich compounds",
  motivationJa:
    "「サンドイッチ化合物」とよばれる、金属と炭素の化合物（有機金属化合物）の化学を、それぞれ別に切りひらいたことに対して（ウィルキンソンと2人で受賞）",
  living: false,
  hitokoto:
    "2つの輪の形の炭素の化合物が、1つの金属原子を両側からはさむ「サンドイッチ」の形の化合物を、1952年にウィルキンソンとは別に見つけた化学者。",
  data: [
    ["生まれ", "1918年11月10日、ドイツのミュンヘン"],
    ["亡くなった日", "2007年7月23日、ミュンヘン"],
    ["受賞", "1973年 ノーベル化学賞（ジェフリー・ウィルキンソンと2分の1ずつ）"],
    ["受賞のときの所属", "ミュンヘン工科大学"],
    [
      "学び",
      "ミュンヘン工科大学で化学を学び、1949年 卒業。1952年 博士（ヒーバーのもと）",
    ],
    [
      "しごと",
      "1955年 ミュンヘン工科大学の講師、1957年 ミュンヘン大学の教授、1964年 ミュンヘン工科大学の無機化学の教授（ヒーバーのあとをつぐ）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "身のまわりのものはみな、原子が結びついた分子でできている。自然には数えきれない分子があり、化学者は、自然にはない分子を実験室でつくることもできる。では、炭素の化合物と金属原子は、どんなふうに結びつくことができるのだろうか。",
      fig: "eofischer-question",
    },
    {
      title: "どう考えたか",
      body: "1952年、フィッシャーは、イギリスのウィルキンソンとは別々に、炭素の化合物と金属原子でできた、新しい種類の化合物を見つけた。",
      fig: "eofischer-new",
    },
    {
      title: "どう確かめられたか",
      body: "この化合物は「サンドイッチ」の形をしていて、自然にはない。輪の形をした2つの炭素の化合物が、1つの金属原子を両側からはさんでいる。",
      fig: "eofischer-sandwich",
    },
  ],
  stories: [
    {
      title: "物理学者の父",
      body: "ミュンヘンの近くのゾルンで生まれた。父は、ミュンヘン工科大学の物理学の教授だった。",
    },
    {
      title: "先生のあとをつぐ",
      body: "大学ではヒーバー先生のもとで無機化学の助手をつとめ、博士になった。1964年には、ヒーバー先生のあとをついで、ミュンヘン工科大学の無機化学の教授になった。",
    },
    {
      title: "世界での講演",
      body: "アメリカの大学で客員教授をつとめたほか、オーストラリア、ブラジル、イスラエルなど、世界の多くの国で講演をした。",
    },
  ],
  impact: {
    lead: "金属と炭素がつくるサンドイッチの形の化合物は、有機金属化学という分野を大きく広げました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "サンドイッチ化合物",
        value: "1952年",
        note: "ウィルキンソンとは別々に、炭素の化合物と金属原子でできた新しい化合物を見つけた。",
        source: {
          label: "NobelPrize.org「Ernst Otto Fischer – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1973/fischer/facts/",
        },
      },
      {
        label: "賞の分け方",
        value: "2分の1",
        note: "1973年の化学賞を、ウィルキンソンと半分ずつ分け合った。",
        source: {
          label: "NobelPrize.org「The Nobel Prize in Chemistry 1973」",
          url: "https://www.nobelprize.org/prizes/chemistry/1973/summary/",
        },
      },
    ],
    moneyNote:
      "サンドイッチ化合物の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "ジェフリー・ウィルキンソン（1973年に一緒に受賞）",
      href: "/learn/nobel/wilkinson",
    },
    {
      label: "アルフレート・ヴェルナー（金属のまわりの原子のならび方）",
      href: "/learn/nobel/werner",
    },
    { label: "中学理科（原子と分子）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・化学結合）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1973」",
      url: "https://www.nobelprize.org/prizes/chemistry/1973/summary/",
    },
    {
      label: "NobelPrize.org「Ernst Otto Fischer – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1973/fischer/facts/",
    },
    {
      label: "NobelPrize.org「Ernst Otto Fischer – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1973/fischer/biographical/",
    },
  ],
  checkedAt: "2026-12-11",
};
