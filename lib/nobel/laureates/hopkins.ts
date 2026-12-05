import type { NobelLaureate } from "../types";

// フレデリック・ゴーランド・ホプキンズ（1929年 生理学・医学賞、エイクマンと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1929年の summary）で確かめた（2026-12-05）。
// ネズミと牛乳の実験は facts だけにあり、年は「1910年ごろ」とだけあるので、そのとおりに書く。
// トリプトファンの発見の年、「副栄養素」という言葉は読んだページにないので書かない。亡くなった場所は facts だけなので書かない。

export const HOPKINS: NobelLaureate = {
  id: "hopkins",
  group: "world",
  name: "フレデリック・ゴーランド・ホプキンズ",
  reading: "ふれでりっく・ごーらんど・ほぷきんず",
  nameEn: "Frederick Gowland Hopkins",
  year: 1929,
  field: "medicine",
  share: 1 / 2,
  motivationEn: "for his discovery of the growth-stimulating vitamins",
  motivationJa: "成長をうながすビタミンの発見に対して（エイクマンと半分ずつ）",
  living: false,
  hitokoto:
    "炭水化物・たんぱく質・脂肪だけでは体はそだたず、ほんの少しで足りる「ふしぎな物質」が必要だと示した人。のちに「ビタミン」とよばれた。",
  photo: {
    src: "/media/nobel/hopkins.jpg",
    width: 280,
    height: 396,
    alt: "ひげの男性の白黒の肖像写真",
    caption: "フレデリック・ゴーランド・ホプキンズ",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "John Palmer Clarke",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Frederick_Gowland_Hopkins_nobel.jpg",
    },
  },
  data: [
    ["生まれ", "1861年6月20日、イギリスのイーストボーン"],
    ["亡くなった日", "1947年5月16日（86歳）"],
    ["受賞", "1929年 ノーベル生理学・医学賞（エイクマンと半分ずつ）"],
    ["受賞のときの所属", "ケンブリッジ大学"],
    ["学び", "ロンドン大学（理学士）、ガイ病院の医学校（1894年 医学の学位）"],
    [
      "しごと",
      "1898年 ケンブリッジ大学へ、1914年 ケンブリッジ大学の生化学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "体には、炭水化物・たんぱく質・脂肪などの栄養素が必要だ。けれど、それだけでは足りず、ほかにも必要な物質があるのではないか、というしるしがあった。",
      fig: "hopkins-question",
    },
    {
      title: "どう考えたか",
      body: "ホプキンズは、若いネズミに、純粋な栄養素だけをあたえてみた。すると、ネズミは成長が止まってしまった。",
      fig: "hopkins-rats",
    },
    {
      title: "どう確かめられたか",
      body: "そこに、ほんの少しの牛乳をくわえると、ネズミはまた成長し始めた。1910年ごろ、まだ知られていない物質が、少しの量で生きるために必要だと報告した。この物質は、のちに「ビタミン」とよばれるようになった。",
      fig: "hopkins-milk",
    },
  ],
  stories: [
    {
      title: "17歳で働きはじめる",
      body: "17歳で学校をはなれ、保険会社の事務などで働いた。その後、化学を学び直し、医学の学位もとった。子どものころは、顕微鏡で海辺の生き物を観察したり、詩を書いたりしていた。",
    },
    {
      title: "生化学という学問を育てる",
      body: "1898年にケンブリッジ大学へまねかれたころ、生化学（生き物の体の中の化学）は、まだ独立した学問とみとめられていなかった。ホプキンズは、その分野を大きく育てた。",
    },
    {
      title: "アミノ酸と筋肉の研究",
      body: "アミノ酸の一つトリプトファンを取り出す方法を見つけた。また、筋肉がはたらくときにできる乳酸を研究し、のちのヒルやマイヤーホフの研究の土台をつくった。1921年にはグルタチオンという物質も取り出した。",
    },
  ],
  impact: {
    lead: "ビタミンの研究は、食べものと健康の関係を考える土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ビタミンの報告",
        value: "1910年ごろ",
        note: "少しの量で生きるために必要な物質があると報告した。",
        source: {
          label: "NobelPrize.org「Frederick Gowland Hopkins – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1929/hopkins/facts/",
        },
      },
      {
        label: "王立協会の会長",
        value: "1930〜1935年",
        note: "イギリスの科学者の団体の会長をつとめた。",
        source: {
          label: "NobelPrize.org「Frederick Gowland Hopkins – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1929/hopkins/biographical/",
        },
      },
    ],
    moneyNote:
      "ビタミンの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（消化と栄養）", href: "/learn/chu-rika" },
    { label: "エイクマン（脚気とビタミン）", href: "/learn/nobel/eijkman" },
    { label: "ヒル（筋肉の熱）", href: "/learn/nobel/hill" },
    { label: "ハーデン（発酵と補酵素）", href: "/learn/nobel/harden" },
    {
      label: "セント＝ジェルジ（ビタミンC）",
      href: "/learn/nobel/szentgyorgyi",
    },
    { label: "チェイン（ケンブリッジで学んだ）", href: "/learn/nobel/chain" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1929」",
      url: "https://www.nobelprize.org/prizes/medicine/1929/summary/",
    },
    {
      label: "NobelPrize.org「Frederick Gowland Hopkins – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1929/hopkins/facts/",
    },
    {
      label: "NobelPrize.org「Frederick Gowland Hopkins – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1929/hopkins/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
