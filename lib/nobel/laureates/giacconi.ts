import type { NobelLaureate } from "../types";

// リカルド・ジャコーニ（2002年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（リカルド・ジャコーニの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const GIACCONI: NobelLaureate = {
  id: "giacconi",
  group: "world",
  name: "リカルド・ジャコーニ",
  reading: "りかるど・じゃこーに",
  nameEn: "Riccardo Giacconi",
  year: 2002,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for pioneering contributions to astrophysics, which have led to the discovery of cosmic X-ray sources",
  motivationJa:
    "天体物理学を切りひらき、宇宙の X 線源の発見につなげたことに対して（受賞の2分の1。残りはデイビスと小柴昌俊）",
  living: false,
  hitokoto:
    "ロケットや X 線望遠鏡で、宇宙の X 線を観測する「X 線天文学」を切りひらいたイタリア生まれの物理学者。",
  data: [
    ["生まれ", "1931年10月6日、イタリアのジェノバ"],
    ["亡くなった日", "2018年12月16日、アメリカのカリフォルニア州ラホヤ"],
    ["受賞", "2002年 ノーベル物理学賞（受賞の2分の1）"],
    ["受賞のときの所属", "アソシエイテッド・ユニバーシティーズ（アメリカのワシントン）"],
    ["学び", "ミラノ大学で物理学の博士、1956年にアメリカへ"],
    ["しごと", "インディアナ大学、プリンストン大学、1959年から研究の会社、ハーバード大学、宇宙望遠鏡科学研究所の初代所長、1993〜99年 ヨーロッパ南天天文台の所長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "宇宙には、目に見える光のほかに、X線を出している天体もある。でも、宇宙からのX線は地球の空気にさえぎられるので、地上では観測できなかった。",
      fig: "xray-sky",
    },
    {
      title: "どう考えたか",
      body: "1960年、ジャコーニは X 線をあつめる望遠鏡のしくみを考えた。1962年には、ロケットにのせた装置で、宇宙からの X 線をとらえることに成功した。",
      fig: "xray-rocket",
    },
    {
      title: "どう確かめられたか",
      body: "こうしてジャコーニは X 線天文学の道をひらき、宇宙の X 線を出す天体（X 線源）の発見につながった。のちに、宇宙望遠鏡の研究所の初代所長などもつとめた。",
      fig: "xray-telescope",
    },
  ],
  stories: [
    {
      title: "大きな図書館",
      body: "子どものころ、大きな図書館を使うことができ、たくさんの本を読んだ。",
    },
    {
      title: "漁船で働く",
      body: "2週間、イギリスの漁船に乗りこんで働いたことがある。",
    },
    {
      title: "先生の冗談",
      body: "先生に「少なくとも配管の仕事はおぼえられるよ」と冗談を言われながら、実験装置にとりくんだ。",
    },
  ],
  impact: {
    lead: "X 線天文学は、光では見えない宇宙のすがたを見せてくれました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "X 線望遠鏡のしくみ",
        value: "1960年",
        note: "X 線をあつめる望遠鏡のしくみを考えた。",
        source: {
          label: "NobelPrize.org「Riccardo Giacconi – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/2002/giacconi/biographical/",
        },
      },
      {
        label: "ロケットの観測",
        value: "1962年",
        note: "ロケットにのせた装置で、宇宙からの X 線をとらえた。",
        source: {
          label: "NobelPrize.org「Riccardo Giacconi – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/2002/giacconi/biographical/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "レイモンド・デイビス（同じ年に受賞）", href: "/learn/nobel/rdavis" },
    { label: "小柴昌俊（同じ年に受賞）", href: "/learn/nobel/koshiba" },
    { label: "ヴィルヘルム・レントゲン（X 線の発見）", href: "/learn/nobel/rontgen" },
    { label: "高校理科（物理・波と光）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Riccardo Giacconi – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2002/giacconi/facts/",
    },
    {
      label: "NobelPrize.org「Riccardo Giacconi – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2002/giacconi/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
