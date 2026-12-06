import type { NobelLaureate } from "../types";

// ラグナー・グラニト（1967年 生理学・医学賞、3分の1。ハートライン、ウォールドとともに）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1967年の summary）で確かめた（2026-12-06）。
// 生まれた場所は facts「ヘルシンキ」、biographical「ヘルシンゲ教区」なので、出典名をつけて書く。
// 戦争のこと、動物の実験のことは書かない。亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const GRANIT: NobelLaureate = {
  id: "granit",
  group: "world",
  name: "ラグナー・グラニト",
  reading: "らぐなー・ぐらにと",
  nameEn: "Ragnar Granit",
  year: 1967,
  field: "medicine",
  share: 1 / 3,
  motivationEn:
    "for their discoveries concerning the primary physiological and chemical visual processes in the eye",
  motivationJa:
    "目の中で起こる、ものを見るための最初の生理学的・化学的なしくみの発見に対して（ハートライン、ウォールドとともに）",
  living: false,
  hitokoto:
    "目の網膜の細胞から出る電気の信号を調べ、色を感じる細胞（錐体）に3つの種類があることを示した、フィンランド生まれの生理学者。",
  data: [
    [
      "生まれ",
      "1900年10月30日、フィンランド（facts はヘルシンキ、biographical はヘルシンゲ教区）",
    ],
    ["亡くなった日", "1991年3月12日"],
    ["受賞", "1967年 ノーベル生理学・医学賞（3分の1）"],
    ["受賞のときの所属", "カロリンスカ研究所（スウェーデン、ストックホルム）"],
    ["学び", "1919年 ヘルシンキ大学に入る、1927年 医学の学位"],
    [
      "しごと",
      "1935年 ヘルシンキ大学の生理学の教授、1940年から カロリンスカ研究所",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "目の奥の網膜には、光を感じるたくさんの細胞がある。光は、化学と電気の信号に変わり、神経をへて、ものが見えるという感じになる。",
      fig: "granit-eye",
    },
    {
      title: "どう考えたか",
      body: "グラニトは、とても細かい電極を使って、網膜の細胞から出る電気の信号を調べた。",
      fig: "granit-electrode",
    },
    {
      title: "どう確かめられたか",
      body: "1930年代から1950年代の研究で、色を感じる細胞（錐体）にはいくつかの種類があり、3つのちがう波長の光に反応することを示した。",
      fig: "granit-cones",
    },
  ],
  stories: [
    {
      title: "心理学から生理学へ",
      body: "1919年の夏、実験心理学を学ぶことを決めた。おじのすすめで、医学の学位も取った。",
    },
    {
      title: "シェリントンのもとで",
      body: "1928年、イギリスのオックスフォードにあるシェリントンの研究室で半年すごした。",
    },
    {
      title: "夏は島で",
      body: "森林官の父の長男として生まれ、大人になってからも、家族の島で夏をすごした。",
    },
  ],
  impact: {
    lead: "目が色を感じるしくみを、網膜の細胞の電気の信号から明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "3種類の錐体",
        value: "1930〜1950年代",
        note: "色を感じる細胞が、3つのちがう波長の光に反応することを示した。",
        source: {
          label: "NobelPrize.org「Ragnar Granit – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1967/granit/facts/",
        },
      },
      {
        label: "見るしくみの研究",
        value: "1920〜1947年ごろ",
        note: "心理学から始め、1930年代のはじめから電気生理学で目を調べた。",
        source: {
          label: "NobelPrize.org「Ragnar Granit – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1967/granit/biographical/",
        },
      },
    ],
    moneyNote:
      "目のしくみの研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（目のつくりと光）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・受容器）", href: "/learn/ko-rika" },
    {
      label: "シェリントン（オックスフォードの研究室）",
      href: "/learn/nobel/sherrington",
    },
    { label: "エードリアン（神経の信号）", href: "/learn/nobel/adrian" },
    { label: "ハートライン（同じ年に受賞）", href: "/learn/nobel/hartline" },
    { label: "ウォールド（同じ年に受賞）", href: "/learn/nobel/wald" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1967」",
      url: "https://www.nobelprize.org/prizes/medicine/1967/summary/",
    },
    {
      label: "NobelPrize.org「Ragnar Granit – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1967/granit/facts/",
    },
    {
      label: "NobelPrize.org「Ragnar Granit – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1967/granit/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
