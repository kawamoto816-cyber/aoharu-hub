import type { NobelLaureate } from "../types";

// ヴァルター・ネルンスト（1920年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1920年の summary）で確かめた（2026-12-05）。
// summary によると、1920年の化学賞は1年あとにまわされ、1921年にさずけられた。
// 熱定理（熱力学の第三法則）の年は、biographical が1906年、facts が1912年とちがうので、本文に年は書かない。
// 「ネルンストの式」という名前は読んだページにないので書かない。

export const NERNST: NobelLaureate = {
  id: "nernst",
  group: "world",
  name: "ヴァルター・ネルンスト",
  reading: "ゔぁるたー・ねるんすと",
  nameEn: "Walther Hermann Nernst",
  year: 1920,
  field: "chemistry",
  share: 1,
  motivationEn: "in recognition of his work in thermochemistry",
  motivationJa: "熱化学の研究をたたえて（単独受賞）",
  living: false,
  hitokoto:
    "とても低い温度（絶対零度の近く）での熱のふるまいから、化学反応がどこまで進むかを計算できるようにした人。この考えは「熱力学の第三法則」とよばれる。",
  photo: {
    src: "/media/nobel/nernst.jpg",
    width: 280,
    height: 396,
    alt: "めがねと口ひげの男性の白黒の肖像写真",
    caption: "ヴァルター・ネルンスト",
    credit: {
      via: "Wikimedia Commons",
      author: "作者不明",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Walther_Nernst_(Nobel).png",
    },
  },
  data: [
    ["生まれ", "1864年6月25日、プロイセンのブリーゼン（いまのポーランド）"],
    ["亡くなった日", "1941年11月18日、ドイツのツィーベレ（いまのポーランド）"],
    ["受賞", "1920年 ノーベル化学賞（単独受賞。実際にさずけられたのは1921年）"],
    ["受賞のときの所属", "ベルリン大学"],
    [
      "学び",
      "チューリッヒ、ベルリン、グラーツ（ボルツマンのもと）、ヴュルツブルク（1887年 博士）",
    ],
    [
      "しごと",
      "ライプツィヒでオストワルトのもとで研究、ゲッティンゲン大学、1905年 ベルリン大学の教授",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "化学反応は、どこまで進んで止まるのか（化学平衡）。それを、実験をしなくても計算で知ることができれば、工場でものをつくるときにとても役に立つ。けれど、そのための手がかりが足りなかった。",
      fig: "nernst-equilibrium",
    },
    {
      title: "どう考えたか",
      body: "ネルンストは、とても低い温度で物質がどうふるまうかに注目した。そして、絶対零度に近いところで出入りする熱から、反応で取り出せるいちばん大きな仕事を計算できるという考え（熱定理）を出した。",
      fig: "nernst-cold",
    },
    {
      title: "どう確かめられたか",
      body: "ベルリンの学生たちと、とても低い温度での固体の比熱などをはかった。熱定理によって、たくさんの化学反応の平衡が正確に計算できるようになり、アンモニアの合成の計算など、工業にも使われた。この考えは、熱力学の第三法則とよばれる。",
      fig: "nernst-third",
    },
  ],
  stories: [
    {
      title: "ネルンスト・ランプ",
      body: "陶器のような材料を光らせる、新しい電灯「ネルンスト・ランプ」を発明した。けれど、タンタルやタングステンのフィラメントの電球が登場して、広まらなかった。",
    },
    {
      title: "電気のピアノ",
      body: "響板のかわりに、ラジオの増幅器で音を大きくする電気ピアノもつくった。でも、音楽家たちには受け入れられなかった。",
    },
    {
      title: "戦争で失った息子たち",
      body: "2人の息子は、第一次世界大戦でなくなった。趣味は狩りと釣りだった。",
    },
  ],
  impact: {
    lead: "熱定理は、化学反応がどこまで進むかを計算する道具になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "工業での利用",
        value: "アンモニアの合成",
        note: "熱定理は、アンモニアの合成の計算など、工業にも使われた。",
        source: {
          label: "NobelPrize.org「Walther Nernst – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1920/nernst/biographical/",
        },
      },
      {
        label: "教科書『理論化学』",
        value: "第10版（1921年）",
        note: "1893年に出版し、版を重ねた。",
        source: {
          label: "NobelPrize.org「Walther Nernst – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1920/nernst/biographical/",
        },
      },
    ],
    moneyNote:
      "熱化学の研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "高校理科（化学・化学平衡）", href: "/learn/ko-rika" },
    {
      label: "オストワルト（化学平衡と反応の速さ）",
      href: "/learn/nobel/ostwald",
    },
    { label: "アレニウス（電離の理論）", href: "/learn/nobel/arrhenius" },
    { label: "ベルギウス（石炭から油）", href: "/learn/nobel/bergius" },
    { label: "ラングミュア（表面の化学）", href: "/learn/nobel/langmuir" },
    {
      label: "ジオーク（第三法則を実験でたしかめた）",
      href: "/learn/nobel/giauque",
    },
    {
      label: "ヒンシェルウッド（化学反応のしくみ）",
      href: "/learn/nobel/hinshelwood",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1920」",
      url: "https://www.nobelprize.org/prizes/chemistry/1920/summary/",
    },
    {
      label: "NobelPrize.org「Walther Nernst – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1920/nernst/facts/",
    },
    {
      label: "NobelPrize.org「Walther Nernst – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1920/nernst/biographical/",
    },
  ],
  checkedAt: "2026-12-05",
};
