import type { NobelLaureate } from "../types";

// ハンス・クレブス（1953年 生理学・医学賞、半分。のこり半分はリップマン）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1953年の summary）で確かめた（2026-12-05）。
// 亡くなった場所は facts だけなので書かない。1933年にドイツを離れたことは短い事実だけにする。
// 写真は1953年の肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン、撮影者不明）。

export const KREBS: NobelLaureate = {
  id: "krebs",
  group: "world",
  name: "ハンス・クレブス",
  reading: "はんす・くれぶす",
  nameEn: "Hans Adolf Krebs",
  year: 1953,
  field: "medicine",
  share: 1 / 2,
  motivationEn: "for his discovery of the citric acid cycle",
  motivationJa: "クエン酸回路を発見したことに対して（リップマンと半分ずつ）",
  living: false,
  hitokoto:
    "細胞の中で、食べ物の栄養がぐるぐる回る反応で分解されてエネルギーになる「クエン酸回路（クレブス回路）」の全体を明らかにした人。",
  photo: {
    src: "/media/nobel/krebs.jpg",
    width: 400,
    height: 636,
    alt: "丸いめがねをかけた男性の白黒の肖像写真",
    caption: "ハンス・クレブス（1953年）",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source:
        "https://commons.wikimedia.org/wiki/File:Hans_Adolf_Krebs_(cropped).jpg",
    },
  },
  data: [
    ["生まれ", "1900年8月25日、ドイツのヒルデスハイム"],
    ["亡くなった日", "1981年11月22日"],
    ["受賞", "1953年 ノーベル生理学・医学賞（リップマンとともに。半分）"],
    ["受賞のときの所属", "シェフィールド大学（イギリス）"],
    [
      "学び",
      "ゲッティンゲン大学などで医学（1918〜1923年）、1925年 ハンブルク大学で医学博士",
    ],
    [
      "しごと",
      "1926年 ベルリンでワールブルクの助手、1933年 ケンブリッジ大学、1935年 シェフィールド大学、1954年 オックスフォード大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "食べ物の栄養は、細胞の中で分解されて、細胞をつくるためのエネルギーになる。セント＝ジェルジがいくつかの大切な反応を見つけていたが、その全体のしくみはまだわかっていなかった。",
      fig: "krebs-question",
    },
    {
      title: "どう考えたか",
      body: "栄養を分解する反応は、いくつもの段階をへて、ぐるっと回ってもとにもどる「回路」になっている。クレブスは、その反応どうしのつながりを明らかにしようとした。",
      fig: "krebs-cycle",
    },
    {
      title: "どう確かめられたか",
      body: "1937年、クレブスはクエン酸回路の全体のすがたを示した。この回路で、栄養はエネルギーをたくさんもつ物質に変わり、最後にATPという、細胞の中のエネルギーのもとになる物質になる。",
      fig: "krebs-atp",
    },
  ],
  stories: [
    {
      title: "医学から化学へ",
      body: "はじめは医学を学んで医者になったが、そのあとベルリンで1年、化学を学んだ。",
    },
    {
      title: "ワールブルクのもとで",
      body: "1926年から1930年まで、ベルリンでワールブルクの助手として研究した。",
    },
    {
      title: "イギリスへ",
      body: "1933年、ドイツでの職を失い、ホプキンスにまねかれてイギリスのケンブリッジ大学に移った。",
    },
  ],
  impact: {
    lead: "細胞がエネルギーをつくるしくみの中心となる回路を明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "クエン酸回路",
        value: "1937年",
        note: "栄養を分解してエネルギーにする反応の、全体のすがたを示した。",
        source: {
          label: "NobelPrize.org「Hans Krebs – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1953/krebs/facts/",
        },
      },
      {
        label: "エネルギーのもと",
        value: "ATP",
        note: "回路でできた物質は、最後にATPに変わり、細胞の中のさまざまな反応に使われる。",
        source: {
          label: "NobelPrize.org「Hans Krebs – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1953/krebs/facts/",
        },
      },
    ],
    moneyNote:
      "クエン酸回路の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（呼吸とエネルギー）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・呼吸と代謝）", href: "/learn/ko-rika" },
    { label: "ワールブルク（ベルリンでの先生）", href: "/learn/nobel/warburg" },
    {
      label: "セント＝ジェルジ（回路の一部の反応を見つけた）",
      href: "/learn/nobel/szentgyorgyi",
    },
    {
      label: "ホプキンス（ケンブリッジにまねいた）",
      href: "/learn/nobel/hopkins",
    },
    {
      label: "リップマン（補酵素A。いっしょに受賞）",
      href: "/learn/nobel/lipmann",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1953」",
      url: "https://www.nobelprize.org/prizes/medicine/1953/summary/",
    },
    {
      label: "NobelPrize.org「Hans Krebs – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1953/krebs/facts/",
    },
    {
      label: "NobelPrize.org「Hans Krebs – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1953/krebs/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
