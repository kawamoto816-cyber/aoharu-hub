import type { NobelLaureate } from "../types";

// ピエール＝ジル・ド・ジェンヌ（1991年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（1991年 物理学賞の press release、ピエール＝ジル・ド・ジェンヌの facts、biographical）で確かめた（2026-12-13）。戦争、家族のことは書かない。
// biographical に子どものころの話がないので、「こぼれ話」は学びとしごとの話にした。

export const DEGENNES: NobelLaureate = {
  id: "degennes",
  group: "world",
  name: "ピエール＝ジル・ド・ジェンヌ",
  reading: "ぴえーる＝じる・ど・じぇんぬ",
  nameEn: "Pierre-Gilles de Gennes",
  year: 1991,
  field: "physics",
  share: 1,
  motivationEn:
    "for discovering that methods developed for studying order phenomena in simple systems can be generalized to more complex forms of matter, in particular to liquid crystals and polymers",
  motivationJa:
    "かんたんな物質の「ならび方」を調べる方法が、液晶や高分子のような、もっと複雑な物質にも使えることを発見したことに対して（単独受賞）",
  living: false,
  hitokoto:
    "液晶やひも状の分子（高分子）がならんだりみだれたりするしくみを明らかにした物理学者。受賞のあと、約200の高校をまわって話をした。",
  data: [
    ["生まれ", "1932年10月24日、フランスのパリ"],
    ["亡くなった日", "2007年5月18日、フランスのオルセー"],
    ["受賞", "1991年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "コレージュ・ド・フランス（フランスのパリ）"],
    ["学び", "パリの高等師範学校、1957年 博士"],
    ["しごと", "1955〜59年 サクレーの原子力研究所、1961年 オルセー大学、1971年からコレージュ・ド・フランスの教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "物質には、固体・液体・気体のほか、磁石の向きや分子の向きがそろうかどうかでちがう「状態」がある。たとえば磁石は、ある温度より熱くなると、向きがばらばらになって磁石でなくなる。このような「ならび」と「みだれ」のかわり方を、もっと複雑な物質で考えられないだろうか。",
      fig: "lc-order",
    },
    {
      title: "どう考えたか",
      body: "1970年代、ド・ジェンヌは、液晶（液体のように流れるのに、分子の向きがそろうもの）がならんだりみだれたりするしくみを、磁石などと同じ考え方で説明した。",
      fig: "lc-crystal",
    },
    {
      title: "どう確かめられたか",
      body: "長いひものような分子（高分子）も、スパゲッティのようにからみ合いながら、同じようなきまりにしたがうことを示した。ノーベル財団の発表は、液晶が電卓やうで時計の表示に使われていることをあげている。",
      fig: "lc-polymer",
    },
  ],
  stories: [
    {
      title: "磁石から液晶へ",
      body: "はじめは原子力研究所で磁石の性質を研究し、そのあと超伝導、1968年からは液晶の研究にうつった。",
    },
    {
      title: "ぬれ方の研究",
      body: "1980年からは、液体が表面にどうひろがるか（ぬれ方）にも興味をもった。",
    },
    {
      title: "200の高校へ",
      body: "受賞のあとの1992〜94年、約200の高校をまわって、科学や発明について生徒たちに話をした。",
    },
  ],
  impact: {
    lead: "液晶や高分子のしくみの理解は、表示の技術などの土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "液晶と高分子のしくみ",
        value: "1970年代",
        note: "ならびとみだれのかわり方が、液晶や高分子にも使えることを示した。",
        source: {
          label: "NobelPrize.org「Pierre-Gilles de Gennes – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1991/gennes/facts/",
        },
      },
      {
        label: "液晶の表示",
        value: "電卓やうで時計",
        note: "ノーベル財団の発表は、液晶が電卓やうで時計の表示に使われていると書いている。",
        source: {
          label: "NobelPrize.org「Press release（1991年10月16日）」",
          url: "https://www.nobelprize.org/prizes/physics/1991/press-release/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（物質のすがたと状態変化）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・高分子化合物）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（1991年10月16日）」",
      url: "https://www.nobelprize.org/prizes/physics/1991/press-release/",
    },
    {
      label: "NobelPrize.org「Pierre-Gilles de Gennes – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1991/gennes/facts/",
    },
    {
      label: "NobelPrize.org「Pierre-Gilles de Gennes – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1991/gennes/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
