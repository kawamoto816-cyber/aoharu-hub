import type { NobelLaureate } from "../types";

// シドニー・ブレナー（2002年 生理学・医学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2002年 生理学・医学賞の press release、シドニー・ブレナーの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const BRENNER: NobelLaureate = {
  id: "brenner",
  group: "world",
  name: "シドニー・ブレナー",
  reading: "しどにー・ぶれなー",
  nameEn: "Sydney Brenner",
  year: 2002,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning genetic regulation of organ development and programmed cell death",
  motivationJa:
    "器官ができるしくみと、プログラム細胞死の遺伝子による調節を発見したことに対して（ロバート・ホロビッツ、ジョン・サルストンと3人で受賞）",
  living: false,
  hitokoto:
    "体がすきとおった小さな線虫を、生き物の研究の「モデル」にすることを考えた南アフリカ生まれの科学者。子どものころから図書館の本で学んだ。",
  data: [
    ["生まれ", "1927年1月13日、南アフリカのジャーミストン"],
    ["亡くなった日", "2019年4月5日、シンガポール"],
    ["受賞", "2002年 ノーベル生理学・医学賞（ホロビッツ、サルストンと3分の1ずつ）"],
    ["受賞のときの所属", "分子科学研究所（アメリカのバークレー）"],
    ["学び", "1942年からウィットウォーターズランド大学、1951年 医学の学位、1952年からオックスフォード大学で博士"],
    ["しごと", "1956年からケンブリッジのMRC分子生物学研究所（のちに所長）、1995年に分子科学研究所をつくる"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "わたしたちの体では、1日に1兆個をこえる細胞がつくられ、同じくらいの数の細胞が、決められたしくみで死んでいく（プログラム細胞死）。でも、それを決める遺伝子はわかっていなかった。",
      fig: "worm-cells",
    },
    {
      title: "どう考えたか",
      body: "ブレナーは、体がすきとおった長さ約1ミリの線虫（C. エレガンス）を研究に使うことを考え、1974年に遺伝子の変異をつくる方法を示した。1976年、サルストンは、線虫の細胞が分かれていく道すじをすべてたどった。線虫では1090個の細胞がつくられ、ちょうど131個がプログラム細胞死でとりのぞかれる。",
      fig: "worm-lineage",
    },
    {
      title: "どう確かめられたか",
      body: "1986年、ホロビッツは、細胞死を決める最初の「死の遺伝子」を見つけた。人にも同じような遺伝子がある。ノーベル財団の発表は、この発見が多くの病気のしくみに新しい光を当て、がんの治療などの研究にもつながると書いている。",
      fig: "death-genes",
    },
  ],
  stories: [
    {
      title: "町の図書館",
      body: "ジャーミストンの町の図書館を見つけ、早くから本を読めるようになった。",
    },
    {
      title: "「シドニーの線虫」",
      body: "まわりから「シドニーの線虫」とからかわれたが、線虫はのちにすばらしい研究のモデルになった。",
    },
  ],
  impact: {
    lead: "線虫を使った研究は、体ができるしくみと細胞死の理解を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "線虫の研究",
        value: "1974年",
        note: "線虫で遺伝子の変異をつくる方法を示した。",
        source: {
          label: "NobelPrize.org「Press release（2002年10月7日）」",
          url: "https://www.nobelprize.org/prizes/medicine/2002/press-release/",
        },
      },
    ],
    moneyNote:
      "医学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ロバート・ホロビッツ（同じ年に受賞）", href: "/learn/nobel/horvitz" },
    { label: "ジョン・サルストン（同じ年に受賞）", href: "/learn/nobel/sulston" },
    { label: "中学理科（細胞分裂と生物の成長）", href: "/learn/chu-rika" },
    { label: "マックス・ペルーツ（MRC分子生物学研究所）", href: "/learn/nobel/perutz" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2002年10月7日）」",
      url: "https://www.nobelprize.org/prizes/medicine/2002/press-release/",
    },
    {
      label: "NobelPrize.org「Sydney Brenner – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/2002/brenner/facts/",
    },
    {
      label: "NobelPrize.org「Sydney Brenner – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/2002/brenner/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
