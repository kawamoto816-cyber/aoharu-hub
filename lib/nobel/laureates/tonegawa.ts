import type { NobelLaureate } from "../types";

// 利根川進（1987年 生理学・医学賞・単独受賞）。2026年7月11日に亡くなった（理化学研究所の発表）。
// 事実は nobelprize.org と理化学研究所の発表で確かめた（2026-12-03）。私生活にはふれない。

export const TONEGAWA: NobelLaureate = {
  id: "tonegawa",
  name: "利根川進",
  reading: "とねがわ すすむ",
  nameEn: "Susumu Tonegawa",
  year: 1987,
  field: "medicine",
  share: 1,
  motivationEn:
    "for his discovery of the genetic principle for generation of antibody diversity",
  motivationJa:
    "抗体がこれほど多くの種類を作り出せる、遺伝子のしくみを発見した功績",
  living: false,
  hitokoto:
    "体はなぜ、数の限られた遺伝子から、何億種類もの抗体を作れるのか。その答えが「遺伝子の部品の組みかえ」だと示した人。のちに記憶のしくみの研究にも取り組んだ。",
  data: [
    ["生まれ", "1939年9月5日、名古屋"],
    ["亡くなった日", "2026年7月11日（86歳）"],
    ["受賞", "1987年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "マサチューセッツ工科大学（MIT、アメリカ）"],
    [
      "研究の場所",
      "1971年 バーゼル免疫学研究所（スイス）の主任研究員、1981年 MIT 生物学部の教授",
    ],
    ["発見の論文", "1976年"],
    [
      "その後",
      "記憶と学習の研究に進み、MIT の研究所の所長をつとめた。2009〜2017年 理化学研究所 脳科学総合研究センターのセンター長",
    ],
    [
      "そのほかの賞",
      "1983年 文化功労者、1984年 文化勲章、1987年 ラスカー賞（基礎医学）など",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "体に入ってきた細菌やウイルスにくっついて退治する「抗体」は、何億種類もある。ところが、人の遺伝子の数はそれよりずっと少ない。少ない遺伝子から、どうやってこれほど多くの種類の抗体を作っているのかは、なぞだった。",
      fig: "tonegawa-question",
    },
    {
      title: "どう考えたか",
      body: "利根川は、抗体の遺伝子が、はじめから1つのまとまりとして決まっているのではなく、いくつかの部品に分かれていて、細胞が育つあいだに組みかえられるのではないかと調べた。",
      fig: "tonegawa-parts",
    },
    {
      title: "どう確かめられたか",
      body: "1976年の研究で、ネズミの胎児の細胞と、抗体を作るようになった細胞とで、抗体の遺伝子の並び方がちがうことを示した。抗体を作る細胞（B細胞）が育つとき、部品をいくつかずつ選んで組み合わせるので、少ない遺伝子から非常に多くの組み合わせが生まれる。ノーベル財団は、ワクチンや臓器移植、自己免疫の病気の理解にも役立つと発表した。",
      fig: "tonegawa-compare",
    },
  ],
  stories: [
    {
      title: "車の組み立てにたとえると",
      body: "ノーベル財団の解説によると、利根川はこのしくみを、自動車の会社が同じ部品の組み合わせで、ちがう車種を作ることにたとえた。部品は少なくても、組み合わせの数で種類はいくらでも増える。",
    },
    {
      title: "日本ではなく、海外の研究所で",
      body: "受賞のもとになった研究をしたのは、スイスのバーゼル免疫学研究所にいたころ。受賞のときの所属はアメリカのMITで、日本人の受賞者でも、研究の場所が海外という人がいる。",
    },
    {
      title: "免疫から脳へ",
      body: "受賞のあと、利根川は記憶と学習のしくみの研究に進んだ。理化学研究所は、記憶のもとになる神経細胞の集まり（エングラム）の研究を切り開いたと紹介している。2009年から8年あまり、理化学研究所の脳科学総合研究センターのセンター長をつとめた。",
    },
  ],
  impact: {
    lead: "抗体がどう作られるかという理解は、免疫の研究の土台になりました。いまは、抗体そのものを薬として使う「抗体医薬品」などのバイオ医薬品が広く使われています（利根川の発見が、これらの薬を直接つくったわけではありません）。",
    items: [
      {
        label: "世界でよく売れている薬のうち",
        value: "上位100品目のうち45品目がバイオ医薬品（2019年）",
        note: "厚生労働省の資料にのっている、2019年の世界の売上高上位100品目の内訳。バイオ医薬品には抗体医薬品がふくまれる。抗体医薬品だけの数や金額は、この資料からは読み取れなかった。",
        source: {
          label: "厚生労働省「医薬品産業ビジョン2021 資料編」",
          url: "https://www.mhlw.go.jp/content/10800000/000831974.pdf",
        },
      },
    ],
    moneyNote:
      "利根川の発見そのものの経済効果を金額で示した公的な資料は、今回さがした範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されている数字だけをのせています。本人の写真は、出どころを確かめられるものが見つからなかったので、のせていません。",
  },
  related: [
    { label: "中学理科（遺伝・細胞）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・免疫）", href: "/learn/ko-rika" },
    {
      label: "本庶佑（免疫のブレーキで生理学・医学賞）",
      href: "/learn/nobel/honjo",
    },
    {
      label: "坂口志文（免疫をおさえる細胞で生理学・医学賞）",
      href: "/learn/nobel/sakaguchi",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Susumu Tonegawa – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1987/tonegawa/facts/",
    },
    {
      label:
        "NobelPrize.org「Press release: The Nobel Prize in Physiology or Medicine 1987」",
      url: "https://www.nobelprize.org/prizes/medicine/1987/press-release/",
    },
    {
      label:
        "NobelPrize.org「Speed read: Assembly instructions for antibodies」",
      url: "https://www.nobelprize.org/prizes/medicine/1987/speedread/",
    },
    {
      label:
        "理化学研究所 脳神経科学研究センター「利根川進先生 逝去のお知らせ」",
      url: "https://cbs.riken.jp/jp/news/2026/03.html",
    },
    {
      label:
        "理化学研究所「利根川 進 元脳科学総合研究センター長の訃報に接して」",
      url: "https://www.riken.jp/pr/news/2026/20260716_1/index.html",
    },
    {
      label: "厚生労働省「医薬品産業ビジョン2021 資料編」",
      url: "https://www.mhlw.go.jp/content/10800000/000831974.pdf",
    },
  ],
  checkedAt: "2026-12-04",
};
