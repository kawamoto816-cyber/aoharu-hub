import type { NobelLaureate } from "../types";

// アウグスト・クローグ（1920年 生理学・医学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1920年の summary）で確かめた（2026-12-05）。
// 「休んでいるときと運動しているときに開く毛細血管の数」は読んだページにないので、数字は書かない。
// インスリンやノルディスク社とのかかわりは読んだページにないので書かない。

export const KROGH: NobelLaureate = {
  id: "krogh",
  group: "world",
  name: "アウグスト・クローグ",
  reading: "あうぐすと・くろーぐ",
  nameEn: "Schack August Steenberg Krogh",
  year: 1920,
  field: "medicine",
  share: 1,
  motivationEn: "for his discovery of the capillary motor regulating mechanism",
  motivationJa:
    "毛細血管の開け閉めで、血液の流れを調節するしくみを発見したことに対して（単独受賞）",
  living: false,
  hitokoto:
    "筋肉を動かすと、ふだんは閉じている細い血管（毛細血管）が開いて、筋肉にたくさんの酸素がとどくことを示した人。妻のマリーといっしょに、肺で酸素が血液に入るしくみも調べた。",
  photo: {
    src: "/media/nobel/krogh.jpg",
    width: 280,
    height: 396,
    alt: "口ひげの男性の白黒の肖像写真",
    caption: "アウグスト・クローグ（1920年ごろ）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel 1920）",
      author: "A. B. Lagrelius & Westphal",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:August_Krogh_nobel.jpg",
    },
  },
  data: [
    ["生まれ", "1874年11月15日、デンマークのグレノー"],
    ["亡くなった日", "1949年9月13日、デンマークのコペンハーゲン"],
    ["受賞", "1920年 ノーベル生理学・医学賞（単独受賞）"],
    ["受賞のときの所属", "コペンハーゲン大学"],
    [
      "学び",
      "コペンハーゲン大学で医学から動物学へ。1897年からクリスチャン・ボーアの研究室",
    ],
    [
      "しごと",
      "1908年 コペンハーゲン大学で動物生理学の准教授、1916年 教授（1945年まで）",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "運動すると、筋肉はたくさんの酸素をつかう。それまでは、運動すると血液の流れが速くなって、酸素がたくさんとどくのだと考えられていた。",
      fig: "krogh-muscle",
    },
    {
      title: "どう考えたか",
      body: "クローグは、血液の中の酸素を正確にはかる方法をつくって調べた。そして1910年代、酸素のとどく量は、筋肉の中の細い血管「毛細血管」が開いたり閉じたりすることで調節されていると示した。",
      fig: "krogh-capillary",
    },
    {
      title: "どう確かめられたか",
      body: "休んでいるときは、開いている毛細血管は少ない。筋肉を動かすと、閉じていた毛細血管が開き、酸素がしみこむ面が広がる。この研究で、1920年にノーベル賞を受けた。",
      fig: "krogh-open",
    },
  ],
  stories: [
    {
      title: "妻マリーとの研究",
      body: "1905年に、医学生のマリーと結婚した。2人は多くの研究をいっしょに行った。1910年には、肺の空気と血液の間で酸素が動くのは、しみこむ（拡散）だけで説明できることを示した。マリーも、肺での気体の拡散の研究で医学博士になった。",
    },
    {
      title: "グリーンランドへの調査",
      body: "1902年、北グリーンランドのディスコへ行き、水にとけている二酸化炭素や酸素を調べた。これは、海が大気の二酸化炭素にどうかかわるかを考える手がかりになった。",
    },
    {
      title: "道具をつくる名人",
      body: "息の量を記録する装置（スパイロメーター）や、自転車のような運動の装置（エルゴメーター）など、たくさんの実験の道具をつくった。スパイロメーターは病院でも使われた。",
    },
  ],
  impact: {
    lead: "毛細血管のしくみの発見は、運動と体のはたらきを考える土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "毛細血管の研究",
        value: "1910年代",
        note: "毛細血管の開け閉めで、筋肉への酸素の量が調節されることを示した。",
        source: {
          label: "NobelPrize.org「August Krogh – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1920/krogh/facts/",
        },
      },
      {
        label: "毛細血管の本",
        value: "1922年",
        note: "『毛細血管の解剖学と生理学』を書いた。",
        source: {
          label: "NobelPrize.org「August Krogh – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1920/krogh/biographical/",
        },
      },
    ],
    moneyNote:
      "毛細血管の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（血液のじゅんかん）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・からだのしくみ）", href: "/learn/ko-rika" },
    {
      label: "アレニウス（温度と反応の速さの式）",
      href: "/learn/nobel/arrhenius",
    },
    { label: "アイントホーフェン（心電図）", href: "/learn/nobel/einthoven" },
    { label: "ヒル（筋肉の熱）", href: "/learn/nobel/hill" },
    { label: "ハイマンス（呼吸の調節）", href: "/learn/nobel/heymans" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1920」",
      url: "https://www.nobelprize.org/prizes/medicine/1920/summary/",
    },
    {
      label: "NobelPrize.org「August Krogh – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1920/krogh/facts/",
    },
    {
      label: "NobelPrize.org「August Krogh – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1920/krogh/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
