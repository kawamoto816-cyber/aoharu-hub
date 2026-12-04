import type { NobelLaureate } from "../types";

// C.V.ラマン（1930年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1930年の summary、授賞式のスピーチ）で確かめた（2026-12-04）。
// 「アジアで初めて」「インドで初めて」の科学の受賞者という言い方は、読めたページにないので書かない。
// 1921年の船旅と海の青さの話、クリシュナンの名前、インドの楽器の研究は、読めたページにないので書かない（楽器はバイオリンのなかまだけ）。
// 授賞式に出たかどうかは、読めたページではっきりしないので書かない。
// ノーベル財団の賞金の表（今回の表は一部の年だけ）に1930年を入れていないので、「賞金の重み」は出ない。

export const RAMAN: NobelLaureate = {
  id: "raman",
  group: "world",
  name: "C.V.ラマン",
  reading: "しー・ぶい・らまん",
  nameEn: "Sir Chandrasekhara Venkata Raman",
  year: 1930,
  field: "physics",
  share: 1,
  motivationEn:
    "for his work on the scattering of light and for the discovery of the effect named after him",
  motivationJa:
    "光の散乱についての研究と、彼の名がついた効果（ラマン効果）の発見（単独受賞）",
  living: false,
  hitokoto:
    "物にあたって散らばった光の中に、ほんの少しだけ色の変わった光がまじっていることを見つけた、インドの物理学者。その光は、分子の形を知る手がかりになった。",
  photo: {
    src: "/media/nobel/raman.jpg",
    width: 900,
    height: 1350,
    alt: "白いターバンを巻き、背広にネクタイすがたのラマンの白黒の肖像写真",
    caption: "C.V.ラマン（1930年）",
    credit: {
      via: "Wikimedia Commons",
      author: "ノーベル財団",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Sir_CV_Raman.JPG",
    },
  },
  data: [
    ["生まれ", "1888年11月7日、インドのティルチラーパッリ"],
    ["亡くなった日", "1970年11月21日、インドのバンガロール"],
    ["受賞", "1930年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "カルカッタ大学（インド）"],
    [
      "学び",
      "1902年 マドラスのプレジデンシー・カレッジに入学。1904年に学士（物理で1位、金メダル）、1907年に修士",
    ],
    [
      "しごと",
      "1907年 インド政府の財務省につとめながら、カルカッタの研究所で実験。1917年 カルカッタ大学の物理学の教授、1933年 バンガロールのインド理科大学院の教授、1948年から自分でつくったラマン研究所の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "光は、空気や水などの小さなつぶにあたると、あちこちに散らばる（散乱）。空が青く見えるのも、この散乱のためだと、レイリーらが説明していた。このような散乱では、散らばった光は、ふつうはもとの光と同じ色（同じ波長）をしている。ラマンは、散乱のきまりに、説明しきれない、ずれがあることに目をつけた。",
      fig: "raman-scatter",
    },
    {
      title: "どう考えたか",
      body: "ラマンは1922年ごろから、仲間たちといっしょに、液体や気体による光の散乱を調べつづけた。強い水銀灯の光を、フィルターで1つの色だけにしぼって物質に当て、散らばった光を「分光器」という、光を色ごとに分ける道具で調べた。1928年2月28日、もとの光の線の両がわに、新しい、くっきりした線があらわれることを見つけた。散乱された光の中に、もとの光にはない色がまじっていたのだ。",
      fig: "raman-lines",
    },
    {
      title: "どう確かめられたか",
      body: "ラマンは、たくさんの物質で調べ、どれでも同じことがおこるのを確かめた。新しい線は、もとの線を動かすと、同じ間かくを保ったままいっしょに動いた。ラマンはこれを、光と分子のあいだでエネルギーがやりとりされるため、と量子の考えで説明した。発見は「新しい放射」という題で、インドの物理の雑誌に発表された。",
      fig: "raman-energy",
    },
  ],
  stories: [
    {
      title: "役所につとめながら研究",
      body: "ラマンは大学を出たあと、インド政府の財務省につとめた。そのあいだも、カルカッタの「インド科学振興協会」の実験室で研究をつづけた。1917年に、カルカッタ大学の新しい物理学の教授になった。",
    },
    {
      title: "バイオリンの研究も",
      body: "ラマンは一生を通じて、光（光学）と音（音響学）の両方を研究した。バイオリンのなかまの楽器が、どうやって音を出すのかについての研究もある。",
    },
    {
      title: "雑誌も研究所もつくった",
      body: "ラマンは1926年に、物理の雑誌『インディアン・ジャーナル・オブ・フィジックス』をはじめ、編集をつとめた。1948年からは、自分でつくり、お金も出したバンガロールのラマン研究所の所長になった。",
    },
    {
      title: "ダイヤモンドや真珠の光",
      body: "ラマンは、ダイヤモンドや、オパール、真珠のようにきらきらと色が変わって見えるものの光、それに人の目のしくみなど、光と色についてはば広く研究した。",
    },
  ],
  impact: {
    lead: "ラマン効果は、物質の中を見る新しい道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "分子の形を知る",
        value: "とても大きな意味",
        note: "授賞式のスピーチは、ラマン線の発見は、分子の構造を知るうえで、とても大きな意味をもつことがわかった、とのべている。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1930年 物理学賞）",
          url: "https://www.nobelprize.org/prizes/physics/1930/ceremony-speech/",
        },
      },
      {
        label: "物質のつくりへの新しい道",
        value: "赤外線ではむずかしい分子のふるえも",
        note: "授賞式のスピーチは、ラマン効果によって、赤外線では調べにくい分子のふるえも調べられるようになり、物質のつくりを知る新しい道がひらけた、とのべている。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1930年 物理学賞）",
          url: "https://www.nobelprize.org/prizes/physics/1930/ceremony-speech/",
        },
      },
    ],
    moneyNote:
      "ラマン効果の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（光の性質）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・光の波と粒）", href: "/learn/ko-rika" },
    { label: "ボーア（原子のモデル）", href: "/learn/nobel/bohr" },
    { label: "アインシュタイン（光の粒）", href: "/learn/nobel/einstein" },
  ],
  sources: [
    {
      label: "NobelPrize.org「Sir C.V. Raman – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1930/raman/facts/",
    },
    {
      label: "NobelPrize.org「Sir C.V. Raman – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1930/raman/biographical/",
    },
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1930」",
      url: "https://www.nobelprize.org/prizes/physics/1930/summary/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1930年 物理学賞）",
      url: "https://www.nobelprize.org/prizes/physics/1930/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-04",
};
