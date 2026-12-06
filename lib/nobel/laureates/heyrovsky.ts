import type { NobelLaureate } from "../types";

// ヤロスラフ・ヘイロフスキー（1959年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1959年の summary）で確かめた（2026-12-06）。
// 「ポーラログラフ」という装置の名前や、共同研究者の名前は読んだページにないので書かない。
// 亡くなった場所は facts だけなので書かない。戦争中のこと、国の賞のことは書かない。
// 写真はチェコ科学アカデミーのヘイロフスキー物理化学研究所の資料（CC BY-SA 3.0）を切りぬいたもの。

export const HEYROVSKY: NobelLaureate = {
  id: "heyrovsky",
  group: "world",
  name: "ヤロスラフ・ヘイロフスキー",
  reading: "やろすらふ・へいろふすきー",
  nameEn: "Jaroslav Heyrovsky",
  year: 1959,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his discovery and development of the polarographic methods of analysis",
  motivationJa:
    "ポーラログラフ法という分析の方法の発見と、その発展に対して（単独受賞）",
  living: false,
  hitokoto:
    "液に電気を流して電流をはかるだけで、どんな物質がどれだけとけているかを調べる方法を生み出した、チェコの化学者。",
  photo: {
    src: "/media/nobel/heyrovsky.jpg",
    width: 280,
    height: 396,
    alt: "めがねをかけ、ネクタイをしめた男性の白黒の肖像写真",
    caption: "ヤロスラフ・ヘイロフスキー",
    credit: {
      via: "Wikimedia Commons",
      author: "チェコ科学アカデミー ヘイロフスキー物理化学研究所の資料",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Heyrovsky_Jaroslav_crop.jpg",
    },
  },
  data: [
    ["生まれ", "1890年12月20日、プラハ（今のチェコ）"],
    ["亡くなった日", "1967年3月27日"],
    ["受賞", "1959年 ノーベル化学賞（単独受賞）"],
    [
      "受賞のときの所属",
      "チェコスロバキア科学アカデミー ポーラログラフ研究所（プラハ）",
    ],
    [
      "学び",
      "プラハのチェコ大学、1910〜1914年 ロンドンのユニバーシティ・カレッジ。1918年 プラハで博士",
    ],
    [
      "しごと",
      "1922年 カレル大学の准教授、1926年 同じ大学で最初の物理化学の教授、1950年 新しくできたポーラログラフ研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "化学の変化と電気は、深くかかわっている。物質が電子を出したり受けとったりする反応（酸化と還元）がその例だ。液の中にどんな物質がどれだけとけているかを、電気ではかることはできないだろうか。",
      fig: "heyrovsky-question",
    },
    {
      title: "どう考えたか",
      body: "1922年、ヘイロフスキーは、液に2つの電極を入れて調べる方法を考え出した。電極の1つには、水銀が少しずつしたたり落ちる電極を使った。",
      fig: "heyrovsky-mercury",
    },
    {
      title: "どう確かめられたか",
      body: "電圧を上げていくと、物質ごとに決まった電圧のところで反応が起こり、電流が急にふえる。そのふえ方の高さは、その物質の量（濃さ）で決まる。電圧で物質の種類が、電流の高さで量がわかる。",
      fig: "heyrovsky-curve",
    },
  ],
  stories: [
    {
      title: "法学の先生の子",
      body: "プラハのチェコ大学でローマ法を教える教授の、5番目の子として生まれた。",
    },
    {
      title: "ロンドンで電気化学に出会う",
      body: "1910年から1914年まで、ロンドンのユニバーシティ・カレッジで、ラムゼーらのもとで学んだ。とくにドナン教授のもとでの電気化学の研究に心をひかれた。",
    },
    {
      title: "一生をかけた方法",
      body: "1922年にこの方法を生み出してからは、研究のすべてをこの新しい電気化学の分野の発展にささげ、チェコの研究者たちの一つの学派を育てた。",
    },
  ],
  impact: {
    lead: "電気をはかるだけで、液の中の物質の種類と量を調べる道を開きました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "方法を生み出した年",
        value: "1922年",
        note: "電気の測定で、液の中の物質の有無と量を調べる方法。",
        source: {
          label: "NobelPrize.org「Jaroslav Heyrovsky – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1959/heyrovsky/facts/",
        },
      },
      {
        label: "研究所",
        value: "1950年",
        note: "新しくできたポーラログラフ研究所の所長になった。",
        source: {
          label: "NobelPrize.org「Jaroslav Heyrovsky – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1959/heyrovsky/biographical/",
        },
      },
    ],
    moneyNote:
      "ポーラログラフ法の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（電池とイオン）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・酸化と還元）", href: "/learn/ko-rika" },
    { label: "ラムゼー（ロンドンでの先生）", href: "/learn/nobel/ramsay" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1959」",
      url: "https://www.nobelprize.org/prizes/chemistry/1959/summary/",
    },
    {
      label: "NobelPrize.org「Jaroslav Heyrovsky – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1959/heyrovsky/facts/",
    },
    {
      label: "NobelPrize.org「Jaroslav Heyrovsky – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1959/heyrovsky/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
