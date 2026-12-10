import type { NobelLaureate } from "../types";

// ニールス・ボーア（1922年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1922年の summary、授賞式のスピーチ、息子オーゲ・ボーアの facts）で確かめた（2026-12-04）。
// 研究所は biographical に「1920年から所長」とある。戦争中のことは「スウェーデンへのがれ、戦争の最後の2年をイギリスとアメリカですごした」とだけある（年は書かれていない）。
// ラザフォードの原子模型の年、フランク＝ヘルツの実験、ハフニウム、アインシュタインとの論争、サッカー、ボーリウムは、読めたページにないので書かない。
// ノーベル財団の賞金の表（今回の表は一部の年だけ）に1922年を入れていないので、「賞金の重み」は出ない。

export const BOHR: NobelLaureate = {
  id: "bohr",
  group: "world",
  name: "ニールス・ボーア",
  reading: "にーるす・ぼーあ",
  nameEn: "Niels Henrik David Bohr",
  year: 1922,
  field: "physics",
  share: 1,
  motivationEn:
    "for his services in the investigation of the structure of atoms and of the radiation emanating from them",
  motivationJa:
    "原子の構造と、原子から出る放射（光）についての研究（単独受賞）",
  living: false,
  hitokoto:
    "原子の中の電子は、決まった軌道しか回れない。軌道から軌道へとびうつるとき、その差のエネルギーが光になる。そう考えて、原子の出す光のなぞを解いた人。",
  photo: {
    src: "/media/nobel/bohr.jpg",
    width: 853,
    height: 1200,
    alt: "背広にネクタイをしめた、わかいころのボーアの白黒の肖像写真",
    caption: "ニールス・ボーア（1922年ごろ）",
    credit: {
      via: "Wikimedia Commons",
      author: "撮影者不明",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:Niels_Bohr.jpg",
    },
  },
  data: [
    ["生まれ", "1885年10月7日、デンマークのコペンハーゲン"],
    ["亡くなった日", "1962年11月18日、コペンハーゲン"],
    ["受賞", "1922年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "コペンハーゲン大学"],
    [
      "学び",
      "コペンハーゲン大学で1909年に修士、1911年に博士。1911年の秋にイギリスのケンブリッジ（J.J.トムソン）、1912年の春にマンチェスター（ラザフォード）へ",
    ],
    [
      "しごと",
      "1916年 コペンハーゲン大学の理論物理学の教授。1920年から亡くなるまで、理論物理学研究所（いまのニールス・ボーア研究所）の所長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ラザフォードの実験から、原子は、プラスの電気をもつ小さな「原子核」のまわりを、マイナスの電気をもつ電子が回っているものだと考えられるようになった。ところが、これには大きなこまりごとがあった。それまでの電気と光の理論によれば、回っている電子は光を出してエネルギーを失い、うずをまいて原子核に落ちこんでしまうはずだ。しかも、そのとき出る光は、色がなめらかにつながったものになる。じっさいの原子はつぶれないし、光らせた気体が出す光は、とびとびの決まった色の線だけだ。1885年、スイスのバルマーは、水素の出す線の色のならびに、かんたんな式があることを見つけていたが、なぜそうなるのかはわからなかった。",
      fig: "bohr-collapse",
    },
    {
      title: "どう考えたか",
      body: "1913年、ボーアは水素原子について、大たんな考えを出した。電子は、どこでも回れるわけではない。決まった軌道（とびとびの決まったエネルギー）だけがゆるされていて、そこを回っているあいだは光を出さない。電子がエネルギーの高い軌道から低い軌道へとびうつるとき、その差のエネルギーが、光として出ていく。光のエネルギーは、プランクの定数 h に、光の振動数をかけたものだ。プランクとアインシュタインの「量子」の考えを、原子の中にもちこんだのである。",
      fig: "bohr-orbits",
    },
    {
      title: "どう確かめられたか",
      body: "この考えで計算すると、水素が出す光の線の色が、ぴたりと出てきた。軌道の半径は、1、4、9…の割合で大きくなる。バルマーの式に出てくる定数（リュードベリ定数）も、ボーアは、すでに知られていたほかの数から計算してみせた。実験で測った値とのちがいは、わずか1%だった。授賞式のスピーチは、原子の化学的な性質が、いちばん外がわの電子の軌道によって決まることにもふれている。",
      fig: "bohr-lines",
    },
  ],
  stories: [
    {
      title: "アインシュタインと同じ日に",
      body: "1922年12月10日の授賞式。スピーチは、光のつぶの考えを出したアインシュタインが「きょうノーベル賞を授けられた」とのべてから、ボーアの仕事を紹介した。1年おくれになったアインシュタインの1921年の賞と、ボーアの1922年の賞は、同じ日に授けられたのである。",
    },
    {
      title: "世界じゅうから人が集まる研究所",
      body: "ボーアが1920年から所長をつとめたコペンハーゲンの理論物理学研究所は、ノーベル財団によると「伝説的な研究の場」になり、量子物理学が発展する中心になった。いまは、ニールス・ボーア研究所とよばれている。",
      image: {
        src: "/media/nobel/bohr-institute.jpg",
        width: 1200,
        height: 790,
        alt: "道路ぞいに立つ、うすい色の壁と赤い屋根の3階建ての建物",
        caption: "コペンハーゲン大学のニールス・ボーア研究所（2005年）",
        credit: {
          via: "Wikimedia Commons",
          author: "Thue",
          license: "パブリックドメイン",
          source:
            "https://commons.wikimedia.org/wiki/File:Niels_Bohr_Institute_1.jpg",
        },
      },
    },
    {
      title: "親子でノーベル賞",
      body: "ボーアは1912年に結婚し、6人の息子が生まれた。そのうちの1人、オーゲ・ボーアも理論物理学者になり、父のあとをついで研究所の所長になった。オーゲは、原子核の研究で1975年のノーベル物理学賞を受けている。父のニールスが受賞した1922年は、オーゲが生まれた年でもある。",
    },
    {
      title: "戦争と、原子力の平和利用",
      body: "第二次世界大戦のあいだ、ボーアはデンマークからスウェーデンへのがれ、戦争の最後の2年をイギリスとアメリカですごした。戦後は、原子の物理を平和のために使うことに力をそそぎ、1950年6月9日には、国際連合にあてて公開の手紙を書いた。",
    },
    {
      title: "学者の一家",
      body: "父のクリスチャン・ボーアは、コペンハーゲン大学の生理学の教授だった。弟のハラルは、のちに数学の教授になっている。",
    },
  ],
  impact: {
    lead: "ボーアの原子の考えは、量子物理学の出発点の1つになりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "理論と実験のちがい",
        value: "わずか1%",
        note: "ボーアが、すでに知られていた数から計算したリュードベリ定数は、実験で測った値と1%しかちがわなかった。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1922年 物理学賞）",
          url: "https://www.nobelprize.org/prizes/physics/1922/ceremony-speech/",
        },
      },
      {
        label: "元素の性質",
        value: "物理と化学をつなぐ",
        note: "ノーベル財団の経歴ページは、ボーアの原子の模型が、いまも元素の物理的・化学的な性質を説明するのに役立っていると書いている。",
        source: {
          label: "NobelPrize.org「Niels Bohr – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1922/bohr/biographical/",
        },
      },
      {
        label: "原子核の理解",
        value: "核分裂のしくみ",
        note: "ボーアはのちに、原子核を液体のしずくにたとえる理論を進めた。この理論は、1939年にハーンとシュトラスマンが見つけた核分裂のしくみを理解する助けになった。",
        source: {
          label: "NobelPrize.org「Niels Bohr – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1922/bohr/biographical/",
        },
      },
    ],
    moneyNote:
      "この研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "オーゲ・ボーア（息子・1975年 物理学賞）", href: "/learn/nobel/abohr" },
    { label: "中学理科（原子のつくり）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・原子の構造）", href: "/learn/ko-rika" },
    {
      label: "アインシュタイン（同じ日に受賞）",
      href: "/learn/nobel/einstein",
    },
    { label: "湯川秀樹（原子核の中の力）", href: "/learn/nobel/yukawa" },
    { label: "福井謙一（電子の軌道と化学反応）", href: "/learn/nobel/fukui" },
    { label: "ラザフォード（原子核の考え）", href: "/learn/nobel/rutherford" },
    {
      label: "フランク（電子と原子の衝突の実験）",
      href: "/learn/nobel/franck",
    },
    { label: "ハイゼンベルク（量子力学）", href: "/learn/nobel/heisenberg" },
    { label: "パウリ（排他原理）", href: "/learn/nobel/pauli" },
    {
      label: "ランダウ（コペンハーゲンで学んだ）",
      href: "/learn/nobel/landau",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Niels Bohr – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1922/bohr/facts/",
    },
    {
      label: "NobelPrize.org「Niels Bohr – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1922/bohr/biographical/",
    },
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1922」",
      url: "https://www.nobelprize.org/prizes/physics/1922/summary/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1922年 物理学賞）",
      url: "https://www.nobelprize.org/prizes/physics/1922/ceremony-speech/",
    },
    {
      label: "NobelPrize.org「Aage N. Bohr – Facts」",
      url: "https://www.nobelprize.org/prizes/physics/1975/bohr/facts/",
    },
  ],
  checkedAt: "2026-12-04",
};
