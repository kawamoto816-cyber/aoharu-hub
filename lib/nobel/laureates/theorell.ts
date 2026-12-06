import type { NobelLaureate } from "../types";

// フーゴ・テオレル（1955年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical）で確かめた（2026-12-06）。
// 亡くなった場所は facts だけなので書かない。家族が亡くなったことは書かない。
// 写真は1955年の受賞のときの肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン）。

export const THEORELL: NobelLaureate = {
  id: "theorell",
  group: "world",
  name: "フーゴ・テオレル",
  reading: "ふーご・ておれる",
  nameEn: "Axel Hugo Theodor Theorell",
  year: 1955,
  field: "medicine",
  share: 1,
  motivationEn:
    "for his discoveries concerning the nature and mode of action of oxidation enzymes",
  motivationJa: "酸化酵素の性質とはたらき方についての発見に対して（単独受賞）",
  living: false,
  hitokoto:
    "体の中で「酸化」の反応を助ける酵素が、どんな部品でできていて、どうはたらくのかを明らかにした人。黄色い酵素が2つの部品に分かれることを示した。",
  photo: {
    src: "/media/nobel/theorell.jpg",
    width: 280,
    height: 396,
    alt: "スーツにネクタイの男性の白黒の肖像写真",
    caption: "フーゴ・テオレル（1955年ごろ）",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Hugo_Theorell_nobel.jpg",
    },
  },
  data: [
    ["生まれ", "1903年7月6日、スウェーデンのリンシェーピング"],
    ["亡くなった日", "1982年8月15日"],
    ["受賞", "1955年 ノーベル生理学・医学賞（単独受賞）"],
    [
      "受賞のときの所属",
      "カロリンスカ研究所 ノーベル医学研究所（スウェーデン）",
    ],
    ["学び", "カロリンスカ研究所で医学（1930年 医学博士）"],
    [
      "しごと",
      "1933〜1935年 ベルリンでワールブルクのもとで研究、1936年 ノーベル医学研究所の生化学部門の部長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "酵素は、体の中の化学の反応を速める「触媒」だ。その中には、酸化の反応を助ける酵素がある。けれども、その酵素がどんなつくりで、どうはたらくのかは、よくわかっていなかった。",
      fig: "theorell-question",
    },
    {
      title: "どう考えたか",
      body: "ベルリンのワールブルクのもとで、酵母から「黄色い酵素」をはじめてとり出した。そして、それを補酵素の部分と、色のないタンパク質の部分に分け、また元にもどせることを示した。",
      fig: "theorell-split",
    },
    {
      title: "どう確かめられたか",
      body: "1935年、この黄色い酵素が2つの部分からでき、どちらもはたらきに欠かせないことを示した。さらに、多くの酵素の中の鉄の原子が、電子を運ぶ大切な役わりをしていることも説明した。",
      fig: "theorell-iron",
    },
  ],
  stories: [
    {
      title: "パリで細菌学を",
      body: "医学を学んでいたころ、3か月のあいだ、パリのパスツール研究所で細菌学を学んだ。",
    },
    {
      title: "スヴェドベリの研究所で",
      body: "1931年、ウプサラ大学のスヴェドベリの研究所で、超遠心分離機を使って、筋肉にあるタンパク質（ミオグロビン）の重さを調べた。",
    },
    {
      title: "音楽を愛した科学者",
      body: "スウェーデン王立音楽アカデミーの会員で、ストックホルム交響楽協会の会長もつとめた。",
    },
  ],
  impact: {
    lead: "酸化の反応を助ける酵素のつくりとはたらきを明らかにしました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "黄色い酵素",
        value: "1935年",
        note: "酵素が2つの部分からでき、どちらもはたらきに欠かせないことを示した。",
        source: {
          label: "NobelPrize.org「Hugo Theorell – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1955/theorell/facts/",
        },
      },
      {
        label: "鉄と電子",
        value: "酵素の中の鉄",
        note: "多くの酵素の中の鉄の原子が、電子を運ぶ役わりをしていることを説明した。",
        source: {
          label: "NobelPrize.org「Hugo Theorell – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1955/theorell/facts/",
        },
      },
    ],
    moneyNote:
      "酸化酵素の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（消化と酵素）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・酵素と呼吸）", href: "/learn/ko-rika" },
    { label: "ワールブルク（ベルリンでの先生）", href: "/learn/nobel/warburg" },
    {
      label: "スヴェドベリ（超遠心分離機の研究所）",
      href: "/learn/nobel/svedberg",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Hugo Theorell – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1955/theorell/facts/",
    },
    {
      label: "NobelPrize.org「Hugo Theorell – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1955/theorell/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
