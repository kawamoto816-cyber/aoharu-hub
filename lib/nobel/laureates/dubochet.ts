import type { NobelLaureate } from "../types";

// ジャック・デュボシェ（2017年 化学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2017年 化学賞の press release、ジャック・デュボシェの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const DUBOCHET: NobelLaureate = {
  id: "dubochet",
  group: "world",
  name: "ジャック・デュボシェ",
  reading: "じゃっく・でゅぼしぇ",
  nameEn: "Jacques Dubochet",
  year: 2017,
  field: "chemistry",
  share: 1 / 3,
  motivationEn:
    "for developing cryo-electron microscopy for the high-resolution structure determination of biomolecules in solution",
  motivationJa:
    "液体の中の生体分子の形を高いこまかさで決める、クライオ電子顕微鏡の開発に対して（ヨアヒム・フランク、リチャード・ヘンダーソンと3人で受賞）",
  living: true,
  hitokoto:
    "水をとても速くこおらせて、分子をガラスのような氷でつつむ方法を見つけたスイスの科学者。学生のころ望遠鏡を自分でつくった。",
  data: [
    ["生まれ", "1942年6月8日、スイスのエーグル"],
    ["受賞", "2017年 ノーベル化学賞（フランク、ヘンダーソンと3分の1ずつ）"],
    ["受賞のときの所属", "ローザンヌ大学（スイス）"],
    ["学び", "ローザンヌ工科大学（物理学）、ジュネーブ大学（分子生物学）、1973年 博士"],
    ["しごと", "1978〜87年 ヨーロッパ分子生物学研究所、1987年からローザンヌ大学の教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "電子顕微鏡は、ふつうの顕微鏡よりずっと小さいものを見られる。でも中を真空にするので、水をふくむ生き物の分子はこわれてしまい、そのままの形を見るのはむずかしかった。",
      fig: "cryo-vacuum",
    },
    {
      title: "どう考えたか",
      body: "1975〜86年、フランクは、ぼやけた2次元の画像をたくさん組み合わせて、くっきりした3次元の形をつくる方法を開発した。1980年代のはじめ、デュボシェは水をとても速くこおらせ、ガラスのような氷で分子をつつむ方法を見つけた。1990年、ヘンダーソンは、たんぱく質の立体の像を原子のこまかさで写した。",
      fig: "cryo-method",
    },
    {
      title: "どう確かめられたか",
      body: "2013年には、原子のこまかさで見ることがふつうにできるようになった。ノーベル財団の発表は、この方法（クライオ電子顕微鏡）が、生命の化学の理解とくすりの開発に欠かせないと書いている。",
      fig: "cryo-use",
    },
  ],
  stories: [
    {
      title: "手づくりの望遠鏡",
      body: "学生のころ、本を見ながら直径15センチの望遠鏡をつくった。",
    },
    {
      title: "ロケットの発表",
      body: "学校でロケットについて発表したとき、自分は科学者になると感じた。",
    },
    {
      title: "夜明けの野鳥観察",
      body: "夜明けに起きて野鳥を観察したり、土をほってミミズを数えたりした。",
    },
  ],
  impact: {
    lead: "クライオ電子顕微鏡は、生命の分子を見る大切な道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ガラスのような氷",
        value: "1980年代のはじめ",
        note: "水をとても速くこおらせて、分子をそのままの形でとじこめた。",
        source: {
          label: "NobelPrize.org「Press release（2017年10月4日）」",
          url: "https://www.nobelprize.org/prizes/chemistry/2017/press-release/",
        },
      },
    ],
    moneyNote:
      "化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "ヨアヒム・フランク（同じ年に受賞）", href: "/learn/nobel/jfrank" },
    { label: "リチャード・ヘンダーソン（同じ年に受賞）", href: "/learn/nobel/rhenderson" },
    { label: "エルンスト・ルスカ（電子顕微鏡）", href: "/learn/nobel/ruska" },
    { label: "アーロン・クルーグ（電子顕微鏡で結晶を見る）", href: "/learn/nobel/klug" },
    { label: "中学理科（生物のからだと細胞）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2017年10月4日）」",
      url: "https://www.nobelprize.org/prizes/chemistry/2017/press-release/",
    },
    {
      label: "NobelPrize.org「Jacques Dubochet – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2017/dubochet/facts/",
    },
    {
      label: "NobelPrize.org「Jacques Dubochet – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/2017/dubochet/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
