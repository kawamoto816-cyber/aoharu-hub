import type { NobelLaureate } from "../types";

// アレニウス（1903年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1903年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。
// 電離説の年は facts「1883年」、biographical「1884年の博士論文」、スピーチ「1880年ごろ」でちがう → 本文は「1884年の博士論文」で書く。
// アレニウスの式（反応の速さ）、「温室効果」という言葉は読んだページにない。CO2 と気候は biographical の「大気のCO2の量が気候に大事だという理論」だけを、年をつけずに書く。
// 写真は Smithsonian Institution の「既知の著作権の制限なし」（Flickr Commons）。授賞式に出たかは書かない。

export const ARRHENIUS: NobelLaureate = {
  id: "arrhenius",
  group: "world",
  name: "アレニウス",
  reading: "あれにうす",
  nameEn: "Svante Arrhenius",
  year: 1903,
  field: "chemistry",
  share: 1,
  motivationEn:
    "in recognition of the extraordinary services he has rendered to the advancement of chemistry by his electrolytic theory of dissociation",
  motivationJa:
    "電離説によって化学の進歩に大きく役立ったことをたたえて（単独受賞）",
  living: false,
  hitokoto:
    "塩などの電解質は、水にとけると＋と－の「イオン」に分かれる、という電離説をとなえた人。博士論文ははじめ認められなかったが、のちに化学の土台になった。",
  photo: {
    src: "/media/nobel/arrhenius.jpg",
    width: 700,
    height: 979,
    alt: "白い口ひげの年配の男性の、セピア色の肖像",
    caption: "アレニウス",
    credit: {
      via: "Wikimedia Commons",
      author: "Smithsonian Institution",
      license: "既知の著作権の制限なし",
      source:
        "https://commons.wikimedia.org/wiki/File:Portrait_of_Svante_Arrhenius_(1859-1927),_Chemist_and_Physicist_(2536015089)_(cropped).jpg",
    },
  },
  data: [
    ["生まれ", "1859年2月19日、スウェーデンのヴィク"],
    ["亡くなった日", "1927年10月2日、ストックホルム"],
    ["受賞", "1903年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "ストックホルム大学（当時はストックホルム高等学校）"],
    ["学び", "1876年 ウプサラ大学で数学・化学・物理学。1884年 博士論文"],
    [
      "しごと",
      "1895年 ストックホルム高等学校の物理学教授（1897〜1905年 学長）、1905年 ノーベル物理化学研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "塩などをとかした水には、電気が流れる。では、水の中で、とけたものはどうなっているのか。電気を通すしくみは、はっきりしていなかった。",
      fig: "arrhenius-question",
    },
    {
      title: "どう考えたか",
      body: "アレニウスは、とかしたものの電気の通しやすさをくわしく調べた。そして1884年の博士論文で、電解質は水にとけると、＋と－のイオンに、ある程度分かれる（電離する）と結論した。",
      fig: "arrhenius-ions",
    },
    {
      title: "どう確かめられたか",
      body: "この論文は、ウプサラ大学でははじめ価値が十分に理解されなかった。でもオストワルトがその大切さを認め、ウプサラまで会いに来た。授賞式のスピーチによると、新しい理論が受け入れられるまでには、10年以上の議論があった。",
      fig: "arrhenius-timeline",
    },
  ],
  stories: [
    {
      title: "ヨーロッパの研究室をめぐる",
      body: "1886年からの奨学金で、リガのオストワルト、グラーツのボルツマン、アムステルダムのヴァント・ホッフなど、ヨーロッパの研究者のもとで研究した。",
    },
    {
      title: "空気と気候",
      body: "ノーベル財団の経歴ページによると、アレニウスは、大気の中の二酸化炭素の量が気候にとって大事だ、という理論も考えた。",
    },
    {
      title: "スウェーデン初の物理化学の講師",
      body: "1884年、アレニウスはウプサラ大学で、スウェーデンで初めての物理化学の講師になった。",
    },
  ],
  impact: {
    lead: "電離説は、水にとけたものの化学を理解する土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "認められるまで",
        value: "10年以上",
        note: "授賞式のスピーチは、新しい理論が受け入れられるまでに10年以上の議論があったとのべている。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1903年 化学賞）",
          url: "https://www.nobelprize.org/prizes/chemistry/1903/ceremony-speech/",
        },
      },
      {
        label: "ほかの理論の支え",
        value: "ヴァント・ホッフ",
        note: "スピーチは、アレニウスの理論が、ヴァント・ホッフの理論が広く認められるのに役立ったとのべている。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1903年 化学賞）",
          url: "https://www.nobelprize.org/prizes/chemistry/1903/ceremony-speech/",
        },
      },
    ],
    moneyNote:
      "電離説の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（水溶液とイオン）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・電解質と電離）", href: "/learn/ko-rika" },
    { label: "オストワルト（触媒）", href: "/learn/nobel/ostwald" },
    {
      label: "ファント・ホッフ（立体化学と浸透圧）",
      href: "/learn/nobel/vanthoff",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1903」",
      url: "https://www.nobelprize.org/prizes/chemistry/1903/summary/",
    },
    {
      label: "NobelPrize.org「Svante Arrhenius – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1903/arrhenius/facts/",
    },
    {
      label: "NobelPrize.org「Svante Arrhenius – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1903/arrhenius/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1903年 化学賞）",
      url: "https://www.nobelprize.org/prizes/chemistry/1903/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};
