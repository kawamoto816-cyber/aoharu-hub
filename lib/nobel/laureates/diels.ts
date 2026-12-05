import type { NobelLaureate } from "../types";

// オットー・ディールス（1950年 化学賞、半分。のこり半分はアルダー）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1950年の summary）で確かめた（2026-12-05）。
// 亡くなった場所は facts だけなので書かない。家族の戦死のことは書かない。
// 写真は1948年の肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン、撮影者不明）。

export const DIELS: NobelLaureate = {
  id: "diels",
  group: "world",
  name: "オットー・ディールス",
  reading: "おっとー・でぃーるす",
  nameEn: "Otto Paul Hermann Diels",
  year: 1950,
  field: "chemistry",
  share: 1 / 2,
  motivationEn: "for their discovery and development of the diene synthesis",
  motivationJa:
    "ジエン合成を発見し、発展させたことに対して（アルダーと半分ずつ）",
  living: false,
  hitokoto:
    "アルダーとともに、二重結合を2つもつ物質（ジエン）から、炭素6つの輪の形の物質をつくる反応を見つけた人。この反応は、プラスチックや合成ゴムづくりにも役立った。",
  photo: {
    src: "/media/nobel/diels.jpg",
    width: 280,
    height: 396,
    alt: "丸いめがねをかけた男性の白黒の肖像写真",
    caption: "オットー・ディールス（1948年）",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source:
        "https://commons.wikimedia.org/wiki/File:Otto_Paul_Hermann_Diels.jpg",
    },
  },
  data: [
    ["生まれ", "1876年1月23日、ドイツのハンブルク"],
    ["亡くなった日", "1954年3月7日"],
    ["受賞", "1950年 ノーベル化学賞（アルダーとともに。半分）"],
    ["受賞のときの所属", "キール大学（ドイツ）"],
    ["学び", "ベルリン大学（エミール・フィッシャーのもとで化学、1899年 卒業）"],
    [
      "しごと",
      "1906年 ベルリン大学の教授、1916年 キール大学の化学研究所の所長（1945年まで）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "「ジエン」は、炭素と水素でできていて、二重結合を2つもつ物質だ。こうした物質から、自然の中にあるような複雑な形の物質を、むりなくつくる方法はないだろうか。",
      fig: "diels-question",
    },
    {
      title: "どう考えたか",
      body: "1928年、ディールスはアルダーとともに、ジエンに別の物質を反応させると、炭素6つの輪の形をした物質ができることを見つけた。この反応は、強い条件にしなくても進んだ。",
      fig: "diels-ring",
    },
    {
      title: "どう確かめられたか",
      body: "この「ジエン合成」で、自然の中にある複雑な物質や、それに手を加えた物質を、たくさんつくれることがわかった。化学工業でもとても大切になり、プラスチックや合成ゴムをつくる工程のひとつに使われた。",
      fig: "diels-industry",
    },
  ],
  stories: [
    {
      title: "15回も版を重ねた教科書",
      body: "1907年に書いた有機化学の入門の教科書は、15版まで出された。",
    },
    {
      title: "セレンでコレステロールを調べる",
      body: "1927年、セレンという物質を使って、水素をとりのぞく方法を考えた。この方法でコレステロールなどを調べ、ステロイドの骨組みになる物質を得た。",
    },
    {
      title: "山登りが好きだった",
      body: "楽しみは読書や音楽、旅行で、若いころは山登りが好きだった。",
    },
  ],
  impact: {
    lead: "炭素の輪をむりなくつくる反応を見つけ、化学工業でも使われるようになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ジエン合成の発見",
        value: "1928年",
        note: "アルダーとともに、ジエンから炭素6つの輪の形の物質をつくる反応を見つけた。",
        source: {
          label: "NobelPrize.org「Otto Diels – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1950/diels/facts/",
        },
      },
      {
        label: "使われたところ",
        value: "プラスチック・合成ゴム",
        note: "化学工業で、プラスチックや合成ゴムをつくる工程のひとつになった。",
        source: {
          label: "NobelPrize.org「Otto Diels – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1950/diels/facts/",
        },
      },
    ],
    moneyNote:
      "ジエン合成の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（化学・有機化合物）", href: "/learn/ko-rika" },
    {
      label: "エミール・フィッシャー（ベルリン大学での先生）",
      href: "/learn/nobel/efischer",
    },
    {
      label: "ヴィンダウス（コレステロールのなかまの研究）",
      href: "/learn/nobel/windaus",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1950」",
      url: "https://www.nobelprize.org/prizes/chemistry/1950/summary/",
    },
    {
      label: "NobelPrize.org「Otto Diels – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1950/diels/facts/",
    },
    {
      label: "NobelPrize.org「Otto Diels – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1950/diels/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
