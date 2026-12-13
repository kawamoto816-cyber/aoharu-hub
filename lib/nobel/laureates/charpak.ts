import type { NobelLaureate } from "../types";

// ジョルジュ・シャルパク（1992年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1992年 物理学賞の press release、ジョルジュ・シャルパクの facts、biographical）で確かめた（2026-12-13）。戦争、迫害、家族のことは書かない。
// biographical に子どものころの話がないので、「こぼれ話」は研究の話にした。

export const CHARPAK: NobelLaureate = {
  id: "charpak",
  group: "world",
  name: "ジョルジュ・シャルパク",
  reading: "じょるじゅ・しゃるぱく",
  nameEn: "Georges Charpak",
  year: 1992,
  field: "physics",
  share: 1,
  motivationEn:
    "for his invention and development of particle detectors, in particular the multiwire proportional chamber",
  motivationJa:
    "粒子をとらえる検出器、とくに「多線式比例計数管」を発明し、発展させたことに対して（単独受賞）",
  living: false,
  hitokoto:
    "たくさんの細い金属線をはったガスの箱で、とびまわる粒子の通り道をすばやく記録する装置をつくった物理学者。",
  data: [
    ["生まれ", "1924年8月1日、ドンブロビツァ（当時のポーランド）"],
    ["亡くなった日", "2010年9月29日、フランスのパリ"],
    ["受賞", "1992年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "パリ高等物理化学学校（フランス）、CERN（スイスのジュネーブ）"],
    ["学び", "1945〜47年 パリの鉱山学校、1954年 コレージュ・ド・フランスでの研究で物理学の博士"],
    ["しごと", "1948〜59年 フランス国立科学研究センター、1959〜91年 CERN"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "とても速い粒子をぶつけると、たくさんの新しい粒子がとび出す。その通り道を調べれば、物質のいちばん小さな部分がわかる。でも、それまでの方法では、記録に時間がかかり、めずらしいできごとを見つけるのがむずかしかった。",
      fig: "det-question",
    },
    {
      title: "どう考えたか",
      body: "1968年、シャルパクは、ガスの入った箱にたくさんの細い金属線をならべ、電気をかけた装置（多線式比例計数管）をつくった。粒子が通ると、ガスの中の電子がなだれのように出て、近くの線に電流が流れる。その電流をコンピューターで読みとる。",
      fig: "det-wires",
    },
    {
      title: "どう確かめられたか",
      body: "記録の速さは、それまでの約1000倍になり、10億回に1回しかおきないようなめずらしいできごとも見つけられるようになった。ノーベル財団の発表は、この検出器が医学や生物学でも使われていると書いている。",
      fig: "det-use",
    },
  ],
  stories: [
    {
      title: "ミューオンをはかる",
      body: "1960年、ミューオンという粒子の磁石の強さを、初めて正確にはかる研究にくわわった。",
    },
    {
      title: "1968年の発明",
      body: "1968年に、たくさんの線を使う新しい検出器を発表した。",
    },
    {
      title: "たんぱく質の研究にも",
      body: "1974年には、X線でたんぱく質を調べるための新しい検出器も考えた。",
    },
  ],
  impact: {
    lead: "新しい検出器は、物質のいちばん小さな部分をさぐる研究を大きく進めました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "多線式比例計数管",
        value: "1968年",
        note: "たくさんの細い線をはったガスの箱で、粒子の通り道をすばやく記録した。",
        source: {
          label: "NobelPrize.org「Georges Charpak – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1992/charpak/facts/",
        },
      },
      {
        label: "記録の速さ",
        value: "約1000倍",
        note: "ノーベル財団の発表は、記録の速さがそれまでの方法の約1000倍になったと書いている。",
        source: {
          label: "NobelPrize.org「Press release（1992年10月14日）」",
          url: "https://www.nobelprize.org/prizes/physics/1992/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（物理・原子と素粒子）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1992年10月14日）」",
      url: "https://www.nobelprize.org/prizes/physics/1992/press-release/",
    },
    {
      label: "NobelPrize.org「Georges Charpak – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1992/charpak/facts/",
    },
    {
      label: "NobelPrize.org「Georges Charpak – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1992/charpak/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
