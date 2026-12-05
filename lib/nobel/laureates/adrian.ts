import type { NobelLaureate } from "../types";

// エドガー・エイドリアン（1932年 生理学・医学賞、シェリントンと半分ずつ）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1932年の summary）で確かめた（2026-12-05）。
// 動物を使った実験のくわしいことは書かない。戦争中のことは「けがをした兵士の治療」だけにする。
// 亡くなった場所は facts だけなので書かない。「全か無かの法則」の中身は読んだページにないので書かない。

export const ADRIAN: NobelLaureate = {
  id: "adrian",
  group: "world",
  name: "エドガー・エイドリアン",
  reading: "えどがー・えいどりあん",
  nameEn: "Edgar Douglas Adrian",
  year: 1932,
  field: "medicine",
  share: 1 / 2,
  motivationEn: "for their discoveries regarding the functions of neurons",
  motivationJa:
    "神経細胞（ニューロン）のはたらきについての発見に対して（シェリントンと半分ずつ）",
  living: false,
  hitokoto:
    "神経を流れる、とても小さな電気の信号をはかった人。信号の大きさはいつも同じで、強いしげきでは信号の「回数」がふえることを見つけた。",
  photo: {
    src: "/media/nobel/adrian.jpg",
    width: 280,
    height: 396,
    alt: "男性の白黒の肖像写真",
    caption: "エドガー・エイドリアン（1932年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Edgar_Douglas_Adrian_nobel.jpg",
    },
  },
  data: [
    ["生まれ", "1889年11月30日、イギリスのロンドン"],
    ["亡くなった日", "1977年8月8日"],
    ["受賞", "1932年 ノーベル生理学・医学賞（シェリントンと半分ずつ）"],
    ["受賞のときの所属", "ケンブリッジ大学"],
    [
      "学び",
      "ケンブリッジ大学トリニティ・カレッジ（1908年 入学、1911年 卒業）、1915年 医学の学位",
    ],
    [
      "しごと",
      "1937〜1951年 ケンブリッジ大学の生理学の教授、1950〜1955年 王立協会の会長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "神経は、小さな電気の信号で情報を伝えている。でも、1本の神経の信号はとても小さく、はかるのがむずかしかった。強いしげきを受けると、信号はどう変わるのだろうか。",
      fig: "adrian-question",
    },
    {
      title: "どう考えたか",
      body: "エイドリアンは、ブラウン管や真空管を使って、電気の信号を5,000倍に大きくした。そして、感覚を受けとる1つの器官と、そこにつながる1本の神経せんいだけの信号を調べられるようにした。",
      fig: "adrian-amp",
    },
    {
      title: "どう確かめられたか",
      body: "1928年、信号の大きさはいつも同じだとわかった。しげきが強いと、信号が大きくなるのではなく、信号の回数がふえ、より多くの神経せんいが使われる。また、しげきが続くと信号の回数はだんだんへり、感じ方も弱まることがわかった。",
      fig: "adrian-count",
    },
  ],
  stories: [
    {
      title: "体の地図は動物ごとにちがう",
      body: "脳の、感覚を受けとる場所の広さは、動物によってちがうことを調べた。ヒトやサルでは顔と手の部分が大きく、ブタではそのほとんどが鼻先からの神経だった。",
    },
    {
      title: "脳波の研究",
      body: "のちに、脳の電気の活動を研究した。1929年にドイツのベルガーが記録した「脳波」を調べ、てんかんなどの脳の病気を研究する新しい道を開いた。",
    },
    {
      title: "フェンシングと登山",
      body: "フェンシングの名手で、登山が大好きだった。登山は妻といっしょの趣味だった。ヨットや芸術にも強い関心をもち、町を自転車で走りまわった。",
    },
  ],
  impact: {
    lead: "神経の信号を1本ずつはかる方法は、神経と脳のはたらきを数で調べる土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "信号を大きくする",
        value: "5,000倍",
        note: "ブラウン管や真空管を使って、神経の電気の信号を大きくした。",
        source: {
          label: "NobelPrize.org「Edgar Douglas Adrian – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1932/adrian/biographical/",
        },
      },
      {
        label: "本『感覚の基礎』",
        value: "1927年",
        note: "感覚と神経の信号についての研究をまとめた本。",
        source: {
          label: "NobelPrize.org「Edgar Douglas Adrian – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1932/adrian/biographical/",
        },
      },
    ],
    moneyNote:
      "神経の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（刺激と反応）", href: "/learn/chu-rika" },
    { label: "シェリントン（反射のしくみ）", href: "/learn/nobel/sherrington" },
    { label: "カハール（神経のつくり）", href: "/learn/nobel/cajal" },
    { label: "デール（神経の化学伝達）", href: "/learn/nobel/dale" },
    { label: "アーランガー（神経線維）", href: "/learn/nobel/erlanger" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1932」",
      url: "https://www.nobelprize.org/prizes/medicine/1932/summary/",
    },
    {
      label: "NobelPrize.org「Edgar Douglas Adrian – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1932/adrian/facts/",
    },
    {
      label: "NobelPrize.org「Edgar Douglas Adrian – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1932/adrian/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
