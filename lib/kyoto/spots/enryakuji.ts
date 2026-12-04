import type { KyotoSpot } from "../types";

// 比叡山延暦寺。事実は延暦寺の公式サイト（歴史・祖師・東塔・国宝根本中堂大改修）で確認（2026-12-03）。画像は Wikimedia Commons（作者・ライセンスは image.credit）。
// 大改修の終わりの時期は公式ページの中でも書き方が分かれるので、ページには書かない。

export const ENRYAKUJI: KyotoSpot = {
  id: "enryakuji",
  kind: "tera",
  name: "延暦寺",
  reading: "えんりゃくじ",
  formal: "比叡山延暦寺（天台宗総本山）",
  hitokoto:
    "最澄が比叡山に開いた天台宗の総本山。法然・親鸞・道元・日蓮・栄西がここで学び、「日本仏教の母山」とよばれる。",
  data: [
    ["はじまり", "延暦7年（788年）、最澄が一乗止観院を建てる"],
    ["宗派", "天台宗の総本山（806年が天台宗の開宗とされる）"],
    [
      "寺の名前",
      "最澄が822年に亡くなったあと、嵯峨天皇が「延暦寺」の名をあたえた",
    ],
    ["根本中堂", "寛永19年（1642年）、徳川家光が再建。国宝"],
    ["世界遺産", "古都京都の文化財（1994年登録）"],
    ["場所", "滋賀県大津市（比叡山）"],
  ],
  image: {
    src: "/media/kyoto/enryakuji.jpg",
    width: 1280,
    height: 853,
    alt: "比叡山延暦寺の朱塗りの堂。まわりを木立が囲む",
    credit: {
      via: "Wikimedia Commons",
      author: "Oilstreet",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source: "https://commons.wikimedia.org/wiki/File:Enryaku-ji_building.jpg",
    },
  },
  official: {
    label: "比叡山延暦寺 公式サイト（参拝の案内はこちら）",
    url: "https://www.hieizan.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/enryakuji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "朱色の2階建ての門",
      caption: "文殊楼",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Enryakuji_monjyuro.jpg",
      },
    },
    {
      src: "/media/kyoto/enryakuji-t2.jpg",
      width: 1280,
      height: 960,
      alt: "朱色の柱の大きなお堂",
      caption: "大講堂",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Enryakuji_Daikodo2.jpg",
      },
    },
    {
      src: "/media/kyoto/enryakuji-t3.jpg",
      width: 1280,
      height: 960,
      alt: "木々の間に立つ朱色の舞台づくりのお堂",
      caption: "横川中堂",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Enryakuji_yokawa_cyudo1.jpg",
      },
    },
  ],
  points: [
    {
      title: "1200年の灯",
      body: "根本中堂の本尊・薬師如来の前には「不滅の法灯」がともされています。3つの大きな灯籠で、約1200年にわたって灯りつづけているとされます。",
      kata: ["butsuzo", "kurashi"],
      image: {
        src: "/media/kyoto/enryakuji-p0.jpg",
        width: 1280,
        height: 853,
        alt: "木々の間から見下ろした、大きな屋根の根本中堂",
        caption: "根本中堂",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source:
            "https://commons.wikimedia.org/wiki/File:Enryakuji_Konponchudo04n4272.jpg",
        },
      },
    },
    {
      title: "3つの地域に分かれた山の寺",
      body: "延暦寺は1つの建物ではなく、山の上の東塔・西塔・横川の3つの地域（三塔）に多くのお堂が広がる寺です。根本中堂は、三塔でいちばん大きな中堂で、寺全体の総本堂です。",
      kata: ["ricchi", "tatemono"],
      image: {
        src: "/media/kyoto/enryakuji-p1.jpg",
        width: 1280,
        height: 853,
        alt: "石垣の上に立つ朱色の舞台づくりのお堂と紅葉",
        caption: "横川中堂（三塔のひとつ、横川）",
        credit: {
          via: "Wikimedia Commons",
          author: "Oilstreet",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source:
            "https://commons.wikimedia.org/wiki/File:Enryaku-ji_Yokokawa-chudo-r.jpg",
        },
      },
    },
    {
      title: "焼き討ちと再建",
      body: "元亀2年（1571年）、織田信長の焼き討ちで根本中堂は焼けました。1585年に羽柴秀吉が仮の堂を建て、1642年に徳川家光が9年かけて今の根本中堂を建て直しました。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "日本仏教の母山",
      body: "平安時代の終わりから鎌倉時代のはじめにかけて、法然・栄西・親鸞・道元・日蓮が比叡山で学び、のちにそれぞれの宗派を開きました。寺は比叡山を「日本仏教の母山」と紹介しています。",
    },
    {
      title: "唐で学んだ最澄",
      body: "最澄は767年に生まれ、804年に桓武天皇の後押しで唐にわたり、天台山で学びました。806年1月26日、朝廷が天台宗の僧を毎年2人認めたことが、日本の天台宗のはじまりとされます。",
    },
    {
      title: "平成の大改修",
      body: "根本中堂では、2016年度から約15年をかけた大改修が行われています。工事のあいだは、屋根のふき替えを見学できる場所も設けられました。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "788年に最澄が開いた" },
    { key: "文化財", score: 5, why: "根本中堂が国宝、廻廊が重要文化財" },
    { key: "歴史の舞台", score: 5, why: "織田信長の焼き討ちと、家光の再建" },
    { key: "技", score: 4, why: "山の上に三塔のお堂を広げた寺" },
    { key: "影響", score: 5, why: "鎌倉仏教の開祖たちが学んだ「母山」" },
  ],
  compare: [
    {
      id: "toji",
      text: "同じ平安時代のはじめに開かれた、空海の東寺と比べましょう。最澄の天台宗と、空海の真言宗です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "根本中堂の案内を読もう。本尊の前でともされ続けている灯を何とよぶ？",
      choices: ["不滅の法灯", "常夜灯", "万灯", "献灯"],
      answer: 0,
      reveal: "不滅の法灯。約1200年にわたってともされてきたとされます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "山の案内図を見よう。延暦寺の3つの地域（三塔）の組み合わせは？",
      choices: [
        "東塔・西塔・横川",
        "東塔・南塔・北塔",
        "上塔・中塔・下塔",
        "金堂・講堂・塔",
      ],
      answer: 0,
      reveal: "東塔・西塔・横川の3つです。",
    },
    {
      id: "m3",
      kind: "read",
      task: "案内で寺の歴史を読もう。1571年に延暦寺を焼き討ちしたのは？",
      choices: ["織田信長", "豊臣秀吉", "足利尊氏", "平清盛"],
      answer: 0,
      reveal: "織田信長です。そのあと秀吉や徳川家によって建て直されました。",
    },
  ],
  quiz: [
    {
      q: "根本中堂の本尊の前でともされている灯を何とよびますか。",
      a: "不滅の法灯",
      why: "約1200年にわたって灯りつづけているとされる。",
    },
    {
      q: "延暦寺の3つの地域（三塔）の名前は何ですか。",
      a: "東塔・西塔・横川",
      why: "根本中堂は東塔にある。",
    },
    {
      q: "1571年に延暦寺を焼き討ちしたのはだれですか。",
      a: "織田信長",
      why: "いまの根本中堂は1642年に徳川家光が再建した。",
    },
  ],
  sources: [
    {
      label: "比叡山延暦寺 公式サイト「歴史」",
      url: "https://www.hieizan.or.jp/about/history.html",
    },
    {
      label: "比叡山延暦寺 公式サイト「祖師」",
      url: "https://www.hieizan.or.jp/about/founders.html",
    },
    {
      label: "比叡山延暦寺 公式サイト「東塔」",
      url: "https://www.hieizan.or.jp/keidai/toudou",
    },
    {
      label: "比叡山延暦寺 公式サイト「国宝根本中堂大改修」",
      url: "https://www.hieizan.or.jp/renovation/overview.html",
    },
  ],
  checkedAt: "2026-12-03",
};
