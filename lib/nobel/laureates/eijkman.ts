import type { NobelLaureate } from "../types";

// クリスティアーン・エイクマン（1929年 生理学・医学賞、ホプキンズと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1929年の summary）で確かめた（2026-12-05）。
// 米の「外がわ」は、facts が husk（もみがら）、biographical が silver skin（果皮）と書き方がちがうので、「米の外がわ」と書く。
// 「玄米で治った」は読んだページにないので書かない。ニワトリの実験の年も読んだページにないので書かない（1897年は結論の年）。

export const EIJKMAN: NobelLaureate = {
  id: "eijkman",
  group: "world",
  name: "クリスティアーン・エイクマン",
  reading: "くりすてぃあーん・えいくまん",
  nameEn: "Christiaan Eijkman",
  year: 1929,
  field: "medicine",
  share: 1 / 2,
  motivationEn: "for his discovery of the antineuritic vitamin",
  motivationJa:
    "神経の病気をふせぐビタミンの発見に対して（ホプキンズと半分ずつ）",
  living: false,
  hitokoto:
    "脚気という病気を調べるうちに、米の外がわに病気をふせぐ物質があることに気づいた人。この発見から「ビタミン」という考えが生まれた。",
  photo: {
    src: "/media/nobel/eijkman.jpg",
    width: 280,
    height: 396,
    alt: "ひげの男性の白黒の肖像写真",
    caption: "クリスティアーン・エイクマン（1929年）",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不明",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Eijkman.jpg",
    },
  },
  data: [
    ["生まれ", "1858年8月11日、オランダのナイケルク"],
    ["亡くなった日", "1930年11月5日、オランダのユトレヒト"],
    ["受賞", "1929年 ノーベル生理学・医学賞（ホプキンズと半分ずつ）"],
    ["受賞のときの所属", "ユトレヒト大学"],
    ["学び", "アムステルダム大学の軍医学校（1883年 博士）"],
    [
      "しごと",
      "1883年 オランダ領東インド（いまのインドネシア）で軍医、1888〜1896年 バタヴィアの医学研究所の所長、1898年 ユトレヒト大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "脚気は、筋肉がやせたり、まひしたりする病気だ。アジアのオランダ領で、エイクマンはこの病気の原因を見つける仕事をまかされた。",
      fig: "eijkman-question",
    },
    {
      title: "どう考えたか",
      body: "エイクマンは、たまたま、精米した米をあたえたニワトリに、脚気ににた症状が出ることに気づいた。食べものに原因があるのではないかと考え、研究を進めた。",
      fig: "eijkman-hen",
    },
    {
      title: "どう確かめられたか",
      body: "研究を重ね、1897年、米の外がわの部分に、この病気をふせぐ物質があるという結論にたどりついた。主食に大切な物質が足りないことが原因だった。この物質は、のちに「ビタミンB1」と名づけられた。",
      fig: "eijkman-husk",
    },
  ],
  stories: [
    {
      title: "ビタミンという考えの始まり",
      body: "エイクマンの発見は、「ビタミン」という考えにつながった。生きるために欠かせない、こうした物質は「ビタミン」とよばれるようになった。",
    },
    {
      title: "熱帯でも血は変わらない",
      body: "熱帯にくらすヨーロッパの人の血液を調べ、赤血球の数などは熱帯でも変わらないことを示した。",
    },
    {
      title: "水のよごれを調べる方法",
      body: "ユトレヒトでは、大腸菌を手がかりに水がよごれているかを調べる方法を考えた。結核をふせぐ会をつくるなど、人びとの健康を守る活動にも力をつくした。",
    },
  ],
  impact: {
    lead: "脚気の原因の研究は、ビタミンという考えを生み出す出発点になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "米の外がわの物質の結論",
        value: "1897年",
        note: "病気をふせぐ物質が米の外がわにあると結論した。",
        source: {
          label: "NobelPrize.org「Christiaan Eijkman – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1929/eijkman/facts/",
        },
      },
      {
        label: "バタヴィアの研究所の初代所長",
        value: "1888〜1896年",
        note: "オランダ領東インドのバタヴィアにあった医学研究所。",
        source: {
          label: "NobelPrize.org「Christiaan Eijkman – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1929/eijkman/biographical/",
        },
      },
    ],
    moneyNote:
      "脚気の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（消化と栄養）", href: "/learn/chu-rika" },
    { label: "コッホ（細菌学）", href: "/learn/nobel/koch" },
    { label: "ホプキンズ（ビタミン）", href: "/learn/nobel/hopkins" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1929」",
      url: "https://www.nobelprize.org/prizes/medicine/1929/summary/",
    },
    {
      label: "NobelPrize.org「Christiaan Eijkman – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1929/eijkman/facts/",
    },
    {
      label: "NobelPrize.org「Christiaan Eijkman – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1929/eijkman/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
