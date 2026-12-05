import type { NobelLaureate } from "../types";

// ジョン・コッククロフト（1951年 物理学賞、半分。のこり半分はウォルトン）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1951年の summary）で確かめた（2026-12-05）。
// 亡くなった場所は facts だけなので書かない。戦争中の仕事や、軍・原子力の組織での仕事は書かない。
// 加速器の電圧の数字はページにないので書かない。
// 写真は1951年の肖像（スウェーデンの写真の保護期間が切れたパブリックドメイン、ノーベル財団）。

export const COCKCROFT: NobelLaureate = {
  id: "cockcroft",
  group: "world",
  name: "ジョン・コッククロフト",
  reading: "じょん・こっくくろふと",
  nameEn: "John Douglas Cockcroft",
  year: 1951,
  field: "physics",
  share: 1 / 2,
  motivationEn:
    "for their pioneer work on the transmutation of atomic nuclei by artificially accelerated atomic particles",
  motivationJa:
    "人工的に速くした粒を使って、原子核を別の原子核に変える先がけの研究をしたことに対して（ウォルトンと半分ずつ）",
  living: false,
  hitokoto:
    "ウォルトンとともに、陽子を強い電気で速くする「加速器」をつくり、リチウムの原子核をこわして2つのアルファ粒子に変えた人。",
  photo: {
    src: "/media/nobel/cockcroft.jpg",
    width: 280,
    height: 396,
    alt: "めがねをかけ、ほほに手をあてた男性の白黒の肖像写真",
    caption: "ジョン・コッククロフト（1951年）",
    credit: {
      via: "Wikimedia Commons",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Cockcroft.jpg",
    },
  },
  data: [
    ["生まれ", "1897年5月27日、イギリスのトッドモーデン"],
    ["亡くなった日", "1967年9月18日"],
    ["受賞", "1951年 ノーベル物理学賞（ウォルトンとともに。半分）"],
    ["受賞のときの所属", "イギリスの原子力研究所（ハーウェル）"],
    [
      "学び",
      "マンチェスターで数学と電気工学、ケンブリッジ大学（1924年 数学の試験）",
    ],
    [
      "しごと",
      "1924年 ケンブリッジのキャベンディッシュ研究所でラザフォードのもとで研究、1939年 ケンブリッジ大学の教授、1959年 ケンブリッジ大学チャーチル・カレッジの学寮長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ラザフォードは、放射性の物質から出るアルファ粒子をぶつけて、窒素を酸素に変えた。しかし、アルファ粒子では、ごくわずかな種類の原子核の反応しか起こせなかった。",
      fig: "cockcroft-question",
    },
    {
      title: "どう考えたか",
      body: "1928年から、コッククロフトはウォルトンとともに、強い電気の力で陽子をとても速くする装置「加速器」をつくった。もっと奥まで届く粒をつくろうとした。",
      fig: "cockcroft-accel",
    },
    {
      title: "どう確かめられたか",
      body: "1932年、速くした陽子をリチウムにぶつけると、リチウムの原子核が分かれて、2つのアルファ粒子ができた。人工的に速くした粒で、原子核を別の原子核に変えることに成功した。",
      fig: "cockcroft-split",
    },
  ],
  stories: [
    {
      title: "綿の会社の家に生まれて",
      body: "何代も続く、綿の製品をつくる家に生まれた。",
    },
    {
      title: "電気の会社で見習い",
      body: "マンチェスターで電気工学を学んだあと、電気の会社で2年間、見習いとして働いた。その後ケンブリッジ大学で数学を学んだ。",
    },
    {
      title: "カピッツァとも研究",
      body: "ケンブリッジでは、はじめカピッツァとともに、強い磁場ととても低い温度の研究をした。1933年には、陽子を使って人工の放射能もつくり出した。",
    },
  ],
  impact: {
    lead: "加速器で原子核を変えることを示し、原子核の研究の新しい道具をつくりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "リチウムの原子核を変える",
        value: "1932年",
        note: "速くした陽子をぶつけ、リチウムの原子核を2つのアルファ粒子に変えた。",
        source: {
          label: "NobelPrize.org「John Cockcroft – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1951/cockcroft/facts/",
        },
      },
      {
        label: "名誉博士",
        value: "およそ19の大学",
        note: "およそ19の大学から名誉博士の学位を受けた。",
        source: {
          label: "NobelPrize.org「John Cockcroft – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1951/cockcroft/biographical/",
        },
      },
    ],
    moneyNote:
      "加速器の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（物理・原子核）", href: "/learn/ko-rika" },
    {
      label: "ラザフォード（ケンブリッジでの先生）",
      href: "/learn/nobel/rutherford",
    },
    {
      label: "チャドウィック（中性子を発見）",
      href: "/learn/nobel/chadwick",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1951」",
      url: "https://www.nobelprize.org/prizes/physics/1951/summary/",
    },
    {
      label: "NobelPrize.org「John Cockcroft – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1951/cockcroft/facts/",
    },
    {
      label: "NobelPrize.org「John Cockcroft – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1951/cockcroft/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
