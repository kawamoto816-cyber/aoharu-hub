import type { NobelLaureate } from "../types";

// ジュール・ボルデ（1919年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical）で確かめた（2026-12-05）。1919年の summary は読めなかった。
// facts によると、実際に賞をさずけられたのは1年あとの1920年。
// 「補体結合反応」という名前、メチニコフとの師弟関係は読んだページにないので書かない。

export const BORDET: NobelLaureate = {
  id: "bordet",
  group: "world",
  name: "ジュール・ボルデ",
  reading: "じゅーる・ぼるで",
  nameEn: "Jules Bordet",
  year: 1919,
  field: "medicine",
  share: 1,
  motivationEn: "for his discoveries relating to immunity",
  motivationJa: "免疫についての発見に対して（単独受賞）",
  living: false,
  hitokoto:
    "血液が細菌をこわすには、「抗体」と、もともと血液にある「補体」の2つが協力していることを示した人。百日ぜきの原因の細菌を育てることにも成功した。",
  photo: {
    src: "/media/nobel/bordet.jpg",
    width: 280,
    height: 396,
    alt: "口ひげの男性の白黒の肖像写真",
    caption: "ジュール・ボルデ（1919年ごろ）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel 1919）",
      author: "A. B. Lagrelius & Westphal",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Jules_Bordet_nobel.jpg",
    },
  },
  data: [
    ["生まれ", "1870年6月13日、ベルギーのソワニー"],
    ["亡くなった日", "1961年4月6日、ベルギーのブリュッセル"],
    [
      "受賞",
      "1919年 ノーベル生理学・医学賞（単独受賞。実際にさずけられたのは1920年）",
    ],
    ["受賞のときの所属", "ブリュッセル大学"],
    ["学び", "ブリュッセルで医学を学び、1892年に医学博士"],
    [
      "しごと",
      "1894〜1901年 パリのパスツール研究所、1901年 ブリュッセルのパスツール研究所をつくり所長、1907年 ブリュッセル大学の細菌学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "わたしたちの血液には、細菌をこわすはたらきがある。けれど、血液の中の何が、どうやって細菌をこわしているのかは、わかっていなかった。",
      fig: "bordet-blood",
    },
    {
      title: "どう考えたか",
      body: "ボルデは、1896年、コレラ菌を使って調べた。すると、細菌をこわすには、2つのものの協力がいるとわかった。1つは、その細菌に対してつくられる「抗体」。もう1つは、免疫をつけていない血液にももともとある「補体」というタンパク質だ。",
      fig: "bordet-two",
    },
    {
      title: "どう確かめられたか",
      body: "1898年には、ほかの動物の赤血球をこわす血清を見つけ、それが細菌をこわすときと同じしくみではたらくことを示した。抗体と補体がむすびつくことは、梅毒などの病気を見つける検査にも使われるようになった。",
      fig: "bordet-test",
    },
  ],
  stories: [
    {
      title: "百日ぜきの細菌",
      body: "1906年、なかまのジャングーといっしょに、百日ぜきの細菌を育てることに成功した。そして、この細菌が百日ぜきの原因だという考えの土台をきずいた。",
    },
    {
      title: "ベルギーにパスツール研究所をつくる",
      body: "パリのパスツール研究所で7年間はたらいたあと、1901年にベルギーにもどり、ブリュッセルにパスツール研究所をつくった。",
    },
    {
      title: "父から子へ",
      body: "息子のポールも細菌学者になり、父のあとをついで、ブリュッセルのパスツール研究所の所長と、細菌学の教授になった。",
    },
  ],
  impact: {
    lead: "抗体と補体のしくみは、病気を見つける検査にも使われました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "コレラ菌の研究",
        value: "1896年",
        note: "抗体と補体の2つの協力で細菌がこわれることを示した。",
        source: {
          label: "NobelPrize.org「Jules Bordet – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1919/bordet/facts/",
        },
      },
      {
        label: "百日ぜきの細菌",
        value: "1906年",
        note: "ジャングーとともに、百日ぜきの細菌を育てた。",
        source: {
          label: "NobelPrize.org「Jules Bordet – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1919/bordet/biographical/",
        },
      },
    ],
    moneyNote:
      "免疫の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（からだのしくみ）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・免疫）", href: "/learn/ko-rika" },
    { label: "エールリヒ（免疫の研究）", href: "/learn/nobel/ehrlich" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Jules Bordet – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1919/bordet/facts/",
    },
    {
      label: "NobelPrize.org「Jules Bordet – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1919/bordet/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
