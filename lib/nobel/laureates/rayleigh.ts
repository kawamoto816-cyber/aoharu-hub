import type { NobelLaureate } from "../types";

// レイリー卿（ジョン・ウィリアム・ストラット。1904年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1904年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。
// 空が青いわけ（レイリー散乱）は、読んだページに説明がない（研究分野の一覧に「光の散乱」とあるだけ）ので、くわしく書かない。
// 窒素の重さの差は授賞式スピーチの「少なくとも0.5%」。授賞式に出たかは書かない。写真は Wellcome Collection（CC BY 4.0）。

export const RAYLEIGH: NobelLaureate = {
  id: "rayleigh",
  group: "world",
  name: "レイリー",
  reading: "れいりー",
  nameEn: "Lord Rayleigh (John William Strutt)",
  year: 1904,
  field: "physics",
  share: 1,
  motivationEn:
    "for his investigations of the densities of the most important gases and for his discovery of argon in connection with these studies",
  motivationJa:
    "おもな気体の密度（重さ）をくわしく調べ、その研究の中でアルゴンを見つけたことをたたえて（単独受賞）",
  living: false,
  hitokoto:
    "気体の重さをとことん正確にはかり、空気の窒素がほんの少し重いことに気づいた人。そのわずかなちがいから、空気の中にかくれていたアルゴンが見つかった。",
  photo: {
    src: "/media/nobel/rayleigh.jpg",
    width: 700,
    height: 920,
    alt: "口ひげとほおひげのある男性の、セピア色の肖像",
    caption: "レイリー（写真をもとにした版画）",
    credit: {
      via: "Wikimedia Commons",
      author: "Wellcome Collection",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:John_William_Strutt,_3rd_Baron_Rayleigh._Photogravure_by_Walker_%26_Wellcome_V0027061.jpg",
    },
  },
  data: [
    ["生まれ", "1842年11月12日、イングランドのエセックス州"],
    ["亡くなった日", "1919年6月30日、エセックス州のウィザム"],
    ["受賞", "1904年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "イギリス王立研究所（ロンドン）"],
    [
      "学び",
      "1861年 ケンブリッジ大学のトリニティ・カレッジで数学。1865年 数学の試験で首席",
    ],
    [
      "しごと",
      "1879年 マクスウェルのあとをついでキャベンディッシュ研究所の所長、1887年 王立研究所の教授、1905年 王立協会の会長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "レイリーは、おもな気体の密度（同じ体積あたりの重さ）を、できるかぎり正確にはかろうとした。すると、空気からとり出した窒素は、化合物からつくった窒素より、なぜかいつも重かった。",
      fig: "rayleigh-weigh",
    },
    {
      title: "どう考えたか",
      body: "授賞式のスピーチによると、そのちがいは少なくとも0.5%。はかり方の誤差は、そのちがいの50分の1ほどしかなかった。レイリーは、空気の窒素は窒素だけではなく、もっと重い、まだ知られていない気体がまじっているのではないかと考えた。",
      fig: "rayleigh-mix",
    },
    {
      title: "どう確かめられたか",
      body: "1894年、レイリーはラムゼーとともに、その気体をとり出し、性質を調べた。これが「アルゴン」で、空気のおよそ1%をしめていた。スピーチは、この発見がラムゼーによるヘリウムなどの発見につながったとのべている。",
      fig: "rayleigh-timeline",
    },
  ],
  stories: [
    {
      title: "同じ年にラムゼーも",
      body: "いっしょにアルゴンを見つけたラムゼーは、同じ1904年にノーベル化学賞を受けた。",
    },
    {
      title: "マクスウェルのあとを",
      body: "1879年、レイリーは電磁気学で知られるマクスウェルのあとをついで、ケンブリッジのキャベンディッシュ研究所の所長になった。",
    },
    {
      title: "音の本",
      body: "1877〜1878年に、2巻の本『音の理論』を出した。研究は、音や波、色の見え方、電気と磁気、光の散乱、液体の流れなど、とても広かった。",
    },
    {
      title: "男爵の科学者",
      body: "レイリーは、父のあとをついで男爵になった。1876年には領地の管理を弟にまかせて、研究に打ちこめるようにした。",
    },
  ],
  impact: {
    lead: "わずかな重さのちがいを見のがさなかったことが、新しい元素の発見につながりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "窒素の重さの差",
        value: "少なくとも0.5%",
        note: "空気からとった窒素は、化合物からつくった窒素より重く、はかり方の誤差はその差の50分の1ほどだった。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1904年 物理学賞）",
          url: "https://www.nobelprize.org/prizes/physics/1904/ceremony-speech/",
        },
      },
      {
        label: "アルゴン",
        value: "空気の約1%",
        note: "スピーチは、アルゴンが空気のおよそ1%をしめる成分だとのべている。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1904年 物理学賞）",
          url: "https://www.nobelprize.org/prizes/physics/1904/ceremony-speech/",
        },
      },
    ],
    moneyNote:
      "気体の精密な測定の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（気体の性質）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・物質の量）", href: "/learn/ko-rika" },
    { label: "ラムゼー（貴ガスの発見）", href: "/learn/nobel/ramsay" },
    { label: "J.J.トムソン（電子の発見）", href: "/learn/nobel/jjthomson" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1904」",
      url: "https://www.nobelprize.org/prizes/physics/1904/summary/",
    },
    {
      label: "NobelPrize.org「Lord Rayleigh – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1904/strutt/facts/",
    },
    {
      label: "NobelPrize.org「Lord Rayleigh – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1904/strutt/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1904年 物理学賞）",
      url: "https://www.nobelprize.org/prizes/physics/1904/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};
