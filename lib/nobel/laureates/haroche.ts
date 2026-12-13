import type { NobelLaureate } from "../types";

// セルジュ・アロシュ（2012年 物理学賞）。「世界の受賞者」。
// 事実は nobelprize.org（2012年 物理学賞の press release、セルジュ・アロシュの facts、biographical）で確かめた（2026-12-13）。戦争、政治の仕事、家族のことは書かない。
// facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。

export const HAROCHE: NobelLaureate = {
  id: "haroche",
  group: "world",
  name: "セルジュ・アロシュ",
  reading: "せるじゅ・あろしゅ",
  nameEn: "Serge Haroche",
  year: 2012,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for ground-breaking experimental methods that enable measuring and manipulation of individual quantum systems",
  motivationJa:
    "1つ1つの量子のつぶを、はかったりあやつったりできる画期的な実験方法に対して（デービッド・ワインランドと2分の1ずつ）",
  living: true,
  hitokoto:
    "光のつぶを鏡の間にとじこめ、こわさずに調べる方法を開発したフランスの物理学者。小学生のころからロケットの速さを計算していた。",
  data: [
    ["生まれ", "1944年9月11日、モロッコのカサブランカ"],
    ["受賞", "2012年 ノーベル物理学賞（ワインランドと2分の1ずつ）"],
    ["受賞のときの所属", "コレージュ・ド・フランス、高等師範学校（フランスのパリ）"],
    ["学び", "1963〜67年 パリの高等師範学校、1971年 パリ第6大学で博士"],
    ["しごと", "1972年からスタンフォード大学、1973年からフランス国立科学研究センターと高等師範学校、1975年 パリ第6大学の教授、2000年からコレージュ・ド・フランスの教授"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "原子や光のつぶ1つ1つは、ふつうの物とはちがう「量子」のふしぎな性質をもつ。でも、まわりにふれるとその性質はすぐにこわれてしまうので、1つだけをとりだして調べるのはとてもむずかしかった。",
      fig: "qs-fragile",
    },
    {
      title: "どう考えたか",
      body: "ワインランドは1970年代のおわりから、電気をおびた原子（イオン）をわなにとじこめ、光でそのようすを調べて動かす方法を開発した。アロシュは1980年代から、光のつぶ（光子）を鏡の間にとじこめ、原子を通してそのようすを調べる方法を開発した。",
      fig: "qs-trap",
    },
    {
      title: "どう確かめられたか",
      body: "ノーベル財団の発表は、この方法が新しい種類の量子コンピュータや、いまのセシウム原子時計より100倍以上正確な時計につながる可能性があると書いている。",
      fig: "qs-use",
    },
  ],
  stories: [
    {
      title: "ロケットの計算",
      body: "学校で習った微分積分で、ロケットが地球をはなれる速さや人工衛星の周期を計算し、自然が数学の法則にしたがっていることに気づいた。",
    },
    {
      title: "食べられるレーザー",
      body: "スタンフォードのショーロー先生の研究室で、新しいレーザーで遊んだ。先生は色あざやかなゼリーで「食べられるレーザー」をつくろうとしたこともあった。",
    },
  ],
  impact: {
    lead: "量子のつぶを1つずつあつかう技術は、量子コンピュータや精密な時計への道をひらきました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "光子をとじこめる",
        value: "1980年代から",
        note: "光のつぶを鏡の間にとじこめて調べる方法を開発した。",
        source: {
          label: "NobelPrize.org「Serge Haroche – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/2012/haroche/facts/",
        },
      },
    ],
    moneyNote:
      "物理学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "デービッド・ワインランド（同じ年に受賞）", href: "/learn/nobel/wineland" },
    { label: "アーサー・ショーロー（研究の先生）", href: "/learn/nobel/schawlow" },
    { label: "ハンス・デーメルト（イオンのわな）", href: "/learn/nobel/dehmelt" },
    { label: "高校理科（物理・原子と光）", href: "/learn/ko-rika" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Press release（2012年10月9日）」",
      url: "https://www.nobelprize.org/prizes/physics/2012/press-release/",
    },
    {
      label: "NobelPrize.org「Serge Haroche – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/2012/haroche/facts/",
    },
    {
      label: "NobelPrize.org「Serge Haroche – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/2012/haroche/biographical/",
    },
  ],
  checkedAt: "2026-12-13",
};
