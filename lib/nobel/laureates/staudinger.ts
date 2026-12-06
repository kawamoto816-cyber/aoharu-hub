import type { NobelLaureate } from "../types";

// ヘルマン・シュタウディンガー（1953年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical）で確かめた（2026-12-05）。1953年の summary は読みこめなかった。
// 亡くなった場所は facts だけなので書かない。
// 写真は1953年の受賞のときの肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン、ノーベル財団）。

export const STAUDINGER: NobelLaureate = {
  id: "staudinger",
  group: "world",
  name: "ヘルマン・シュタウディンガー",
  reading: "へるまん・しゅたうでぃんがー",
  nameEn: "Hermann Staudinger",
  year: 1953,
  field: "chemistry",
  share: 1,
  motivationEn: "for his discoveries in the field of macromolecular chemistry",
  motivationJa: "高分子化学の分野での発見に対して（単独受賞）",
  living: false,
  hitokoto:
    "小さな分子が長い鎖のようにつながって、とても大きな分子（高分子）になることを示した人。プラスチックなどの合成素材の土台になった。",
  photo: {
    src: "/media/nobel/staudinger.jpg",
    width: 400,
    height: 557,
    alt: "丸いめがねをかけた男性の白黒の肖像写真",
    caption: "ヘルマン・シュタウディンガー（1953年ごろ）",
    credit: {
      via: "Wikimedia Commons",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Hermann_Staudinger.jpg",
    },
  },
  data: [
    ["生まれ", "1881年3月23日、ドイツのヴォルムス"],
    ["亡くなった日", "1965年9月8日"],
    ["受賞", "1953年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "フライブルク大学（ドイツ）"],
    ["学び", "ハレ大学（1903年 卒業）"],
    [
      "しごと",
      "1907年 カールスルーエ工科大学の教授、1912年 チューリッヒ工科大学、1926年 フライブルク大学",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "まわりのものは、原子が結びついた分子でできている。1900年代のはじめ、化学者たちは「分子はどこまで大きくなれるのか」を議論していた。",
      fig: "staudinger-question",
    },
    {
      title: "どう考えたか",
      body: "1920年代のはじめ、シュタウディンガーは、分子は何万、何十万もの原子が集まった、とても大きなものにもなれると考えた。",
      fig: "staudinger-chain",
    },
    {
      title: "どう確かめられたか",
      body: "小さな分子が長い鎖のようにつながって、とても大きな分子（高分子、ポリマー）になることを示した。この考えが、プラスチックなどの合成素材を開発する土台になった。",
      fig: "staudinger-plastic",
    },
  ],
  stories: [
    {
      title: "論文はおよそ500",
      body: "1920年から、高分子について500ほどの論文を書いた。そのうち120ほどはセルロース、50ほどはゴムについてのものだった。",
    },
    {
      title: "妻はいっしょに研究する仲間",
      body: "妻のマグダは、長いあいだ研究の仲間で、いっしょに論文を書く共著者だった。",
    },
    {
      title: "研究の思い出を本に",
      body: "1961年には、自分の研究をふり返る本『研究の思い出』を出した。",
    },
  ],
  impact: {
    lead: "高分子という考えを示し、プラスチックなど合成素材の時代の土台をつくりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "大きな分子",
        value: "何万〜何十万の原子",
        note: "分子はそれほど大きくなれると、1920年代のはじめに考えた。",
        source: {
          label: "NobelPrize.org「Hermann Staudinger – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1953/staudinger/facts/",
        },
      },
      {
        label: "高分子の論文",
        value: "およそ500",
        note: "1920年から書いた高分子についての論文の数。",
        source: {
          label: "NobelPrize.org「Hermann Staudinger – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1953/staudinger/biographical/",
        },
      },
    ],
    moneyNote:
      "高分子化学の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    {
      label: "中学理科（身のまわりの物質・プラスチック）",
      href: "/learn/chu-rika",
    },
    { label: "高校理科（化学・高分子化合物）", href: "/learn/ko-rika" },
    { label: "ナッタ（向きのそろったポリマー）", href: "/learn/nobel/natta" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Hermann Staudinger – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1953/staudinger/facts/",
    },
    {
      label: "NobelPrize.org「Hermann Staudinger – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1953/staudinger/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
