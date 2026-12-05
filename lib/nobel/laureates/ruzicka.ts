import type { NobelLaureate } from "../types";

// レオポルト・ルジチカ（1939年 化学賞、ブーテナントと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1939年の summary）で確かめた（2026-12-05）。
// 亡くなった場所は facts だけなので書かない。
// 写真は ETH チューリッヒ図書館の肖像（Fr. Schmelhaus 撮影、1935年、CC BY-SA 3.0）。

export const RUZICKA: NobelLaureate = {
  id: "ruzicka",
  group: "world",
  name: "レオポルト・ルジチカ",
  reading: "れおぽると・るじちか",
  nameEn: "Leopold Ruzicka",
  year: 1939,
  field: "chemistry",
  share: 1 / 2,
  motivationEn: "for his work on polymethylenes and higher terpenes",
  motivationJa:
    "ポリメチレンと高級テルペンについての研究に対して（ブーテナントと半分ずつ）",
  living: false,
  hitokoto:
    "香水に使われるムスクの香りの分子（ムスコン・シベトン）の形を明らかにした人。テルペンという物質のなかまが、同じ部品「イソプレン」でできていると考えた。",
  photo: {
    src: "/media/nobel/ruzicka.jpg",
    width: 384,
    height: 539,
    alt: "丸いめがねをかけた男性の白黒の肖像写真",
    caption: "レオポルト・ルジチカ（1935年）",
    credit: {
      via: "Wikimedia Commons（ETHチューリッヒ図書館）",
      author: "Fr. Schmelhaus",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Leopold_Ruzicka_ETH-Bib_Portr_00239.jpg",
    },
  },
  data: [
    [
      "生まれ",
      "1887年9月13日、オーストリア＝ハンガリーのヴコヴァル（いまのクロアチア）",
    ],
    ["亡くなった日", "1976年9月26日"],
    ["受賞", "1939年 ノーベル化学賞（ブーテナントと半分ずつ）"],
    ["受賞のときの所属", "スイス連邦工科大学（チューリッヒ）"],
    ["学び", "ドイツのカールスルーエ工科大学（シュタウディンガーのもと）"],
    [
      "しごと",
      "1926〜1929年 オランダのユトレヒト大学の教授、そのあとチューリッヒのスイス連邦工科大学へ",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "テルペンは、ゴムやテレビン油から、血の中のコレステロールまでふくむ、大きくていろいろな物質のなかまだ。これらはどんな部品でできているのだろうか。",
      fig: "ruzicka-question",
    },
    {
      title: "どう考えたか",
      body: "ルジチカは1920年代のなかごろ、これらの物質が「イソプレン」という同じ部品でできていると考えた。また、香水に使われる天然のムスクの香りの分子、シベトンとムスコンの形を明らかにした。",
      fig: "ruzicka-isoprene",
    },
    {
      title: "どう確かめられたか",
      body: "そのころ、ありえないと考えられていた、炭素が9個から30個以上つながった大きな環をもつ物質を、次々に作ってみせた。のちにはコレステロールから男性ホルモンを作れることも示した。",
      fig: "ruzicka-ring",
    },
  ],
  stories: [
    {
      title: "学校に化学の授業がなかった",
      body: "通った学校には化学の科目がなかった。それでも、自然の物質がどうできているかに興味をもち、化学を学ぶことにした。",
    },
    {
      title: "香料会社と研究",
      body: "ドイツやスイス・ジュネーブの香料会社と協力して研究を進めた。",
    },
    {
      title: "絵と高山植物",
      body: "古いオランダやフランドルの絵と、高山植物の園芸が趣味だった。",
    },
  ],
  impact: {
    lead: "香りの分子とテルペンの研究は、香料や薬の化学につながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "作った大きな環の物質",
        value: "炭素9個〜30個以上",
        note: "それまで、ありえないと考えられていた物質だった。",
        source: {
          label: "NobelPrize.org「Leopold Ruzicka – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1939/ruzicka/biographical/",
        },
      },
      {
        label: "学会の名誉会員",
        value: "24",
        note: "名誉博士の学位も8つ受けた。",
        source: {
          label: "NobelPrize.org「Leopold Ruzicka – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1939/ruzicka/biographical/",
        },
      },
    ],
    moneyNote:
      "香りの分子とテルペンの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
    { label: "ヴィンダウス（ステロール）", href: "/learn/nobel/windaus" },
    { label: "ヴィーラント（胆汁酸）", href: "/learn/nobel/wieland" },
    { label: "クーン（同じころの化学賞）", href: "/learn/nobel/kuhn" },
    { label: "ブーテナント（同じ年の受賞）", href: "/learn/nobel/butenandt" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1939」",
      url: "https://www.nobelprize.org/prizes/chemistry/1939/summary/",
    },
    {
      label: "NobelPrize.org「Leopold Ruzicka – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1939/ruzicka/facts/",
    },
    {
      label: "NobelPrize.org「Leopold Ruzicka – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1939/ruzicka/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
