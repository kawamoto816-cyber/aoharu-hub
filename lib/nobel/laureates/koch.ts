import type { NobelLaureate } from "../types";

// ロベルト・コッホ（1905年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1905年の summary、授賞式のスピーチ）で確かめた（2026-12-04）。
// 帝国保健局に入った年は、biographical が1880年、スピーチは1878年の発表の「すぐあと」。biographical の1880年と書く。
// コッホの4原則は、biographical が名前だけ、スピーチが2点だけ言いかえているので、くわしい4つの条件は書かない。
// 北里柴三郎は、biographical に「感染症研究所の同僚」として名前があるだけなので、そのとおりに書く。1908年の来日は読めたページにないので書かない。
// ゼラチンを使った培地は読めたページにないので、「じゃがいもや寒天」と書く。
// ノーベル財団の賞金の表（今回の表は一部の年だけ）に1905年を入れていないので、「賞金の重み」は出ない。

export const KOCH: NobelLaureate = {
  id: "koch",
  group: "world",
  name: "ロベルト・コッホ",
  reading: "ろべると・こっほ",
  nameEn: "Robert Koch",
  year: 1905,
  field: "medicine",
  share: 1,
  motivationEn:
    "for his investigations and discoveries in relation to tuberculosis",
  motivationJa: "結核についての研究と発見（単独受賞）",
  living: false,
  hitokoto:
    "細菌を染めて見る方法と、1種類だけを育てる方法をくふうし、結核やコレラの原因になる菌をつきとめた人。病気の原因を細菌から調べる「細菌学」の土台をつくった。",
  photo: {
    src: "/media/nobel/koch.jpg",
    width: 900,
    height: 1116,
    alt: "めがねをかけ、白いひげをたくわえた男性が、ほおづえをついている白黒の肖像",
    caption: "ロベルト・コッホ（1900年ごろ）",
    credit: {
      via: "Wikimedia Commons",
      author: "Wilhelm Fechner",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Robert_Koch.jpg",
    },
  },
  data: [
    ["生まれ", "1843年12月11日、ドイツのクラウスタール"],
    ["亡くなった日", "1910年5月27日、ドイツのバーデン=バーデン"],
    ["受賞", "1905年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "感染症研究所（ベルリン）"],
    ["学び", "1862年からゲッティンゲン大学で医学を学び、1866年に医学博士"],
    [
      "しごと",
      "町のお医者さん、1872年からヴォルシュタインの郡の医官。1880年 ベルリンの帝国保健局、1885年 ベルリン大学の衛生学の教授、1891年 新しい感染症研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "コッホがゲッティンゲン大学で教わった解剖学のヘンレ教授は、うつる病気（感染症）は、体に入りこんだ小さな生き物がおこすと考えていた。けれども、どの病気がどの生き物によるのかを、はっきり示す方法は、まだなかった。",
      fig: "koch-culture",
    },
    {
      title: "どう考えたか",
      body: "ドイツの小さな町ヴォルシュタインで医官をしていたコッホは、そこで実験を始めた。1876年、家畜の病気・炭疽（たんそ）の菌を、ネズミにうつしたり、体の外で育てたりして、この菌が病気の原因であることを示した。さらに、細菌を色で染めて見えやすくし、写真にとる方法をくふうした。ベルリンでは、じゃがいもや寒天などのかためた栄養の上で、細菌を1種類ずつ育てる方法（純粋培養）を広めた。",
      fig: "koch-steps",
    },
    {
      title: "どう確かめられたか",
      body: "1882年3月24日、コッホはベルリンの学会で、結核の原因となる菌を見つけたと発表した。菌を染める方法、1種類だけを育てる方法、そして育てた菌を動物にうつすと結核になることを示した。結核は、おもに病人のたんからうつると考えた。授賞式のスピーチは、コッホが結核の細菌学を明らかにし、医学の歴史に名前を書きこんだ、とたたえている。",
      fig: "koch-timeline",
    },
  ],
  stories: [
    {
      title: "コレラの菌も",
      body: "1883年、コッホはドイツのコレラ調査団をひきいてエジプトへ行き、コレラの原因の菌を見つけて、育てた菌を持ち帰った。インドでもコレラを調べた。のちに、コレラの流行をふせぐためのきまりは、1893年にドレスデンで各国にみとめられた。",
    },
    {
      title: "ツベルクリンの期待と失望",
      body: "1890年、コッホは結核の薬になるかもしれないとして「ツベルクリン」を発表した。けれども、なおす力は期待されたほどではなかった。そのかわり、ツベルクリンは結核にかかっているかを調べる「診断」に役立つものになった。",
    },
    {
      title: "北里柴三郎も同じ研究所に",
      body: "コッホが所長をつとめたベルリンの感染症研究所には、エールリヒやベーリング、そして日本の北里柴三郎などの研究者がいた。",
    },
    {
      title: "世界をめぐって病気を調べた",
      body: "コッホは晩年まで、南アフリカの牛の病気、インドやアフリカのマラリアやペスト、中央アフリカの眠り病などを、現地へ出かけて調べた。",
    },
  ],
  impact: {
    lead: "コッホの方法は、病気の原因の細菌をさがす研究の土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ひとりで、これほど多く",
        value: "基本となる発見の数々",
        note: "授賞式のスピーチは、ひとりの人がこれほど多くの基本的で先がけとなる発見をすることは、めったにない、とのべている。",
        source: {
          label:
            "NobelPrize.org「Award ceremony speech」（1905年 生理学・医学賞）",
          url: "https://www.nobelprize.org/prizes/medicine/1905/ceremony-speech/",
        },
      },
      {
        label: "結核の菌",
        value: "1882年に発見",
        note: "ノーベル財団のページは、コッホが1882年に結核の菌を見つけて記述したと書いている。",
        source: {
          label: "NobelPrize.org「Robert Koch – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1905/koch/facts/",
        },
      },
    ],
    moneyNote:
      "コッホの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（微生物のはたらき）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・免疫）", href: "/learn/ko-rika" },
    { label: "フレミング（ペニシリンの発見）", href: "/learn/nobel/fleming" },
    { label: "大村智（感染症の薬）", href: "/learn/nobel/omura" },
    { label: "エイクマン（脚気とビタミン）", href: "/learn/nobel/eijkman" },
    {
      label: "ワクスマン（結核にきくストレプトマイシン）",
      href: "/learn/nobel/waksman",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Robert Koch – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1905/koch/facts/",
    },
    {
      label: "NobelPrize.org「Robert Koch – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1905/koch/biographical/",
    },
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1905」",
      url: "https://www.nobelprize.org/prizes/medicine/1905/summary/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1905年 生理学・医学賞）",
      url: "https://www.nobelprize.org/prizes/medicine/1905/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-04",
};
