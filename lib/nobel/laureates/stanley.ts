import type { NobelLaureate } from "../types";

// ウェンデル・スタンリー（1946年 化学賞、4分の1。ノースロップと半分を分ける。のこり半分はサムナー）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1946年の summary）で確かめた（2026-12-05）。
// 亡くなった場所は facts だけなので書かない。
// 写真は1961年にホワイトハウスで撮られた写真から本人の部分を切りぬいたもの（アメリカ政府の作品で、パブリックドメイン）。

export const STANLEY: NobelLaureate = {
  id: "stanley",
  group: "world",
  name: "ウェンデル・スタンリー",
  reading: "うぇんでる・すたんりー",
  nameEn: "Wendell Meredith Stanley",
  year: 1946,
  field: "chemistry",
  share: 1 / 4,
  motivationEn:
    "for their preparation of enzymes and virus proteins in a pure form",
  motivationJa:
    "酵素とウイルスのタンパク質を純粋な形でつくったことに対して（ノースロップと半分を分ける。のこり半分はサムナー）",
  living: false,
  hitokoto:
    "タバコの葉の病気のもとになるウイルスを、純粋な結晶としてとり出した人。ウイルスがタンパク質とRNAでできていることを示した。",
  photo: {
    src: "/media/nobel/stanley.jpg",
    width: 280,
    height: 396,
    alt: "めがねをかけた男性の白黒の写真",
    caption: "ウェンデル・スタンリー（1961年）",
    credit: {
      via: "Wikimedia Commons",
      author: "White House",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source:
        "https://commons.wikimedia.org/wiki/File:Stanley,_Wendell_Meredith_(1904-1971).jpg",
    },
  },
  data: [
    ["生まれ", "1904年8月16日、アメリカのインディアナ州リッジビル"],
    ["亡くなった日", "1971年6月15日"],
    ["受賞", "1946年 ノーベル化学賞（サムナー、ノースロップとともに。4分の1）"],
    ["受賞のときの所属", "ロックフェラー医学研究所（アメリカ）"],
    ["学び", "アーラム大学（1926年 卒業）、イリノイ大学（1929年 化学の博士）"],
    [
      "しごと",
      "1931年 ロックフェラー研究所、1948年 カリフォルニア大学の生化学の教授・ウイルス研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "多くの感染症はウイルスというとても小さな粒が原因になる。けんび鏡でも見えないほど小さく、病気のようすからしか見分けられなかった。ウイルスは何でできているのだろうか。",
      fig: "stanley-question",
    },
    {
      title: "どう考えたか",
      body: "スタンリーは、タバコの葉に病気を起こす「タバコモザイクウイルス」を調べた。病気になったタバコの葉をたくさん集めて、そこからウイルスをとり出そうとした。",
      fig: "stanley-leaves",
    },
    {
      title: "どう確かめられたか",
      body: "1935年、ウイルスを純粋な結晶としてとり出すことに成功した。さらに研究を進め、このウイルスがタンパク質とRNA（リボ核酸）でできていることを示した。",
      fig: "stanley-crystal",
    },
  ],
  stories: [
    {
      title: "ミュンヘンで学ぶ",
      body: "1930〜1931年、ドイツのミュンヘンで、のちのノーベル化学賞受賞者ヴィーラントのもとで研究した。",
    },
    {
      title: "物質のようで、生きもののよう",
      body: "とり出したウイルスは、生きていない化学物質のようにふるまう一方で、生きて増えるもののような面も見せた。",
    },
    {
      title: "150をこえる論文",
      body: "ウイルス研究の世界的な第一人者として知られ、ウイルスについて150をこえる論文を書いた。のちにインフルエンザのウイルスも研究した。",
    },
  ],
  impact: {
    lead: "ウイルスを結晶としてとり出したことで、ウイルスが何でできているかがわかり、ウイルス研究が大きく進みました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "ウイルスの結晶",
        value: "1935年",
        note: "病気になったタバコの葉から、タバコモザイクウイルスを純粋な結晶としてとり出した。",
        source: {
          label: "NobelPrize.org「Wendell M. Stanley – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1946/stanley/facts/",
        },
      },
      {
        label: "ウイルスについての論文",
        value: "150をこえる",
        note: "ウイルス研究の第一人者として、多くの論文を書いた。",
        source: {
          label: "NobelPrize.org「Wendell M. Stanley – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1946/stanley/biographical/",
        },
      },
    ],
    moneyNote:
      "ウイルスの結晶化の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（微生物のはたらき）", href: "/learn/chu-rika" },
    {
      label: "ノースロップ（酵素の結晶・同じ年の受賞）",
      href: "/learn/nobel/northrop",
    },
    {
      label: "サムナー（酵素の結晶・同じ年の受賞）",
      href: "/learn/nobel/sumner",
    },
    {
      label: "ヴィーラント（ミュンヘンでの先生）",
      href: "/learn/nobel/wieland",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1946」",
      url: "https://www.nobelprize.org/prizes/chemistry/1946/summary/",
    },
    {
      label: "NobelPrize.org「Wendell M. Stanley – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1946/stanley/facts/",
    },
    {
      label: "NobelPrize.org「Wendell M. Stanley – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1946/stanley/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
