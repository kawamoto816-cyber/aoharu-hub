import type { NobelLaureate } from "../types";

// マンフレート・アイゲン（1967年 化学賞、半分。のこり半分はノーリッシュとポーター）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1967年の summary）で確かめた（2026-12-06）。
// 「緩和法」ということばは賞の説明にないので使わない。はかれた時間のはんいは biographical のことば（1秒から1ナノ秒）。
// 亡くなった場所は facts だけなので書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない。

export const EIGEN: NobelLaureate = {
  id: "eigen",
  group: "world",
  name: "マンフレート・アイゲン",
  reading: "まんふれーと・あいげん",
  nameEn: "Manfred Eigen",
  year: 1967,
  field: "chemistry",
  share: 1 / 2,
  motivationEn:
    "for their studies of extremely fast chemical reactions, effected by disturbing the equilibrium by means of very short pulses of energy",
  motivationJa:
    "とても短いエネルギーのパルスで、つり合いの状態をみだすことによる、とても速い化学反応の研究に対して（ノーリッシュ、ポーターとともに）",
  living: false,
  hitokoto:
    "音の波などを使って、1秒から10億分の1秒（1ナノ秒）という、とても速い化学反応をはかる方法をつくった、ドイツの化学者。",
  data: [
    ["生まれ", "1927年5月9日、ドイツのボーフム"],
    ["亡くなった日", "2019年2月6日"],
    ["受賞", "1967年 ノーベル化学賞（半分）"],
    [
      "受賞のときの所属",
      "マックス・プランク物理化学研究所（ドイツ、ゲッティンゲン）",
    ],
    ["学び", "1945年 ゲッティンゲン大学で物理と化学、1951年 博士"],
    ["しごと", "マックス・プランク物理化学研究所、1964年 所長"],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "化学反応では、原子や分子が組みかわって新しい形になる。その動きは、とても速く進むことがある。速すぎる反応は、どうやってはかればよいか。",
      fig: "eigen-fast",
    },
    {
      title: "どう考えたか",
      body: "1953年、アイゲンは、高い振動数の音の波を使って、塩が水にとけるような速い化学反応を起こす方法を考えた。音の波のエネルギーから、反応の速さを計算できた。",
      fig: "eigen-sound",
    },
    {
      title: "どう確かめられたか",
      body: "1953〜1963年に、1秒から1ナノ秒（10億分の1秒）までの、とても速い反応をはかる方法をいくつもつくった。電気の電圧が化学の変化にあたえる影響も調べた。",
      fig: "eigen-scale",
    },
  ],
  stories: [
    {
      title: "音楽家の子",
      body: "父は室内楽の音楽家だった。アイゲン自身も、空いた時間には熱心なアマチュアの音楽家だった。",
    },
    {
      title: "山登り",
      body: "休みのいちばんの楽しみは、山登りだった。",
    },
    {
      title: "毎年のボストン",
      body: "友人で研究仲間のド・メイエルと、ほぼ毎年ボストンへ行き、アメリカの神経学者や生化学者たちと話し合った。",
    },
  ],
  impact: {
    lead: "とても速い化学反応をはかる道をひらき、のちには生き物の化学の研究にも広げました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "音の波の方法",
        value: "1953年",
        note: "高い振動数の音の波で、速い反応を起こしてはかった。",
        source: {
          label: "NobelPrize.org「Manfred Eigen – Facts」",
          url: "https://www.nobelprize.org/prizes/chemistry/1967/eigen/facts/",
        },
      },
      {
        label: "はかれる時間",
        value: "1秒〜1ナノ秒",
        note: "1953〜1963年に、とても速い反応をはかる方法をいくつもつくった。",
        source: {
          label: "NobelPrize.org「Manfred Eigen – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1967/eigen/biographical/",
        },
      },
    ],
    moneyNote:
      "速い化学反応の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（化学変化）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・反応の速さ）", href: "/learn/ko-rika" },
    { label: "アレニウス（イオンと反応）", href: "/learn/nobel/arrhenius" },
    {
      label: "ヒンシェルウッド（反応の速さ）",
      href: "/learn/nobel/hinshelwood",
    },
    { label: "ノーリッシュ（同じ年に受賞）", href: "/learn/nobel/norrish" },
    { label: "ポーター（同じ年に受賞）", href: "/learn/nobel/porter" },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1967」",
      url: "https://www.nobelprize.org/prizes/chemistry/1967/summary/",
    },
    {
      label: "NobelPrize.org「Manfred Eigen – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1967/eigen/facts/",
    },
    {
      label: "NobelPrize.org「Manfred Eigen – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1967/eigen/biographical/",
    },
  ],
  checkedAt: "2026-12-06",
};
