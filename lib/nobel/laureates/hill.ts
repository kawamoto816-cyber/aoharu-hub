import type { NobelLaureate } from "../types";

// アーチボルド・ヴィヴィアン・ヒル（1922年 生理学・医学賞、マイヤーホフと2人で受賞）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1922年の summary）で確かめた（2026-12-05）。
// summary によると、1922年の生理学・医学賞は1年あとにまわされ、1923年にさずけられた。
// 「熱電対」という道具の名前は読んだページにないので書かない（biographical は「0.003℃の変化を100分の数秒ではかった」）。

export const HILL: NobelLaureate = {
  id: "hill",
  group: "world",
  name: "アーチボルド・ヒル",
  reading: "あーちぼるど・ひる",
  nameEn: "Archibald Vivian Hill",
  year: 1922,
  field: "medicine",
  share: 1 / 2,
  motivationEn:
    "for his discovery relating to the production of heat in the muscle",
  motivationJa:
    "筋肉で熱が生まれることについての発見に対して（ドイツのマイヤーホフと2人で受賞）",
  living: false,
  hitokoto:
    "筋肉が動くときに出る、ほんのわずかな熱をはかって、筋肉のエネルギーのしくみを調べた人。筋肉は、動くときと、あとで回復するときの2つの段階にわかれていることを示した。",
  photo: {
    src: "/media/nobel/hill.jpg",
    width: 400,
    height: 501,
    alt: "白髪の男性の白黒の肖像写真",
    caption: "アーチボルド・ヒル",
    credit: {
      via: "Wikimedia Commons（Wellcome Collection）",
      author: "Wellcome Collection",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Archibald_Vivian_Hill._Photograph._Wellcome_V0026552.jpg",
    },
  },
  data: [
    ["生まれ", "1886年9月26日、イギリスのブリストル"],
    ["亡くなった日", "1977年6月3日、イギリスのケンブリッジ"],
    [
      "受賞",
      "1922年 ノーベル生理学・医学賞（マイヤーホフと2人で受賞。実際にさずけられたのは1923年）",
    ],
    ["受賞のときの所属", "ロンドン大学"],
    ["学び", "ケンブリッジ大学で数学を学ぶ（1907年）。そのあと生理学へ"],
    [
      "しごと",
      "1920年 マンチェスター大学の教授、1923年 ロンドン大学ユニバーシティ・カレッジの教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "筋肉は、体の中の化学反応で得たエネルギーで動く。それまでは、筋肉の動きと化学反応は、同時にならんで起こると考えられていた。",
      fig: "hill-question",
    },
    {
      title: "どう考えたか",
      body: "ヒルは、カエルの筋肉が動くときに出る熱をはかった。その変化は、0.003℃ほどのわずかなもので、100分の数秒という短い時間に起こる。それを正確にはかる方法を工夫した。",
      fig: "hill-heat",
    },
    {
      title: "どう確かめられたか",
      body: "熱をはかると、化学反応は筋肉の動きよりおくれて起こることがわかった。筋肉の化学反応には、酸素がいらない「はたらく段階」と、酸素が必要な「回復する段階」がある。",
      fig: "hill-phases",
    },
  ],
  stories: [
    {
      title: "数学から生理学へ",
      body: "ケンブリッジ大学では数学を学び、とても優秀な成績だった。先生のすすめで、生理学の研究に進んだ。",
    },
    {
      title: "マイヤーホフとの協力",
      body: "1919年から、ドイツのマイヤーホフと、ずっと協力して筋肉の研究を進めた。2人は同じ年のノーベル賞を分けあった。",
    },
    {
      title: "神経にも熱",
      body: "のちには、神経を信号が伝わるときにも熱が生まれることを発見した。",
    },
  ],
  impact: {
    lead: "筋肉の熱の研究は、運動するときの体のしくみを考える土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "はかった温度の変化",
        value: "約0.003℃",
        note: "100分の数秒という短い時間に起こる変化をはかった。",
        source: {
          label: "NobelPrize.org「Archibald V. Hill – Biographical」",
          url: "https://www.nobelprize.org/prizes/medicine/1922/hill/biographical/",
        },
      },
      {
        label: "研究の始まり",
        value: "1910年代",
        note: "カエルの筋肉で、筋肉のエネルギーのしくみを調べた。",
        source: {
          label: "NobelPrize.org「Archibald V. Hill – Facts」",
          url: "https://www.nobelprize.org/prizes/medicine/1922/hill/facts/",
        },
      },
    ],
    moneyNote:
      "筋肉の熱の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（からだのしくみ）", href: "/learn/chu-rika" },
    { label: "高校理科（生物・筋肉とエネルギー）", href: "/learn/ko-rika" },
    { label: "クローグ（運動と毛細血管）", href: "/learn/nobel/krogh" },
    { label: "マイヤーホフ（筋肉の乳酸）", href: "/learn/nobel/meyerhof" },
    { label: "ホプキンズ（ビタミン）", href: "/learn/nobel/hopkins" },
    { label: "ガッサー（ヒルのもとで学んだ）", href: "/learn/nobel/gasser" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physiology or Medicine 1922」",
      url: "https://www.nobelprize.org/prizes/medicine/1922/summary/",
    },
    {
      label: "NobelPrize.org「Archibald V. Hill – Facts」",
      url: "https://www.nobelprize.org/prizes/medicine/1922/hill/facts/",
    },
    {
      label: "NobelPrize.org「Archibald V. Hill – Biographical」",
      url: "https://www.nobelprize.org/prizes/medicine/1922/hill/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
