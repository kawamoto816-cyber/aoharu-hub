import type { NobelLaureate } from "../types";

// ウィリアム・フィリップス（1997年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1997年 物理学賞の press release、ウィリアム・フィリップスの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const WDPHILLIPS: NobelLaureate = {
  id: "wdphillips",
  group: "world",
  name: "ウィリアム・フィリップス",
  reading: "うぃりあむ・ふぃりっぷす",
  nameEn: "William D. Phillips",
  year: 1997,
  field: "physics",
  share: 1 / 3,
  motivationEn:
    "for development of methods to cool and trap atoms with laser light",
  motivationJa:
    "レーザーの光で原子を冷やしてとじこめる方法を開発したことに対して（スティーブン・チュー、クロード・コーエン＝タヌージと3人で受賞）",
  living: true,
  hitokoto:
    "レーザーで、それまで考えられていたよりも低い温度まで原子を冷やせることを見つけた物理学者。",
  data: [
    ["生まれ", "1948年11月5日、アメリカのペンシルベニア州ウィルクスバリ"],
    ["受賞", "1997年 ノーベル物理学賞（チュー、コーエン＝タヌージと3分の1ずつ）"],
    ["受賞のときの所属", "アメリカ国立標準技術研究所（メリーランド州ゲイサーズバーグ）"],
    ["学び", "1966〜70年 ジュニアータ大学、1976年 マサチューセッツ工科大学で物理学の博士"],
    ["しごと", "1978年からアメリカ国立標準局（のちの国立標準技術研究所）"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ふつうの温度の空気の中では、原子は時速約4000キロメートルというとても速さで動きまわっている。原子をくわしく調べるには、動きをおそくする、つまりとても冷やす必要があった。",
      fig: "cool-fast",
    },
    {
      title: "どう考えたか",
      body: "1988年、フィリップスは、レーザーで冷やした原子の温度をはかり、絶対零度より100万分の40度（40マイクロケルビン）という、それまで考えられていたよりも低い温度になっていることを見つけた。",
      fig: "cool-laser",
    },
    {
      title: "どう確かめられたか",
      body: "こうして原子は、絶対零度より100万分の1度ほどまで冷やされた。ノーベル財団の発表は、宇宙の航行などに使うさらに正確な原子時計や、重力をとても正確にはかる装置などに役立つと書いている。",
      fig: "cool-use",
    },
  ],
  stories: [
    {
      title: "顕微鏡と外遊び",
      body: "子どものころ、顕微鏡で遊び、つりや野球も大すきだった。",
    },
    {
      title: "趣味でお金をもらう",
      body: "高校生の夏、デラウェア大学で研究を手伝い、趣味の研究をしてお金をもらえることを知った。",
    },
    {
      title: "ポップコーンとファインマン",
      body: "大学のころ、夜にポップコーンを食べながら、ファインマンの物理の講義の映画を見た。",
    },
  ],
  impact: {
    lead: "レーザーで原子を冷やす方法は、原子をくわしく調べる新しい道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "レーザー冷却",
        value: "1980年代",
        note: "レーザーの光で原子を冷やし、とじこめる方法を開発した。",
        source: {
          label: "NobelPrize.org「William D. Phillips – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1997/phillips/facts/",
        },
      },
      {
        label: "40マイクロケルビン",
        value: "1988年",
        note: "それまで考えられていたより低い温度まで原子が冷えていることを見つけた。",
        source: {
          label: "NobelPrize.org「Press release（1997年10月15日）」",
          url: "https://www.nobelprize.org/prizes/physics/1997/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "スティーブン・チュー（同じ年に受賞）", href: "/learn/nobel/schu" },
    { label: "クロード・コーエン＝タヌージ（同じ年に受賞）", href: "/learn/nobel/cohentannoudji" },
    { label: "リチャード・ファインマン（講義の映画を見た）", href: "/learn/nobel/feynman" },
    { label: "高校理科（物理・原子と光）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1997年10月15日）」",
      url: "https://www.nobelprize.org/prizes/physics/1997/press-release/",
    },
    {
      label: "NobelPrize.org「William D. Phillips – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1997/phillips/facts/",
    },
    {
      label: "NobelPrize.org「William D. Phillips – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1997/phillips/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
