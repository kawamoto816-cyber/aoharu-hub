import type { NobelLaureate } from "../types";

// アーロン・クルーグ（1982年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1982年 化学賞の press release、クルーグの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// facts に亡くなった場所の記載がないので、日だけを書く。

export const KLUG: NobelLaureate = {
  id: "klug",
  group: "world",
  name: "アーロン・クルーグ",
  reading: "あーろん・くるーぐ",
  nameEn: "Aaron Klug",
  year: 1982,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his development of crystallographic electron microscopy and his structural elucidation of biologically important nucleic acid-protein complexes",
  motivationJa:
    "結晶学の考えを使った電子顕微鏡の方法をつくり、生き物にとって大切な、核酸とタンパク質が組み合わさったもののつくりを明らかにしたことに対して（単独受賞）",
  living: false,
  hitokoto:
    "電子顕微鏡の写真をいくつかの向きから組み合わせて、ウイルスや染色体のつくりを立体で明らかにした人。",
  data: [
    ["生まれ", "1926年8月11日、リトアニアのゼルバス"],
    ["亡くなった日", "2018年11月20日"],
    ["受賞", "1982年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "MRC分子生物学研究所（イギリスのケンブリッジ）"],
    [
      "学び",
      "南アフリカのダーバン高校、ウィットウォーターズランド大学、ケープタウン大学で修士、ケンブリッジ大学で博士",
    ],
    [
      "しごと",
      "1953年の終わりからロンドンのバークベック・カレッジ、1962年からケンブリッジのMRC分子生物学研究所",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "X線を使った方法でものの形を調べるには、きちんとならんだ結晶が必要だ。でも、ウイルスや染色体の材料などは、結晶にすることができなかった。",
      fig: "klug-problem",
    },
    {
      title: "どう考えたか",
      body: "1960年代、クルーグは、X線で結晶を調べるときの考え方を、電子顕微鏡に組み合わせた。いくつかの向きからとった写真を組み合わせて、立体の形をつくりなおす方法だ。",
      fig: "klug-method",
    },
    {
      title: "どう確かめられたか",
      body: "この方法で、ウイルスや、染色体の材料（クロマチン）の中で、DNA とタンパク質がどう組み合わさっているかを調べた。たとえばタバコモザイクウイルスでは、核酸のひもとたくさんの同じタンパク質が、らせんをつくっている。",
      fig: "klug-virus",
    },
  ],
  stories: [
    {
      title: "ダーバンで育つ",
      body: "2歳のときに南アフリカにうつり、海と草原のあるダーバンで育った。",
    },
    {
      title: "1冊の本から",
      body: "細菌を研究した人たちの本を読んで、微生物学をめざして医学を学び始めた。のちに化学、物理学、数学へと学ぶものをうつした。",
    },
    {
      title: "フランクリンとウイルス研究",
      body: "1953〜54年ごろ、バークベック・カレッジでロザリンド・フランクリンに出会い、ウイルスの研究にくわわった。",
    },
  ],
  impact: {
    lead: "結晶にできないものも、電子顕微鏡で立体のつくりを調べられるようになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "結晶学の電子顕微鏡",
        value: "1960年代",
        note: "X線の結晶の調べ方と電子顕微鏡を組み合わせ、ウイルスや染色体の材料のつくりを調べた。",
        source: {
          label: "NobelPrize.org「Aaron Klug – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1982/klug/facts/",
        },
      },
      {
        label: "少ない電子で、色をつけずに",
        value: "立体の像",
        note: "ノーベル財団の発表は、この方法がとても少ない放射線の量で、重い金属でそめずに、よい像をえられると書いている。",
        source: {
          label: "NobelPrize.org「Press release（1982年10月18日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/1982/press-release/",
        },
      },
    ],
    moneyNote:
      "構造生物学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ワトソン、クリック、ウィルキンス（DNA の形）", href: "/learn/nobel/dna" },
    { label: "高校理科（生物・遺伝子とそのはたらき）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1982年10月18日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/1982/press-release/",
    },
    {
      label: "NobelPrize.org「Aaron Klug – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1982/klug/facts/",
    },
    {
      label: "NobelPrize.org「Aaron Klug – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1982/klug/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
