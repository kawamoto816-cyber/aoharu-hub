import type { NobelLaureate } from "../types";

// アルベール・フェール（2007年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2007年 物理学賞の press release、アルベール・フェールの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const FERT: NobelLaureate = {
  id: "fert",
  group: "world",
  name: "アルベール・フェール",
  reading: "あるべーる・ふぇーる",
  nameEn: "Albert Fert",
  year: 2007,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for the discovery of Giant Magnetoresistance",
  motivationJa:
    "巨大磁気抵抗の発見に対して（ペーター・グリュンベルクと2分の1ずつ）",
  living: true,
  hitokoto:
    "うすい磁石の層を重ねて、わずかな磁気で電気抵抗が大きく変わる「巨大磁気抵抗」を発見したフランスの物理学者。14歳からラグビーをした。",
  data: [
    ["生まれ", "1938年3月7日、フランスのカルカソンヌ"],
    ["受賞", "2007年 ノーベル物理学賞（グリュンベルクと2分の1ずつ）"],
    ["受賞のときの所属", "パリ南大学、CNRS／タレス合同研究所（フランスのオルセー）"],
    ["学び", "1957年からパリの高等師範学校、1970年 博士"],
    ["しごと", "イギリスのリーズ大学、パリ南大学（1976年から教授）、1995年から CNRS／タレス合同研究所"],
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
      title: "ラグビー",
      body: "14歳からラグビーをはじめ、学校のチームに選ばれたのがじまんだった。",
    },
    {
      title: "映画づくり",
      body: "学生のころ、映画の脚本を書いて、短い映画をつくった。",
    },
    {
      title: "いくらでも話して",
      body: "1988年の学会で、結果にみんなが興味をもったので、座長に「好きなだけ話してください」と言われた。",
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
    { label: "ペーター・グリュンベルク（同じ年に受賞）", href: "/learn/nobel/grunberg" },
    { label: "ネール（磁性の研究）", href: "/learn/nobel/neel" },
    { label: "中学理科（電流と磁界）", href: "/learn/chu-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2007年10月9日）」",
      url: "https://www.nobelprize.org/prizes/physics/2007/press-release/",
    },
    {
      label: "NobelPrize.org「Albert Fert – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2007/fert/facts/",
    },
    {
      label: "NobelPrize.org「Albert Fert – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2007/fert/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
