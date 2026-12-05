import type { KyotoSpot } from "../types";

// 狸谷山不動院（京都市左京区一乗寺松原町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、ニッポン旅マガジン「狸谷山不動院」と和樂web（2019年）で確かめた（2026-12-05）。公式サイトは読めなかった。
// 1718年の開山の人の名前は資料で「木食養阿」「木食正禅」とちがうので、「木食上人」とだけ書く。
// 宮本武蔵の話は「修行したと伝わる」だけにし、戦いの場面は書かない。料金・時間は書かない。

export const TANUKIDANI: KyotoSpot = {
  id: "tanukidani",
  kind: "tera",
  name: "狸谷山不動院",
  reading: "たぬきだにさんふどういん",
  hitokoto:
    "一乗寺の山の中にある真言宗の寺。約250段の石段をのぼると、清水の舞台のような「懸崖造り」の本堂がある。本尊は「咤怒鬼（たぬき）不動明王」といわれ、鳥居の前にはたくさんのタヌキの置物がならぶ。",
  data: [
    ["宗派", "真言宗"],
    ["本尊", "石の不動明王（咤怒鬼不動明王といわれる）"],
    ["石段", "約250段"],
    ["場所", "京都市左京区一乗寺松原町"],
  ],
  image: {
    src: "/media/kyoto/tanukidani.jpg",
    width: 1280,
    height: 960,
    alt: "がけの上に柱を組んで建てた本堂",
    credit: {
      via: "Wikimedia Commons",
      author: "KishujiRapid",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Tanukidanisan_Fudo-in_Temple_Main_Hall.jpg",
    },
  },
  official: {
    label: "ニッポン旅マガジン「狸谷山不動院」",
    url: "https://tabi-mag.jp/ky0035/",
  },
  points: [
    {
      title: "懸崖造りの本堂",
      body: "約250段の石段をのぼった先に、がけの上に柱を組んで建てた「懸崖造り」の本堂があります。和樂webによると、清水寺の舞台と同じつくりです。本堂は、石の不動明王がまつられた洞窟をかこむように建てられています。",
      kata: ["tatemono"],
    },
    {
      title: "タヌキがいっぱい",
      body: "和樂webによると、鳥居の前にはたくさんのタヌキの置物がならび、タヌキは縁起物とされています。本尊の不動明王は「咤怒鬼（たぬき）不動明王」と同じといわれます。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/tanukidani-p1.jpg",
        width: 1280,
        height: 960,
        alt: "石の碑のまわりにならぶ、たくさんのタヌキの置物",
        caption: "タヌキの置物",
        credit: {
          via: "Wikimedia Commons",
          author: "Pmx",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Tanukidani-fudoin_statues.jpg",
        },
      },
    },
    {
      title: "交通安全の寺",
      body: "旅マガジンによると、交通安全・厄除けの祈願の寺として知られます。芸事の上達をいのる人もおとずれます。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "都の鬼門を守る",
      body: "旅マガジンによると、この地は平安京の鬼門（北東）にあたり、桓武天皇が不動明王をまつったのが始まりと伝わります。1718年（享保3年）、木食上人がここで修行を始め、お堂がつくられました。",
    },
    {
      title: "宮本武蔵の修行の滝",
      body: "江戸時代のはじめ、剣豪・宮本武蔵が境内の滝で修行したと伝わり、「宮本武蔵修行の滝」とよばれています。",
    },
    {
      title: "荒れて、よみがえる",
      body: "明治時代に荒れはてましたが、1944年（昭和19年）にふたたびおこされました。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "1718年に修行の場として始まる" },
    { key: "文化財", score: 1, why: "指定文化財は資料で確かめられなかった" },
    { key: "歴史の舞台", score: 3, why: "宮本武蔵の修行の伝説" },
    { key: "技", score: 4, why: "がけに建つ懸崖造りの本堂" },
    { key: "影響", score: 3, why: "交通安全の寺として信仰される" },
  ],
  compare: [
    {
      id: "kiyomizudera",
      text: "狸谷山不動院の本堂は、清水寺の舞台と同じ懸崖造りです。2つの舞台の高さやながめを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "本堂までの石段は、だいたい何段？",
      choices: ["約250段", "約50段", "約100段", "約1000段"],
      answer: 0,
      reveal: "約250段。ゆっくりのぼりましょう。",
    },
    {
      id: "m2",
      kind: "find",
      task: "鳥居の前にならぶ置物をさがそう。何の動物？",
      choices: ["タヌキ", "キツネ", "ウサギ", "ネコ"],
      answer: 0,
      reveal: "タヌキ。縁起物とされています。",
    },
    {
      id: "m3",
      kind: "read",
      task: "このあたりは、平安京のどの方角（鬼門）にあたる？",
      choices: ["北東", "南西", "北西", "南東"],
      answer: 0,
      reveal: "北東。鬼門とよばれる方角です。",
    },
  ],
  quiz: [
    {
      q: "狸谷山不動院の本尊は、何とよばれる不動明王といわれますか。",
      a: "咤怒鬼（たぬき）不動明王",
      why: "和樂webによる。",
    },
    {
      q: "本堂のような、がけの上に柱を組んで建てるつくりを何といいますか。",
      a: "懸崖造り",
      why: "清水寺の舞台と同じつくり。",
    },
    {
      q: "境内の滝で修行したと伝わる剣豪はだれですか。",
      a: "宮本武蔵",
      why: "「宮本武蔵修行の滝」とよばれる。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「狸谷山不動院」",
      url: "https://tabi-mag.jp/ky0035/",
    },
    {
      label: "和樂web「狸谷山不動院」（2019年）",
      url: "https://intojapanwaraku.com/rock/culture-rock/55834/",
    },
  ],
  checkedAt: "2026-12-05",
};
