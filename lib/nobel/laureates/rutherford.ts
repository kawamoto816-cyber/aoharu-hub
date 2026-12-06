import type { NobelLaureate } from "../types";

// アーネスト・ラザフォード（1908年 化学賞、単独）。「世界の受賞者」。
// 事実は nobelprize.org（facts、biographical、1908年の summary、授賞式のスピーチ）で確かめた（2026-12-04）。
// アルファ線・ベータ線を示した年は、facts が1899年、biographical が1898年。年は書かず「1890年代の終わり」とする。
// 原子核の考えは、biographical のとおり1910年の研究から生まれたと書く。ガイガー・マースデン、金箔の実験というよび名、ロイズとの実験、「半減期」という言葉、陽子の名づけは、読めたページにないので書かない。
// 窒素が酸素に変わることを確かめたのはブラケット（霧箱）と、biographical の書き方にそって書く。
// ノーベル財団の賞金の表（今回の表は一部の年だけ）に1908年を入れていないので、「賞金の重み」は出ない。

export const RUTHERFORD: NobelLaureate = {
  id: "rutherford",
  group: "world",
  name: "アーネスト・ラザフォード",
  reading: "あーねすと・らざふぉーど",
  nameEn: "Ernest Rutherford",
  year: 1908,
  field: "chemistry",
  share: 1,
  motivationEn:
    "for his investigations into the disintegration of the elements, and the chemistry of radioactive substances",
  motivationJa:
    "元素がこわれて別の元素に変わることと、放射性物質の化学についての研究（単独受賞）",
  living: false,
  hitokoto:
    "元素は変わらないもの、という化学の常識をくつがえし、放射性の元素はこわれて別の元素に変わることを示した人。のちに原子の中心に「原子核」があることも見ぬいた。",
  photo: {
    src: "/media/nobel/rutherford.jpg",
    width: 895,
    height: 1200,
    alt: "口ひげをたくわえ、背広を着たラザフォードの白黒の肖像写真",
    caption: "アーネスト・ラザフォード",
    credit: {
      via: "Wikimedia Commons",
      author: "George Grantham Bain Collection（アメリカ議会図書館）",
      license: "パブリックドメイン",
      source:
        "https://commons.wikimedia.org/wiki/File:Ernest_Rutherford_LOC.jpg",
    },
  },
  data: [
    ["生まれ", "1871年8月30日、ニュージーランドのネルソン"],
    ["亡くなった日", "1937年10月19日、イギリスのケンブリッジ"],
    ["受賞", "1908年 ノーベル化学賞（単独受賞）"],
    ["受賞のときの所属", "ヴィクトリア大学（マンチェスター）の物理学の教授"],
    [
      "学び",
      "ネルソンの学校、ニュージーランド大学のカンタベリー・カレッジで学ぶ。1894年に奨学金でイギリスのケンブリッジへ。キャベンディッシュ研究所で J.J.トムソンのもとで研究",
    ],
    [
      "しごと",
      "1898年 カナダのマギル大学の教授、1907年 イギリスのマンチェスター大学の教授、1919年 ケンブリッジ大学のキャベンディッシュ教授（トムソンのあと）。1931年に男爵",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "ベクレルは、ウランがひとりでに目に見えない線を出していることを見つけた。キュリー夫妻は、トリウム、ラジウム、ポロニウムも同じような線を出すことを示した。けれども、その線はいったい何なのか。どうして物質から、エネルギーがわき出てくるのか。そのころの化学では、元素は、それ以上分けることも変えることもできないものと考えられていた。",
      fig: "rutherford-rays",
    },
    {
      title: "どう考えたか",
      body: "1890年代の終わり、ラザフォードは、ウランから出る線には、性質のちがう2種類があることを示し、アルファ線とベータ線と名づけた。カナダのマギル大学では、トリウムがガスのようなもの（トリウムのエマナチオン）を出していることを見つけた。どうやら、もとのトリウムとはちがう物質が生まれている。1902年、ラザフォードは化学者のソディといっしょに、大たんな考えを出した。放射性の元素は、線を出しながらこわれて、別の元素に変わっていく。",
      fig: "rutherford-change",
    },
    {
      title: "どう確かめられたか",
      body: "この「崩壊説」をもとに、つぎつぎと新しい放射性の物質が見つかり、それぞれが変化のどの段階にあたるのかが決められていった。ラジウムからは、少なくとも7つの段階をへて、ほかの物質へ変わっていく。ラムゼーとソディは、ラジウムからヘリウムが生まれることを示した。それぞれの放射性の元素には、決まった「平均の寿命」があり、数秒のものから何十億年のものまである。授賞式のスピーチは、この考えが「おどろくほど早く」受け入れられたとのべている。",
      fig: "rutherford-chain",
    },
  ],
  stories: [
    {
      title: "物理学者の化学賞",
      body: "ラザフォードは物理学の教授だったが、受けたのは化学賞だった。授賞式のスピーチは、「この研究は物理学者が物理のやり方でおこなったものだが、化学にとっての意味がとても大きい」とのべている。原子と元素が化学で分けられる最後の単位だ、という古い見方をくつがえしたからである。",
    },
    {
      title: "原子の中心に「核」がある",
      body: "ノーベル賞のあと、マンチェスターで、ラザフォードはアルファ線が物にあたってはねかえるようすを調べた。そこから1910年に、原子の中心には、小さくて重い「原子核」がある、という考えにたどりついた。ノーベル財団は、これを彼の物理学への「いちばん大きな貢献」と書いている。",
    },
    {
      title: "元素を人の手で変える",
      body: "1919年、ラザフォードは、アルファ線を窒素などの軽い元素に当てると、その原子核がこわれて、速い陽子が飛び出すことを見つけた。のちにブラケットが、霧箱という装置を使って、窒素が酸素の一種に変わっていることを確かめた。",
    },
    {
      title: "教え子たちもノーベル賞",
      body: "ラザフォードがひきいたケンブリッジのキャベンディッシュ研究所からは、チャドウィック、ブラケット、コッククロフトとウォルトンなど、のちのノーベル賞の受賞者がつぎつぎと生まれた。1912年には、わかいボーアがマンチェスターにやってきて、ラザフォードの原子核の考えに量子の考えを合わせた。",
    },
    {
      title: "ウェストミンスター寺院に",
      body: "ラザフォードは1931年、「ネルソンとケンブリッジのラザフォード男爵」になった。1937年に亡くなり、遺灰はロンドンのウェストミンスター寺院におさめられた。",
    },
  ],
  impact: {
    lead: "ラザフォードの研究は、化学と物理学の両方で、原子の見方を大きく変えました。資料に書かれていることだけをのせます。",
    items: [
      {
        label: "化学の新しい出発",
        value: "元素は変わる",
        note: "授賞式のスピーチは、崩壊説とその実験の土台を、化学の「新しい出発」とよび、原子と元素が分けられる最後の単位だという古い見方をくつがえしたとのべている。",
        source: {
          label: "NobelPrize.org「Award ceremony speech」（1908年 化学賞）",
          url: "https://www.nobelprize.org/prizes/chemistry/1908/ceremony-speech/",
        },
      },
      {
        label: "原子番号",
        value: "1913年、モーズリー",
        note: "ノーベル財団の経歴ページによると、1913年、モーズリーはラザフォードの方法を使って、元素に原子番号をわりあてた。",
        source: {
          label: "NobelPrize.org「Ernest Rutherford – Biographical」",
          url: "https://www.nobelprize.org/prizes/chemistry/1908/rutherford/biographical/",
        },
      },
    ],
    moneyNote:
      "この研究の経済効果を金額で示した公的な資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。",
  },
  related: [
    { label: "中学理科（原子・分子、放射線）", href: "/learn/chu-rika" },
    {
      label: "高校理科（化学・原子の構造、物理・原子核）",
      href: "/learn/ko-rika",
    },
    { label: "マリー・キュリー（放射能の研究）", href: "/learn/nobel/curie" },
    {
      label: "ボーア（ラザフォードのもとで学んだ人）",
      href: "/learn/nobel/bohr",
    },
    { label: "湯川秀樹（原子核の中の力）", href: "/learn/nobel/yukawa" },
    {
      label: "J.J.トムソン（ラザフォードの先生・電子の発見）",
      href: "/learn/nobel/jjthomson",
    },
    { label: "ソディ（同位体）", href: "/learn/nobel/soddy" },
    { label: "C・T・R・ウィルソン（霧箱）", href: "/learn/nobel/ctrwilson" },
    { label: "チャドウィック（中性子）", href: "/learn/nobel/chadwick" },
    { label: "ヘヴェシー（同位体のトレーサー）", href: "/learn/nobel/hevesy" },
    {
      label: "コッククロフト（加速器で原子核を変えた）",
      href: "/learn/nobel/cockcroft",
    },
    {
      label: "ホフスタッター（電子で原子核の中を調べる）",
      href: "/learn/nobel/hofstadter",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Ernest Rutherford – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/1908/rutherford/facts/",
    },
    {
      label: "NobelPrize.org「Ernest Rutherford – Biographical」",
      url: "https://www.nobelprize.org/prizes/chemistry/1908/rutherford/biographical/",
    },
    {
      label: "NobelPrize.org「The Nobel Prize in Chemistry 1908」",
      url: "https://www.nobelprize.org/prizes/chemistry/1908/summary/",
    },
    {
      label: "NobelPrize.org「Award ceremony speech」（1908年 化学賞）",
      url: "https://www.nobelprize.org/prizes/chemistry/1908/ceremony-speech/",
    },
  ],
  checkedAt: "2026-12-04",
};
