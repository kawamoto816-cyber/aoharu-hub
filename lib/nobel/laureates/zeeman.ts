import type { NobelLaureate } from "../types";

// ゼーマン（1902年 物理学賞、ローレンツと2人で等分）。「世界の受賞者」。ローレンツは「いっしょに受賞」として同じページで説明する。
// 事実は nobelprize.org（ゼーマンとローレンツの facts・biographical、1902年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。
// 「異常ゼーマン効果」はくわしく書かない（のちにボーアの原子論などで説明された、とだけ）。授賞式に出たかは書かない。

export const ZEEMAN: NobelLaureate = {
  id: "zeeman",
  group: "world",
  name: "ゼーマン",
  reading: "ぜーまん",
  nameEn: "Pieter Zeeman",
  year: 1902,
  field: "physics",
  share: 0.5,
  motivationEn:
    "in recognition of the extraordinary service they rendered by their researches into the influence of magnetism upon radiation phenomena",
  motivationJa:
    "磁気が光などの放射にあたえる影響を調べた、すぐれた研究をたたえて（先生のローレンツと2人で受賞）",
  living: false,
  hitokoto:
    "磁石の力の中に光源を置くと、光のスペクトルの線が何本かに分かれることを見つけた人。先生のローレンツの電子論がそれを説明し、光と電気・磁気のつながりがはっきりした。",
  photo: {
    src: "/media/nobel/zeeman.jpg",
    width: 680,
    height: 969,
    alt: "めがねをかけた若い男性の白黒の肖像",
    caption: "ゼーマン（1902年、ノーベル賞のときの肖像）",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Pieter_Zeeman,_portrait_on_the_occasion_of_the_Nobel_Prize_1902.jpg",
    },
  },
  data: [
    ["生まれ", "1865年5月25日、オランダ・ゼーラント州のゾンネマイレ"],
    ["亡くなった日", "1943年10月9日、アムステルダム"],
    ["受賞", "1902年 ノーベル物理学賞（ローレンツと2人で受賞）"],
    ["受賞のときの所属", "アムステルダム大学"],
    [
      "学び",
      "1885年 ライデン大学（カマーリング・オンネスとローレンツに学ぶ）。1893年 博士",
    ],
    [
      "しごと",
      "1890年 ローレンツの助手、1897年 アムステルダム大学の講師、1908年 物理学実験室の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ファラデーは、磁気が光の偏光の向きを回すことを見つけ、マクスウェルは光を電磁波と考えた。では、光を出す「もと」そのものに、磁気は影響するのか。ファラデーが最後に取り組んだこの実験は、うまくいかなかった。",
      fig: "zeeman-question",
    },
    {
      title: "どう考えたか",
      body: "1896年の夏、ゼーマンはマクスウェルの理論をたよりに、ファラデーの最後の実験をもう一度取り上げた。何度も失敗したあと、磁場の中に置いた光源の光をスペクトルに分けると、1本の線が何本かの線に分かれることを見つけた。これが「ゼーマン効果」だ。",
      fig: "zeeman-split",
    },
    {
      title: "どう確かめられたか",
      body: "先生のローレンツは、1892年に発表した電子論で、この現象を説明した。そのうえ、ゼーマンがまだ気づいていなかった細かい点（分かれた線の光の振動の向き）まで予想し、のちにゼーマンが確かめた。授賞式のスピーチは、理論が実験にとってどれほど大切かを示すみごとな例だとたたえている。",
      fig: "zeeman-pair",
    },
  ],
  stories: [
    {
      title: "先生と助手",
      body: "ゼーマンはライデン大学でローレンツに学び、1890年にローレンツの助手になった。ノーベル財団のページは、ローレンツをゼーマンの「メンター（導き手）」と書いている。",
    },
    {
      title: "ローレンツと「電子」",
      body: "ノーベル財団の経歴ページは、電子という考えはローレンツにさかのぼると書いている。ローレンツは1878年、24歳でライデン大学の理論物理学の教授になった。",
    },
    {
      title: "相対性理論への道",
      body: "ローレンツが1904年に示した「ローレンツ変換」は、動く物体がわずかにちぢむと考えるもので、アインシュタインの特殊相対性理論への道を開いた、と経歴ページは書いている。",
    },
    {
      title: "ゼーマン研究所",
      body: "1923年、ゼーマンのために新しい研究室がつくられた。いまはアムステルダム大学のゼーマン研究所になっている。",
    },
  ],
  impact: {
    lead: "ゼーマン効果は、光を出すものの正体を調べる手がかりになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "光を出すつぶ",
        value: "マイナスの電気をもつ",
        note: "ゼーマンの発見で、光を出すつぶがマイナスの電気をもち、電気の量と重さの比が思ったより大きいことがわかった。",
        source: {
          label: "NobelPrize.org「Hendrik A. Lorentz – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1902/lorentz/biographical/",
        },
      },
      {
        label: "その後の説明",
        value: "原子論・量子論へ",
        note: "あとで見つかった、もっとふくざつな分かれ方（異常ゼーマン効果）は、ボーアの原子論や量子論、電子のスピンの考えで説明された。",
        source: {
          label: "NobelPrize.org「Pieter Zeeman – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1902/zeeman/biographical/",
        },
      },
    ],
    moneyNote:
      "ゼーマン効果の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（光と音・電流と磁界）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・電磁気と原子）", href: "/learn/ko-rika" },
    { label: "J.J.トムソン（電子の発見）", href: "/learn/nobel/jjthomson" },
    { label: "アインシュタイン（光電効果）", href: "/learn/nobel/einstein" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1902」",
      url: "https://www.nobelprize.org/prizes/physics/1902/summary/",
    },
    {
      label: "NobelPrize.org「Pieter Zeeman – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1902/zeeman/facts/",
    },
    {
      label: "NobelPrize.org「Pieter Zeeman – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1902/zeeman/biographical/",
    },
    {
      label: "NobelPrize.org「Hendrik A. Lorentz – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1902/lorentz/facts/",
    },
    {
      label: "NobelPrize.org「Hendrik A. Lorentz – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1902/lorentz/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1902年 物理学賞）",
      url: "https://www.nobelprize.org/prizes/physics/1902/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};
