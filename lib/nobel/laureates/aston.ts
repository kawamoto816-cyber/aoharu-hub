import type { NobelLaureate } from "../types";

// フランシス・ウィリアム・アストン（1922年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1922年の summary）で確かめた（2026-12-05）。
// ネオンの同位体の質量数（20と22）や、天然の同位体の総数は読んだページにないので書かない。
// 「212」は biographical の「自然にある同位体のうち、212以上を見つけた」による。

export const ASTON: NobelLaureate = {
  id: "aston",
  group: "world",
  name: "フランシス・アストン",
  reading: "ふらんしす・あすとん",
  nameEn: "Francis William Aston",
  year: 1922,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his discovery, by means of his mass spectrograph, of isotopes, in a large number of non-radioactive elements, and for his enunciation of the whole-number rule",
  motivationJa:
    "質量分析器を使って、放射能をもたない多くの元素にも同位体があることを発見し、「整数則」を示したことに対して（単独受賞）",
  living: false,
  hitokoto:
    "原子をビームにして電気と磁石の力で曲げ、重さのちがいで分ける「質量分析器」をつくった人。この装置で、212以上の同位体を見つけた。",
  photo: {
    src: "/media/nobel/aston.jpg",
    width: 280,
    height: 396,
    alt: "口ひげの男性の白黒の肖像写真",
    caption: "フランシス・アストン（1922年）",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不明",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Francis_William_Aston.jpg",
    },
  },
  data: [
    ["生まれ", "1877年9月1日、イギリスのバーミンガム近くのハーボーン"],
    ["亡くなった日", "1945年11月20日、イギリスのケンブリッジ"],
    ["受賞", "1922年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "ケンブリッジ大学"],
    ["学び", "バーミンガムのメイソン・カレッジ（のちのバーミンガム大学）"],
    [
      "しごと",
      "ビール工場の研究室、1909年 ケンブリッジのキャベンディッシュ研究所（J・J・トムソンの助手）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "放射能を出す元素には、重さのちがう仲間（同位体）があるとわかってきた。では、放射能を出さないふつうの元素にも、同位体はあるのだろうか。",
      fig: "aston-question",
    },
    {
      title: "どう考えたか",
      body: "アストンは、1919年に「質量分析器」をつくった。原子をビームにして、電気と磁石の力の中を通す。すると、軽い原子ほど大きく曲がり、重さごとに分かれる。",
      fig: "aston-spectrograph",
    },
    {
      title: "どう確かめられたか",
      body: "まず、ネオンに2つの同位体があることを示した。その後の測定で、自然にある同位体を212以上見つけた。そして、同位体の重さはほとんど整数になるという「整数則」を示した。",
      fig: "aston-whole",
    },
  ],
  stories: [
    {
      title: "ビール工場から物理学へ",
      body: "大学で化学を学んだあと、3年間ビール工場の研究室ではたらいた。そのあと物理学にひかれ、新しい真空ポンプなどを考えた。",
    },
    {
      title: "戦争中は飛行機の研究",
      body: "第一次世界大戦中（1914〜1918年）は、ファーンボローの王立航空研究所で、飛行機の布や塗料が空気でどう変わるかを調べた。",
    },
    {
      title: "スポーツと音楽",
      body: "スキー、ロッククライミング、テニス、水泳が得意なスポーツマンだった。ピアノ、バイオリン、チェロもひいた。",
    },
  ],
  impact: {
    lead: "質量分析器は、原子の重さを正確にはかる道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "見つけた同位体",
        value: "212以上",
        note: "自然にある同位体のうち、アストンの測定で見つかった数。",
        source: {
          label: "NobelPrize.org「Francis W. Aston – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1922/aston/biographical/",
        },
      },
      {
        label: "質量分析器",
        value: "1919年",
        note: "同位体を見分けるためにつくった。",
        source: {
          label: "NobelPrize.org「Francis W. Aston – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1922/aston/facts/",
        },
      },
    ],
    moneyNote:
      "質量分析器の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（化学・原子の構造）", href: "/learn/ko-rika" },
    { label: "ソディ（同位体という考え）", href: "/learn/nobel/soddy" },
    { label: "J・J・トムソン（電子の発見）", href: "/learn/nobel/jjthomson" },
    { label: "田中耕一（質量分析）", href: "/learn/nobel/tanaka" },
    { label: "ユーリー（重水素）", href: "/learn/nobel/urey" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1922」",
      url: "https://www.nobelprize.org/prizes/chemistry/1922/summary/",
    },
    {
      label: "NobelPrize.org「Francis W. Aston – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1922/aston/facts/",
    },
    {
      label: "NobelPrize.org「Francis W. Aston – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1922/aston/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
