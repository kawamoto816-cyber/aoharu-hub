import type { NobelLaureate } from "../types";

// ペーター・グリュンベルク（2007年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2007年 物理学賞の press release、ペーター・グリュンベルクの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。

export const GRUNBERG: NobelLaureate = {
  id: "grunberg",
  group: "world",
  name: "ペーター・グリュンベルク",
  reading: "ぺーたー・ぐりゅんべるく",
  nameEn: "Peter Grünberg",
  year: 2007,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for the discovery of Giant Magnetoresistance",
  motivationJa:
    "巨大磁気抵抗の発見に対して（アルベール・フェールと2分の1ずつ）",
  living: false,
  hitokoto:
    "フェールとは別に、同じ1988年に巨大磁気抵抗を発見したドイツの物理学者。学校で惑星の動きのふしぎを先生にたずねた。",
  data: [
    ["生まれ", "1939年5月18日、プルゼニ（いまのチェコ）"],
    ["亡くなった日", "2018年4月9日、ドイツのユーリッヒ"],
    ["受賞", "2007年 ノーベル物理学賞（フェールと2分の1ずつ）"],
    ["受賞のときの所属", "ユーリッヒ研究センター（ドイツ）"],
    ["学び", "フランクフルト大学、ダルムシュタット工科大学、1969年 博士"],
    ["しごと", "カナダのオタワで研究、1972年からユーリッヒ研究センター、2004年に退職"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ハードディスクは、情報を小さな磁石の向きとして記録している。たくさんの情報を小さなディスクに入れるには、とても弱い磁気の変化を読みとる必要があった。",
      fig: "gmr-disk",
    },
    {
      title: "どう考えたか",
      body: "1988年、フェールとグリュンベルクは、それぞれ別に、原子数個分のうすい磁石の層と金属の層を重ねると、わずかな磁気の変化で電気抵抗が大きく変わることを発見した（巨大磁気抵抗、GMR）。",
      fig: "gmr-layers",
    },
    {
      title: "どう確かめられたか",
      body: "1997年、GMR を使った読みとりヘッドが登場し、ハードディスクはずっと小さくなった。ノーベル財団の発表は、ノートパソコンや音楽プレーヤーなどに使われ、ナノテクノロジーの初期の応用の1つだと書いている。",
      fig: "gmr-use",
    },
  ],
  stories: [
    {
      title: "惑星のふしぎ",
      body: "学校の地理の時間に、惑星はどうしてあのように動くのかとたずね、物理の先生に重力と遠心力のつりあいを教わった。",
    },
    {
      title: "もどってくる磁気",
      body: "自分の研究人生を、消えてはまたもどってくる「リエントラント磁性」にたとえて笑っている。",
    },
  ],
  impact: {
    lead: "巨大磁気抵抗の発見は、情報を小さくしまう技術を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "巨大磁気抵抗（GMR）",
        value: "1988年",
        note: "うすい層を重ねると、わずかな磁気の変化で抵抗が大きく変わることを発見した。",
        source: {
          label: "NobelPrize.org「Press release（2007年10月9日）」",
          url: "https://www.nobelprize.org/prizes/physics/2007/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "アルベール・フェール（同じ年に受賞）", href: "/learn/nobel/fert" },
    { label: "ネール（磁性の研究）", href: "/learn/nobel/neel" },
    { label: "中学理科（電流と磁界）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2007年10月9日）」",
      url: "https://www.nobelprize.org/prizes/physics/2007/press-release/",
    },
    {
      label: "NobelPrize.org「Peter Grünberg – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2007/grunberg/facts/",
    },
    {
      label: "NobelPrize.org「Peter Grünberg – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2007/grunberg/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
