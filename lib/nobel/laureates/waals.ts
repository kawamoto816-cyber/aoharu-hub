import type { NobelLaureate } from "../types";

// ファン・デル・ワールス（1910年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1910年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。
// 状態方程式の式そのものは読んだページにないので、式は書かず「分子の大きさ」と「引き合う力」を入れた、とだけ書く。
// 「1万気圧以上」「海のいちばん深いところの約10倍」は授賞式のスピーチの言い方。
// 授賞式に出たかは書かない。

export const WAALS: NobelLaureate = {
  id: "waals",
  group: "world",
  name: "ファン・デル・ワールス",
  reading: "ふぁん・でる・わーるす",
  nameEn: "Johannes Diderik van der Waals",
  year: 1910,
  field: "physics",
  share: 1,
  motivationEn: "for his work on the equation of state for gases and liquids",
  motivationJa: "気体と液体の状態方程式の研究に対して（単独受賞）",
  living: false,
  hitokoto:
    "分子の大きさと、分子どうしが引き合う力を考えに入れて、気体と液体の両方にあてはまる式（状態方程式）をつくった人。気体と液体は、つながった同じものだと示した。",
  photo: {
    src: "/media/nobel/waals.jpg",
    width: 400,
    height: 452,
    alt: "めがねと白いあごひげの年配の男性の白黒の肖像",
    caption: "ファン・デル・ワールス",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不明",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Johannes_Diderik_van_der_Waals.jpg",
    },
  },
  data: [
    ["生まれ", "1837年11月23日、オランダのライデン"],
    ["亡くなった日", "1923年3月8日、アムステルダム"],
    ["受賞", "1910年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "アムステルダム大学"],
    [
      "学び",
      "学校の先生をしながら、1862〜65年 ライデン大学で学ぶ。1873年 博士（気体と液体の状態のつながりについて）",
    ],
    [
      "しごと",
      "1864年 デーフェンテルの学校の先生、1866年 ハーグの学校の校長、1876年 アムステルダム大学の最初の物理学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "気体を強くおしちぢめると、それまでの気体の法則からずれる。また1869年、アンドリュースの実験で、ある温度（臨界温度）より上では、液体が気体へとつながって変わることが示された。気体と液体はどんな関係なのか。",
      fig: "waals-gap",
    },
    {
      title: "どう考えたか",
      body: "ファン・デル・ワールスは、分子にはそれぞれ大きさ（体積）があること、そして分子どうしが引き合う力があることを、式に入れた。いまこの力は「ファン・デル・ワールス力」とよばれている。",
      fig: "waals-molecule",
    },
    {
      title: "どう確かめられたか",
      body: "1873年の博士論文で、気体と液体の両方にあてはまる状態方程式を示し、2つの状態はつながっていて、もとは同じものだとのべた。1880年には「対応状態の法則」を発表し、臨界点の値がわかれば、ほかの物質のふるまいも計算できるようにした。",
      fig: "waals-critical",
    },
  ],
  stories: [
    {
      title: "古典語がなくて入試を受けられず",
      body: "大学に入るのに必要な古典語を学んでいなかったので、はじめは大学の試験を受けられなかった。学校の先生をしながら大学の講義を聞き、のちに法律が変わって試験を受けられるようになった。",
    },
    {
      title: "水の中の大きな圧力",
      body: "授賞式のスピーチによると、ふつうの温度の水の中の分子が引き合う力による圧力を計算し、1万気圧以上とした。これは、知られている海のいちばん深いところの水圧の約10倍だという。",
    },
    {
      title: "ヘリウムを液体にする道しるべ",
      body: "biographical によると、対応状態の法則は、1898年のデュワーによる水素の液化や、1908年のカメルリング・オネスによるヘリウムの液化の実験の道しるべになった。",
    },
  ],
  impact: {
    lead: "気体と液体を1つの式でとらえた考え方は、気体を冷やして液体にする技術の土台になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "状態方程式",
        value: "1873年",
        note: "博士論文で、気体と液体の両方にあてはまる状態方程式を示した。",
        source: {
          label: "NobelPrize.org「Johannes Diderik van der Waals – Facts」",
          url: "https://www.nobelprize.org/prizes/physics/1910/waals/facts/",
        },
      },
      {
        label: "水の中の圧力",
        value: "1万気圧以上",
        note: "ふつうの温度の水について計算した、分子が引き合う力による圧力。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1910年 物理学賞）",
          url: "https://www.nobelprize.org/prizes/physics/1910/ceremony-speech/",
        },
      },
    ],
    moneyNote:
      "状態方程式の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（状態変化）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・気体の性質）", href: "/learn/ko-rika" },
    {
      label: "ファント・ホッフ（アムステルダム大学の同僚）",
      href: "/learn/nobel/vanthoff",
    },
    {
      label: "カメルリング・オネス（ヘリウムの液化）",
      href: "/learn/nobel/onnes",
    },
    {
      label: "ブリッジマン（とても高い圧力の研究）",
      href: "/learn/nobel/bridgman",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1910」",
      url: "https://www.nobelprize.org/prizes/physics/1910/summary/",
    },
    {
      label: "NobelPrize.org「Johannes Diderik van der Waals – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1910/waals/facts/",
    },
    {
      label: "NobelPrize.org「Johannes Diderik van der Waals – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1910/waals/biographical/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1910年 物理学賞）",
      url: "https://www.nobelprize.org/prizes/physics/1910/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};
