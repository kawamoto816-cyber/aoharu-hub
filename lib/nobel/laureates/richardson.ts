import type { NobelLaureate } from "../types";

// オーエン・リチャードソン（1928年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1928年の summary）で確かめた（2026-12-05）。
// summary によると、1928年の物理学賞は1年あとにまわされ、1929年にさずけられた。
// 「真空管」は読んだページに名前がないので書かず、facts の「電話線などで信号を強める」の言い方にする。
// 亡くなった場所は facts だけなので書かない。法則の式は書かず、温度とのかかわりだけを書く。

export const RICHARDSON: NobelLaureate = {
  id: "richardson",
  group: "world",
  name: "オーエン・リチャードソン",
  reading: "おーえん・りちゃーどそん",
  nameEn: "Owen Willans Richardson",
  year: 1928,
  field: "physics",
  share: 1,
  motivationEn:
    "for his work on the thermionic phenomenon and especially for the discovery of the law named after him",
  motivationJa:
    "熱電子の現象の研究、とくに自分の名前がついた法則の発見に対して（単独受賞）",
  living: false,
  hitokoto:
    "熱い金属から電子が飛び出す「熱電子」のしくみを説明した人。温度が上がると、飛び出す電子がどれだけふえるかを法則にまとめた。",
  photo: {
    src: "/media/nobel/richardson.jpg",
    width: 280,
    height: 396,
    alt: "男性の白黒の肖像写真",
    caption: "オーエン・リチャードソン（1928年）",
    credit: {
      via: "Wikimedia Commons（Les Prix Nobel）",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Owen_Richardson.jpg",
    },
  },
  data: [
    ["生まれ", "1879年4月26日、イギリスのデューズベリー"],
    ["亡くなった日", "1959年2月15日"],
    [
      "受賞",
      "1928年 ノーベル物理学賞（単独受賞。実際にさずけられたのは1929年）",
    ],
    ["受賞のときの所属", "ロンドン大学（キングス・カレッジ）"],
    ["学び", "ケンブリッジ大学トリニティ・カレッジ（1900年 卒業）"],
    [
      "しごと",
      "1906年 アメリカのプリンストン大学の教授、1914年 ロンドンのキングス・カレッジの教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "金属の線が熱くなって光りだすと、まわりの空気が電気をおびる。なぜそうなるのかは、はっきりわかっていなかった。",
      fig: "richardson-glow",
    },
    {
      title: "どう考えたか",
      body: "リチャードソンは1901年、こう説明した。金属が熱せられると、中の電子が元気になって原子からはなれ、金属の外へ飛び出す。飛び出した電子が、空気を電気をおびたものにするのだ。",
      fig: "richardson-out",
    },
    {
      title: "どう確かめられたか",
      body: "リチャードソンは、飛び出す電子の量が温度とどうかかわるかを、法則として式にまとめた。1901年11月25日、ケンブリッジの学会で発表した。この法則は「リチャードソンの法則」とよばれる。",
      fig: "richardson-law",
    },
  ],
  stories: [
    {
      title: "電話線の信号を強める",
      body: "熱い金属から電子が飛び出すしくみは、電話線などで電気の信号を強めるのに使われるようになった。",
    },
    {
      title: "アメリカの大学で",
      body: "1906年から1913年の終わりまで、アメリカのプリンストン大学で教授をつとめた。熱電子のほか、光電効果や磁石の性質も研究した。",
    },
    {
      title: "物理学者の義理の兄弟",
      body: "1906年、ケンブリッジで同じ時期に学んだ物理学者H・A・ウィルソンのきょうだいのリリアンと結婚した。1939年には、イギリスのナイトの位をさずけられた。",
    },
  ],
  impact: {
    lead: "熱電子のしくみは、電気の信号を強める技術に使われました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "法則の発表",
        value: "1901年",
        note: "ケンブリッジの学会で、温度と電子の量の法則を発表した。",
        source: {
          label: "NobelPrize.org「Owen Willans Richardson – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1928/richardson/biographical/",
        },
      },
      {
        label: "本『熱い物体からの電気の放出』",
        value: "1916年",
        note: "熱電子の研究をまとめた本（1921年に第2版）。",
        source: {
          label: "NobelPrize.org「Owen Willans Richardson – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1928/richardson/biographical/",
        },
      },
    ],
    moneyNote:
      "熱電子の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（電流と電子）", href: "/learn/chu-rika" },
    { label: "J・J・トムソン（電子の発見）", href: "/learn/nobel/jjthomson" },
    { label: "アインシュタイン（光電効果）", href: "/learn/nobel/einstein" },
    { label: "デヴィッソン（教え子）", href: "/learn/nobel/davisson" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1928」",
      url: "https://www.nobelprize.org/prizes/physics/1928/summary/",
    },
    {
      label: "NobelPrize.org「Owen Willans Richardson – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1928/richardson/facts/",
    },
    {
      label: "NobelPrize.org「Owen Willans Richardson – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1928/richardson/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
