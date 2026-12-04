import type { NobelLaureate } from "../types";

// 北川進（2025年 化学賞。ロブソン、ヤギーと3人で受賞、取り分は3分の1）。
// 事実は nobelprize.org（facts、popular information、All Nobel Prizes 2025）、科学技術振興機構（JST）の経歴ページ、サイエンスポータル（JST、2025年12月8日。本人の講演の記録）、京都大学 iCeMS のニュース、日本学術振興会のページで確かめた（2026-12-04）。
// ノーベル財団の facts に亡くなった日の記載がないので存命としてあつかい、肖像写真と私生活はのせない。
// 1992年の所属は資料によってちがう（ノーベル財団は近畿大学、JST・学振は東京都立大学）ので、1992年の場所は書かない。
// ノーベル財団の賞金の表（2021年の価値）に2025年がないので、「賞金の重み」は出ない。

export const KITAGAWA: NobelLaureate = {
  id: "kitagawa",
  name: "北川進",
  reading: "きたがわ すすむ",
  nameEn: "Susumu Kitagawa",
  year: 2025,
  field: "chemistry",
  share: 1 / 3,
  motivationEn: "for the development of metal–organic frameworks",
  motivationJa:
    "金属と有機分子でできた、すきまのある骨組み「金属有機構造体（MOF）」の開発（3人の共同受賞）",
  living: true,
  hitokoto:
    "金属のイオンと有機分子を組み合わせて、目に見えない小さな穴が無数にあいた結晶をつくった人。穴に気体を出し入れできることを示した。",
  data: [
    ["生まれ", "1951年7月4日、京都"],
    ["受賞", "2025年 ノーベル化学賞（ロブソン、ヤギーと3人で、3分の1ずつ）"],
    ["受賞のときの所属", "京都大学"],
    [
      "大学",
      "1974年 京都大学工学部（石油化学科）を卒業。1979年 京都大学大学院の博士課程を修了、工学博士",
    ],
    [
      "研究の場所",
      "近畿大学、東京都立大学をへて京都大学。2007年から物質－細胞統合システム拠点（iCeMS）、2017年から高等研究院の特別教授、2024年から理事・副学長",
    ],
    [
      "そのほかの賞",
      "2009年 日本化学会賞、2011年 紫綬褒章、2013年 江崎玲於奈賞、2016年 日本学士院賞",
    ],
  ],
  steps: [
    {
      title: "何がわからなかったか",
      body: "金属のイオンを「つなぎ目」に、炭素でできた長い分子を「棒」にして組み立てると、中にすきまのある骨組みができる。1989年、オーストラリアのロブソンが、銅のイオンと4本うでの分子でそういう結晶をつくった。けれどもロブソンの骨組みはぐらぐらで、こわれやすかった。多くの化学者は「役に立たない」と考えた。すきまのある材料なら、すでにゼオライトや活性炭がある。なぜ新しい材料がいるのか、と問われた。",
      fig: "kitagawa-frame",
    },
    {
      title: "どう考えたか",
      body: "北川は、密につまった材料をつくろうとしていた。ところが、できた結晶の構造をしらべると、穴の中に小さな分子（アセトン）が入っていた。この「穴」こそおもしろいのではないか。北川はそこから、穴のあいた骨組みの研究へ向きを変えた。ノーベル財団の解説によると、北川の初期の材料は不安定で使い道もなく、研究費の申請は何度もことわられたという。",
      fig: "kitagawa-gas",
    },
    {
      title: "どう確かめられたか",
      body: "1997年、北川たちは、コバルト・ニッケル・亜鉛のイオンと「4,4′-ビピリジン」という分子で、通り道のある立体の骨組みをつくった。水をぬいて乾かしても骨組みはこわれず、メタン・窒素・酸素を吸いこみ、また出すことができた。形は変わらなかった。1998年には、やわらかく形を変える骨組みもつくれるはずだ、という見通しを日本化学会の雑誌に書き、のちにそれを実現した。アメリカのヤギーは1999年に、空にしても300℃までこわれない「MOF-5」をつくっている。",
      fig: "kitagawa-area",
    },
  ],
  stories: [
    {
      title: "「無用の用」",
      body: "北川のモットーは、中国の古典『荘子』の「無用の用」。役に立たないと見えるものに、じつは役目がある、という考えだ。講演によると、北川はこのことばを湯川秀樹の本で読んだ。穴という「何もないところ」を生かす研究に、ぴったり重なる。",
    },
    {
      title: "清水寺の舞台のように",
      body: "北川は講演で、この骨組みを、くぎを使わずに139本のケヤキの柱を組んだ清水寺の舞台にたとえている。金属のイオンと有機分子は、あらかじめ「どうつながるか」が決まっていて、まぜるとひとりでに組み上がる。",
      image: {
        src: "/media/nobel/kitagawa-kiyomizu.jpg",
        width: 1200,
        height: 900,
        alt: "大きな屋根の本堂と、木々の上に張り出した舞台。舞台の下に、組まれた柱が見える",
        caption: "清水寺の本堂と舞台。くぎを使わずに柱を組んでいる",
        credit: {
          via: "Wikimedia Commons",
          author: "KENPEI",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Kiyomizu-dera_hondo.jpg",
        },
      },
    },
    {
      title: "1ミクロンの結晶に100万個の穴",
      body: "サイエンスポータルの記事には、「1ミクロンの結晶に100万個の穴」という説明がある。1ミクロンは1ミリの1000分の1。目には見えない小さなつぶの中に、それだけの数の部屋がある。",
    },
    {
      title: "3人の役わり",
      body: "ノーベル財団の解説では、ロブソンが最初の考えと結晶（1989年）を出し、北川が気体の出し入れとやわらかい骨組みを、ヤギーがじょうぶな骨組みと設計のしかたを進めた、と紹介されている。「金属有機構造体（MOF）」という名前は、ヤギーが1995年の論文でつけた。",
    },
  ],
  impact: {
    lead: "この材料は、気体を「ためる・分ける・とりのぞく」ことに使われはじめています。資料に書かれている、公表された事実だけをのせます。",
    items: [
      {
        label: "つくられた種類",
        value: "数万種類",
        note: "ノーベル財団の解説は、化学者たちがこれまでに数万種類の金属有機構造体を設計してきたと書いている。",
        source: {
          label: "NobelPrize.org「Popular information」（2025年 化学賞）",
          url: "https://www.nobelprize.org/prizes/chemistry/2025/popular-information/",
        },
      },
      {
        label: "表面の広さ",
        value: "1グラムでサッカー場1面以上",
        note: "北川の講演の記録によると、1グラムあたりの表面の広さは、活性炭がサッカー場のおよそ半分、ゼオライトがバスケットボールのコート1面ほど、北川たちの材料はサッカー場1面以上。",
        source: {
          label: "サイエンスポータル（JST、2025年12月8日）",
          url: "https://scienceportal.jst.go.jp/explore/highlight/20251208_e01/index.html",
        },
      },
      {
        label: "使い道の例",
        value: "水・二酸化炭素・半導体のガス・くだもの",
        note: "ノーベル財団の解説は、砂漠の空気から水を集める、二酸化炭素をつかまえる（カナダの工場で試験）、半導体づくりに使う有毒なガスを閉じこめる、くだものが出すエチレンをとらえて熟すのをおそくする、などの例をあげている。",
        source: {
          label: "NobelPrize.org「Popular information」（2025年 化学賞）",
          url: "https://www.nobelprize.org/prizes/chemistry/2025/popular-information/",
        },
      },
    ],
    moneyNote:
      "この研究の経済効果や市場の大きさを金額で示した資料は、今回読んだ範囲では見つかりませんでした。アオハルラーンでは金額を作らず、公表されていることだけをのせています。また、ノーベル財団の賞金の表（2021年の価値に直したもの）に2025年がないため、「賞金の重み」も出していません。",
  },
  related: [
    { label: "中学理科（原子・分子、気体の性質）", href: "/learn/chu-rika" },
    { label: "高校理科（化学・金属イオンと錯体）", href: "/learn/ko-rika" },
    {
      label: "吉野彰（2019年 化学賞）",
      href: "/learn/nobel/yoshino",
    },
    {
      label: "湯川秀樹（「無用の用」を本に書いた人）",
      href: "/learn/nobel/yukawa",
    },
  ],
  sources: [
    {
      label: "NobelPrize.org「Susumu Kitagawa – Facts」",
      url: "https://www.nobelprize.org/prizes/chemistry/2025/kitagawa/facts/",
    },
    {
      label: "NobelPrize.org「Popular information」（2025年 化学賞）",
      url: "https://www.nobelprize.org/prizes/chemistry/2025/popular-information/",
    },
    {
      label: "科学技術振興機構（JST）「北川進博士の経歴」",
      url: "https://www.jst.go.jp/topics/nobel/2025/kitagawa.html",
    },
    {
      label: "サイエンスポータル（JST、2025年12月8日。講演の記録）",
      url: "https://scienceportal.jst.go.jp/explore/highlight/20251208_e01/index.html",
    },
    {
      label: "京都大学 iCeMS のニュース（2025年10月8日）",
      url: "https://www.icems.kyoto-u.ac.jp/en/news/6321",
    },
    {
      label: "日本学術振興会のページ（2025年10月9日）",
      url: "https://www.jsps.go.jp/j-topics/2025/1009.html",
    },
  ],
  checkedAt: "2026-12-04",
};
