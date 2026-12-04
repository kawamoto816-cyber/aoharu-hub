import type { KyotoSpot } from "../types";

// 三室戸寺（京都府宇治市）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は三室戸寺 公式サイト（トップ）、京都観光Navi（京都市観光協会）、るるぶ&more.（2019年の記事）で確認（2026-12-03）。
// 本堂・三重塔の年は今回の資料にないので書かない。はじまりは「伝わる」として書く。

export const MIMUROTOJI: KyotoSpot = {
  id: "mimurotoji",
  kind: "tera",
  name: "三室戸寺",
  reading: "みむろとじ",
  formal: "明星山 三室戸寺",
  hitokoto:
    "宇治にある、西国三十三所の第10番札所。5000坪の庭に、つつじ・あじさい・蓮が季節ごとに咲く。",
  data: [
    ["宗派", "本山修験宗の別格本山"],
    ["はじまり", "770年（宝亀元年）、光仁天皇の願いで建てられたと伝わる"],
    ["本尊", "千手観音"],
    ["札所", "西国三十三所の第10番"],
    ["庭", "5000坪。あじさいは50種・1万株"],
    ["場所", "京都府宇治市"],
  ],
  image: {
    src: "/media/kyoto/mimurotoji.jpg",
    width: 1280,
    height: 853,
    alt: "三室戸寺のあじさい園。斜面一面にアジサイが咲く",
    credit: {
      via: "Wikimedia Commons",
      author: "Naokijp",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Hydrangea_macrophylla_at_Mimuroto-ji_Garden_001.jpg",
    },
  },
  official: {
    label: "三室戸寺 公式サイト（拝観の案内はこちら）",
    url: "https://www.mimurotoji.com/",
  },
  tour: [
    {
      src: "/media/kyoto/mimurotoji-t1.jpg",
      width: 1280,
      height: 853,
      alt: "青むらさき色のアジサイの花を近くから",
      caption: "アジサイの花",
      credit: {
        via: "Wikimedia Commons",
        author: "Naokijp",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Hydrangea_macrophylla_at_Mimuroto-ji_Garden_003.jpg",
      },
    },
    {
      src: "/media/kyoto/mimurotoji-t2.jpg",
      width: 1280,
      height: 850,
      alt: "むらさきの幕がかかった本堂と、うしろの山",
      caption: "幕のかかった本堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Jnn",
        license: "CC BY 2.1 jp",
        licenseUrl: "https://creativecommons.org/licenses/by/2.1/jp/",
        source: "https://commons.wikimedia.org/wiki/File:Mimurotoji5537.JPG",
      },
    },
    {
      src: "/media/kyoto/mimurotoji-t3.jpg",
      width: 1280,
      height: 850,
      alt: "赤いもみじの枝ごしに見た本堂",
      caption: "もみじごしの本堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Jnn",
        license: "CC BY 2.1 jp",
        licenseUrl: "https://creativecommons.org/licenses/by/2.1/jp/",
        source: "https://commons.wikimedia.org/wiki/File:Mimurotoji5544.JPG",
      },
    },
  ],
  points: [
    {
      title: "花でめぐる1年",
      body: "5000坪の大きな庭では、5月にツツジ、6月にアジサイ、7月にハスが咲きつぎます。アジサイは50種・1万株あり、「幻のあじさい」とよばれる七段花もあります。秋には紅葉も見られます。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/mimurotoji-p0.jpg",
        width: 1280,
        height: 853,
        alt: "こいピンクや青のアジサイのむこうに、朱色の門が見える",
        caption: "アジサイと朱色の門",
        credit: {
          via: "Wikimedia Commons",
          author: "Naokijp",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Hydrangea_macrophylla_at_Mimuroto-ji_Garden_002.jpg",
        },
      },
    },
    {
      title: "山から出た仏",
      body: "770年、山の中から黄金の仏像が見つかり、それを喜んだ光仁天皇の願いで、この仏を本尊として寺が建てられたと伝わります。本尊の千手観音には、裏山から現れたという伝説があります。",
      kata: ["butsuzo", "ricchi"],
    },
    {
      title: "昔話の動物たち",
      body: "境内には、ウサギやヘビなど、宇治に伝わる昔話に出てくる動物の像があります。いくつ見つけられるか探してみましょう。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "月に1度だけ開く宝蔵庫",
      body: "宝蔵庫には、藤原時代の阿弥陀如来坐像（重要文化財）などがおさめられ、毎月17日だけ拝観できます。",
    },
    {
      title: "ハスの寺",
      body: "7月から8月にかけては、約100種・250鉢のハスが咲きます。",
    },
    {
      title: "観音めぐりの寺",
      body: "三室戸寺は、観音の寺をめぐる西国三十三所の第10番札所として親しまれています。本尊は千手観音です。",
      image: {
        src: "/media/kyoto/mimurotoji-s2.jpg",
        width: 1280,
        height: 853,
        alt: "山を背にして立つ、重なった屋根の本堂。前に石の灯籠がならぶ",
        caption: "本堂",
        credit: {
          via: "Wikimedia Commons",
          author: "小池 隆",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E4%B8%89%E5%AE%A4%E6%88%B8%E5%AF%BA%E6%9C%AC%E5%A0%82.JPG",
        },
      },
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "770年に始まったと伝わる" },
    { key: "文化財", score: 3, why: "阿弥陀如来坐像（重要文化財）など" },
    { key: "歴史の舞台", score: 3, why: "光仁天皇の願いで建てられたと伝わる" },
    { key: "技", score: 3, why: "5000坪の花の庭" },
    { key: "影響", score: 4, why: "西国三十三所の第10番札所" },
  ],
  compare: [
    {
      id: "rokuharamitsuji",
      text: "六波羅蜜寺は西国三十三所の第17番、三室戸寺は第10番。同じ観音めぐりの札所どうしを比べましょう。",
    },
    {
      id: "manpukuji",
      text: "同じ宇治の萬福寺は江戸時代の明の様式の寺、三室戸寺は奈良時代の終わりに始まったと伝わる花の寺。宇治の寺を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "境内で、宇治の昔話に出てくる動物の像をさがそう。どの組み合わせ？",
      choices: ["ウサギとヘビ", "キツネとタヌキ", "サルとカニ", "ツルとカメ"],
      answer: 0,
      reveal: "ウサギやヘビ。宇治に伝わる昔話に出てくる動物です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。三室戸寺は西国三十三所の第何番の札所？",
      choices: ["第1番", "第10番", "第16番", "第33番"],
      answer: 1,
      reveal: "第10番。本尊は千手観音です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "「幻のあじさい」とよばれる種類の名前は？",
      choices: ["七段花", "八重桜", "九輪草", "十月桜"],
      answer: 0,
      reveal: "七段花。アジサイは50種・1万株あります。",
    },
  ],
  quiz: [
    {
      q: "三室戸寺は西国三十三所の第何番の札所ですか。",
      a: "第10番",
      why: "本尊は千手観音。",
    },
    {
      q: "「幻のあじさい」とよばれる種類の名前は何ですか。",
      a: "七段花",
      why: "庭には50種・1万株のアジサイがある。",
    },
    {
      q: "宝蔵庫が拝観できるのは、毎月何日ですか。",
      a: "17日",
      why: "藤原時代の阿弥陀如来坐像（重要文化財）などがある。",
    },
  ],
  sources: [
    { label: "三室戸寺 公式サイト", url: "https://www.mimurotoji.com/" },
    {
      label:
        "京都観光Navi（京都市観光協会）「あじさい園の公開とライトアップ【三室戸寺】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=4568",
    },
    {
      label: "るるぶ&more.「三室戸寺」の記事（2019年）",
      url: "https://rurubu.jp/andmore/article/7973",
    },
  ],
  checkedAt: "2026-12-03",
};
