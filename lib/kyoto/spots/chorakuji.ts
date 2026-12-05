import type { KyotoSpot } from "../types";

// 長楽寺（京都市東山区円山町。円山公園の東）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、ニッポン旅マガジン「長楽寺」と、京都市の資料（知恩院周辺）で確かめた（2026-12-05）。
// 公式サイトのURLは確かめられなかった（chourakuji.or.jp は名古屋の別の施設）。入口は旅マガジンにする。
// 寺の歴史はほぼ旅マガジンだけの資料なので、本文では「旅マガジンによると」と出典をつける。山号・文化財の指定は資料にないので書かない。
// 創建は「伝えられる」。庭（相阿弥）も「伝えられる」。料金・時間は書かない。

export const CHORAKUJI: KyotoSpot = {
  id: "chorakuji",
  kind: "tera",
  name: "長楽寺",
  reading: "ちょうらくじ",
  hitokoto:
    "円山公園の東にある時宗の寺。平清盛のむすめ・建礼門院が出家した寺として『平家物語』に出てくる。",
  data: [
    ["宗派", "時宗（はじめは天台宗。室町時代に時宗に）"],
    ["始まり", "805年（延暦24年）、桓武天皇の命で伝教大師が開いたと伝わる"],
    ["ゆかりの人", "建礼門院（平徳子）が1185年に出家"],
    ["場所", "京都市東山区円山町（円山公園の東）"],
  ],
  image: {
    src: "/media/kyoto/chorakuji.jpg",
    width: 1280,
    height: 960,
    alt: "石段の上の、白い幕のかかった門",
    credit: {
      via: "Wikimedia Commons",
      author: "小倉商事",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Cyourakuji-sanmon.jpg",
    },
  },
  official: {
    label: "ニッポン旅マガジン「長楽寺」",
    url: "https://tabi-mag.jp/ky0507/",
  },
  tour: [
    {
      src: "/media/kyoto/chorakuji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石段と案内板がならぶ参道",
      caption: "参道",
      credit: {
        via: "Wikimedia Commons",
        author: "Sjaak Kempe from Groningen, The Netherlands",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Sand%C5%8D,_Ch%C5%8Draku-ji,_Kyoto_2013-10-14.jpg",
      },
    },
    {
      src: "/media/kyoto/chorakuji-t2.jpg",
      width: 1280,
      height: 576,
      alt: "新緑にかこまれたお堂",
      caption: "境内のお堂",
      credit: {
        via: "Wikimedia Commons",
        author: "C2revenge",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E9%95%B7%E6%A5%BD%E5%AF%BA%E7%9B%B8%E6%9C%AC%E5%A0%82%EF%BC%88%E4%BA%AC%E9%83%BD%E5%B8%82%EF%BC%89.jpg",
      },
    },
  ],
  points: [
    {
      title: "建礼門院の御髪塔",
      body: "旅マガジンによると、建礼門院の髪をおさめたと伝わる塔（建礼門院御塔）があります。もとは山の中腹にあり、明治元年にいまの場所へうつされました。",
      kata: ["sakuhin"],
      image: {
        src: "/media/kyoto/chorakuji-p0.jpg",
        width: 1280,
        height: 960,
        alt: "木々の中に立つ、石を何段もかさねた塔",
        caption: "建礼門院御塔",
        credit: {
          via: "Wikimedia Commons",
          author: "上野宝彦",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E5%BB%BA%E7%A4%BC%E9%96%80%E9%99%A2%E5%BE%B3%E5%AD%90%E6%AF%9B%E9%AB%AA%E5%A1%94.JPG",
        },
      },
    },
    {
      title: "相阿弥の庭",
      body: "旅マガジンによると、室町時代、相阿弥が、8代将軍・足利義政の命で銀閣寺の庭をつくるとき、ためしにつくった庭と伝えられています。",
      kata: ["niwa"],
    },
    {
      title: "幕末の人びとの墓",
      body: "境内には、幕末の文人・頼山陽の墓や、最後の将軍・徳川慶喜の弟の墓があります。",
      kata: ["ricchi"],
      image: {
        src: "/media/kyoto/chorakuji-p2.jpg",
        width: 1280,
        height: 960,
        alt: "「山陽頼先生之墓」ときざまれた石の墓",
        caption: "頼山陽の墓",
        credit: {
          via: "Wikimedia Commons",
          author: "上野宝彦",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E9%A0%BC%E5%B1%B1%E9%99%BD%E5%A2%93.JPG",
        },
      },
    },
  ],
  stories: [
    {
      title: "建礼門院の出家",
      body: "1185年、平清盛のむすめで、安徳天皇の母である建礼門院（平徳子）は、この寺で出家しました。そのあと、大原の寂光院でしずかにくらしました。『平家物語』の灌頂巻に書かれている話です。",
    },
    {
      title: "円山公園はもと寺の土地",
      body: "旅マガジンによると、長楽寺の西に広がる円山公園は、もとは長楽寺や祇園社（八坂神社）などの境内でした。明治のはじめに土地が国に取り上げられ、公園になりました。",
    },
    {
      title: "除夜の鐘",
      body: "江戸時代の鐘は戦争中に国に出されました。いまの鐘は1956年（昭和31年）につくられたもので、大みそかには、お参りした人が除夜の鐘をつけます。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "805年に始まったと伝わる" },
    { key: "文化財", score: 2, why: "指定文化財は資料で確かめられなかった" },
    { key: "歴史の舞台", score: 5, why: "建礼門院の出家。『平家物語』の舞台" },
    { key: "技", score: 3, why: "相阿弥がつくったと伝わる庭" },
    { key: "影響", score: 3, why: "古典にたびたび出てくる寺" },
  ],
  compare: [
    {
      id: "jakkoin",
      text: "建礼門院は、長楽寺で出家したあと、大原の寂光院でくらしました。2つの寺を比べましょう。",
    },
    {
      id: "yasaka",
      text: "旅マガジンによると、円山公園は、もとは長楽寺や祇園社（八坂神社）などの境内でした。2つの寺社を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "建礼門院の髪をおさめたと伝わる塔をさがそう。どんな形？",
      choices: ["石を何段もかさねた塔", "木の五重塔", "鉄の塔", "土の山"],
      answer: 0,
      reveal: "石を何段もかさねた塔。建礼門院御塔とよばれます。",
    },
    {
      id: "m2",
      kind: "find",
      task: "幕末の文人の墓をさがそう。だれの墓？",
      choices: ["頼山陽", "坂本龍馬", "吉田松陰", "勝海舟"],
      answer: 0,
      reveal: "頼山陽。幕末の文人です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "この寺で出家した、平清盛のむすめはだれ？",
      choices: ["建礼門院", "祇王", "静御前", "小野小町"],
      answer: 0,
      reveal: "建礼門院（平徳子）。1185年のことです。",
    },
  ],
  quiz: [
    {
      q: "長楽寺で出家した建礼門院は、だれのむすめですか。",
      a: "平清盛",
      why: "安徳天皇の母。1185年に出家した。",
    },
    {
      q: "長楽寺の宗派は何ですか。",
      a: "時宗",
      why: "はじめは天台宗で、室町時代に時宗になった。",
    },
    {
      q: "長楽寺の西に広がる公園は何ですか。",
      a: "円山公園",
      why: "もとは長楽寺などの境内だった。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「長楽寺」",
      url: "https://tabi-mag.jp/ky0507/",
    },
    {
      label: "京都市「知恩院周辺」（景観の資料）",
      url: "https://www.city.kyoto.lg.jp/tokei/cmsfiles/contents/0000339/339942/19_tionin.pdf",
    },
  ],
  checkedAt: "2026-12-05",
};
