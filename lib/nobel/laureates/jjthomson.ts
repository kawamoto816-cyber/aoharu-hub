import type { NobelLaureate } from "../types";

// J.J.トムソン（1906年 物理学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（biographical、1906年の summary、授賞式のスピーチ）で確かめた（2026-12-05）。facts のページは読めなかった。
// 亡くなった場所は読めたページにないので書かない。受賞のときの所属は、biographical の「1884〜1918年 キャベンディッシュ教授」から、ケンブリッジ大学と書く。
// 「ぶどうパン（プラムプディング）模型」、「コーパスル」というよび名、ノーベル賞をとった教え子の数、授賞式に出たかは、読めたページにないので書かない。
// 電場・磁場で曲げた実験のくわしい中身も、読めたページに書かれていないので、図では「波か、つぶか」の問いだけにする。
// ノーベル財団の賞金の表（今回の表は一部の年だけ）に1906年を入れていないので、「賞金の重み」は出ない。

export const JJTHOMSON: NobelLaureate = {
  id: "jjthomson",
  group: "world",
  name: "J.J.トムソン",
  reading: "じぇー・じぇー・とむそん",
  nameEn: "Joseph John Thomson",
  year: 1906,
  field: "physics",
  share: 1,
  motivationEn:
    "in recognition of the great merits of his theoretical and experimental investigations on the conduction of electricity by gases",
  motivationJa:
    "気体の中を電気が流れるしくみについての、理論と実験の両方での大きな功績をたたえて（単独受賞）",
  living: false,
  hitokoto:
    "ガラス管の中を飛ぶ「陰極線」の正体が、原子よりずっと小さい、マイナスの電気をもったつぶ「電子」であることを明らかにした人。原子はそれ以上分けられない、という考えをくつがえした。",
  photo: {
    src: "/media/nobel/jjthomson.jpg",
    width: 700,
    height: 783,
    alt: "めがねをかけ、口ひげのある男性の白黒の肖像",
    caption: "J.J.トムソン（1896年の雑誌にのった肖像）",
    credit: {
      via: "Wikimedia Commons",
      author: "The Electrician（1896年）",
      license: "パブリックドメイン",
      source: "https://commons.wikimedia.org/wiki/File:JJ_Thomson.jpg",
    },
  },
  data: [
    ["生まれ", "1856年12月18日、イギリスのマンチェスター近くのチータム・ヒル"],
    ["亡くなった日", "1940年8月30日"],
    ["受賞", "1906年 ノーベル物理学賞（単独受賞）"],
    ["受賞のときの所属", "ケンブリッジ大学（キャベンディッシュ研究所）"],
    [
      "学び",
      "1870年 マンチェスターのオーエンズ・カレッジ、1876年 ケンブリッジ大学のトリニティ・カレッジ",
    ],
    [
      "しごと",
      "1884年 ケンブリッジ大学のキャベンディッシュ実験物理学教授（レイリーのあと。1918年まで）、1918年 トリニティ・カレッジの学寮長",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "空気をぬいたガラス管に強い電気を流すと、マイナスの電極（陰極）から、目に見えない「陰極線」が出る。その正体や、気体の中を電気がどう流れるのかは、まだよくわかっていなかった。",
      fig: "jjthomson-tube",
    },
    {
      title: "どう考えたか",
      body: "トムソンは、ケンブリッジのキャベンディッシュ研究所で、教え子たちといっしょに陰極線を調べた。陰極線は、マイナスの電気をもったつぶの流れだと考え、つぶが決まった力を受けたときの重さと速さを調べていった。ノーベル財団の経歴ページは、この陰極線の研究を「生涯でいちばんみごとな仕事」とよび、それが電子の発見につながったと書いている。",
      fig: "jjthomson-mass",
    },
    {
      title: "どう確かめられたか",
      body: "1897年4月30日、トムソンはロンドンの王立研究所の講演で、この発見を発表した。授賞式のスピーチによると、つぶ1つがもつ電気の量を考えに入れると、その重さは、それまで知られていたいちばん軽い水素の原子の、およそ1000分の1しかなかった。原子よりずっと小さなつぶ「電子」が、物質の中にあったのだ。",
      fig: "jjthomson-timeline",
    },
  ],
  stories: [
    {
      title: "電気の量もはかった",
      body: "授賞式のスピーチによると、トムソンは、雲（小さな水のつぶ）ができるしくみを使って、つぶ1つがもつ電気の量をはかる方法も考えた。これには、C.T.R.ウィルソンの研究が使われた。",
    },
    {
      title: "親子でノーベル賞",
      body: "トムソンの息子ジョージ・パジェット・トムソンも物理学者になり、1937年にノーベル物理学賞を受けた。",
    },
    {
      title: "ファラデーとマクスウェルにつづく",
      body: "授賞式のスピーチは、トムソンを、電気と磁気の研究で知られるイギリスの先輩、ファラデーとマクスウェルの足あとをりっぱにたどる人、とたたえている。",
    },
    {
      title: "ナイトの称号",
      body: "トムソンは1908年にナイトの称号を受け、1916年から1920年まで、イギリスの王立協会の会長をつとめた。",
    },
  ],
  impact: {
    lead: "電子の発見は、原子の中をさぐる物理学の出発点になりました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "原子より小さなつぶ",
        value: "水素の原子の約1000分の1",
        note: "授賞式のスピーチは、陰極線のつぶの重さが、それまで知られていたいちばん軽い水素の原子より、およそ1000倍も小さいことがわかったとのべている。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1906年 物理学賞）",
          url: "https://www.nobelprize.org/prizes/physics/1906/ceremony-speech/",
        },
      },
      {
        label: "原子のつくりへの手がかり",
        value: "1904年の講義",
        note: "ノーベル財団の経歴ページは、トムソンの1904年の講義に、原子のつくりについての大事な考えがふくまれていたと書いている。",
        source: {
          label: "NobelPrize.org「J.J. Thomson – Biographical」",
          url: "https://www.nobelprize.org/prizes/physics/1906/thomson/biographical/",
        },
      },
    ],
    moneyNote:
      "電子の発見の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（電流と電子）", href: "/learn/chu-rika" },
    { label: "高校理科（物理・電子と原子）", href: "/learn/ko-rika" },
    { label: "ラザフォード（原子核の発見）", href: "/learn/nobel/rutherford" },
    { label: "ボーア（原子のモデル）", href: "/learn/nobel/bohr" },
    { label: "リチャードソン（熱電子）", href: "/learn/nobel/richardson" },
    {
      label: "G・P・トムソン（息子・電子の回折）",
      href: "/learn/nobel/gpthomson",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「J.J. Thomson – Biographical」",
      url: "https://www.nobelprize.org/prizes/physics/1906/thomson/biographical/",
    },
    {
      label: "NobelPrize.org「The Nobel Prize in Physics 1906」",
      url: "https://www.nobelprize.org/prizes/physics/1906/summary/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1906年 物理学賞）",
      url: "https://www.nobelprize.org/prizes/physics/1906/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-05",
};
