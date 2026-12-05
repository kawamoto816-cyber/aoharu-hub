import type { KyotoSpot } from "../types";

// 上品蓮台寺（京都市北区紫野十二坊町33-1）。
// 事実は、京都観光Navi「上品蓮台寺」・京都観光Navi 駒札「上品蓮台寺」、タビマグ「上品蓮台寺」で確かめた（2026-12-05）。クチコミは使わない。
// 京都観光Naviでは「非公開」とされているので、現地でさがすミッションは作らない。
// 始まりは「960年 建立」（京都観光Navi）と「寛空が再興」（駒札・タビマグ）で書き方がちがうので、出典名をつけて書く。
// 十二の子院の時期も、駒札（文禄年間）とタビマグ（江戸時代）でちがうので、出典名をつけて書く。
// 墓や葬送、戦乱のことは書かない。座標が確かめられないので geo.ts には入れない。料金・時間は書かない。

export const JOBONRENDAIJI: KyotoSpot = {
  id: "jobonrendaiji",
  kind: "tera",
  name: "上品蓮台寺",
  reading: "じょうぼんれんだいじ",
  hitokoto:
    "紫野の千本通ぞいにある真言宗の寺。奈良時代の絵巻とされる国宝「絵因果経」を伝え、「十二坊」ともよばれる。京都観光Naviでは「非公開」とされている。",
  data: [
    [
      "始まり",
      "聖徳太子の創建と伝える（駒札）。960年（天徳4）に寛空が再興（駒札・タビマグ）",
    ],
    ["宗派", "真言宗智山派"],
    ["本尊", "延命地蔵菩薩（駒札・タビマグ）"],
    ["場所", "京都市北区紫野十二坊町33-1（千本通北大路下る）"],
  ],
  image: {
    src: "/media/kyoto/jobonrendaiji.jpg",
    width: 1280,
    height: 845,
    alt: "瓦屋根の本堂と、その前のしだれ桜の木",
    credit: {
      via: "Wikimedia Commons",
      author: "Atelier Verde",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Jyoubon-rendaiji_Temple140524NI2.JPG",
    },
  },
  official: {
    label: "京都観光Navi「上品蓮台寺」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=220",
  },
  tour: [
    {
      src: "/media/kyoto/jobonrendaiji-t1.jpg",
      width: 1280,
      height: 851,
      alt: "千本通からながめた、瓦屋根の山門",
      caption: "山門",
      credit: {
        via: "Wikimedia Commons",
        author: "Atelier Verde",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Jyoubon-rendaiji_Temple140524NI1.JPG",
      },
    },
    {
      src: "/media/kyoto/jobonrendaiji-t2.jpg",
      width: 1280,
      height: 851,
      alt: "石の柵にかこまれた小さなお堂",
      caption: "大師堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Atelier Verde",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Jyoubon-rendaiji_Temple140524NI3.JPG",
      },
    },
  ],
  points: [
    {
      title: "国宝「絵因果経」",
      body: "京都観光Naviなどによると、絵巻「絵因果経」は国宝で、京都国立博物館にあずけられています。タビマグでは、奈良時代の作で、京都で最も古い天平の絵巻とされています。",
      kata: ["sakuhin"],
      image: {
        src: "/media/kyoto/jobonrendaiji-p0.jpg",
        width: 510,
        height: 460,
        alt: "上に人物や建物の絵、下に漢字の文がならぶ古い絵巻",
        caption: "絵因果経（上品蓮台寺本）の一部",
        credit: {
          via: "Wikimedia Commons",
          author: "作者不明（8世紀）",
          license: "パブリックドメイン",
          source:
            "https://commons.wikimedia.org/wiki/File:Illustrated_Sutra_of_Cause_and_Effect.jpg",
        },
      },
    },
    {
      title: "本堂前のしだれ桜",
      body: "タビマグによると、本堂の前のしだれ桜は、知る人ぞ知る桜の名所です。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/jobonrendaiji-p1.jpg",
        width: 1280,
        height: 851,
        alt: "鐘楼と、その手前のしだれ桜の木",
        caption: "鐘楼としだれ桜",
        credit: {
          via: "Wikimedia Commons",
          author: "Atelier Verde",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Jyoubon-rendaiji_Temple140524NI4.JPG",
        },
      },
    },
    {
      title: "2つの重要文化財の仏画",
      body: "京都観光Navi 駒札とタビマグによると、文殊菩薩と六地蔵をえがいた仏画が、国の重要文化財です。",
      kata: ["butsuzo"],
    },
  ],
  stories: [
    {
      title: "香隆寺から上品蓮台寺へ",
      body: "京都観光Navi 駒札によると、はじめは香隆寺とよばれていました。宇多法皇の願いで寛空僧正が建てなおし、名前を上品蓮台寺に改めたといいます。京都観光Naviでは「960年（天徳4）建立」と書かれています。",
    },
    {
      title: "「十二坊」という名前",
      body: "かつて12の子院があったことから「十二坊」とよばれます。京都観光Navi 駒札では、文禄年間（1592〜96）に性盛上人が復興し12の支院を建て、今は3院がのこるとされます。タビマグでは、江戸時代に12の子院があったと書かれています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "聖徳太子の創建と伝える" },
    { key: "文化財", score: 5, why: "国宝の絵因果経、重要文化財の仏画" },
    { key: "歴史の舞台", score: 3, why: "宇多法皇の願いで再興されたと伝わる" },
    { key: "技", score: 4, why: "奈良時代の絵巻とされる" },
    { key: "影響", score: 2, why: "町名「十二坊町」にもその名が見える" },
  ],
  compare: [
    {
      id: "kenkun",
      text: "建勲神社のある船岡山も、上品蓮台寺と同じ紫野にあります。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "上品蓮台寺が伝える国宝の絵巻の名前は？",
      choices: ["絵因果経", "鳥獣人物戯画", "源氏物語絵巻", "信貴山縁起"],
      answer: 0,
      reveal: "絵因果経です。京都国立博物館にあずけられています。",
    },
    {
      id: "m2",
      kind: "read",
      task: "上品蓮台寺のもう1つのよび名は？",
      choices: ["十二坊", "千本釈迦堂", "五山", "三十三間堂"],
      answer: 0,
      reveal: "十二坊です。かつて12の子院があったことによります。",
    },
    {
      id: "m3",
      kind: "read",
      task: "上品蓮台寺の本尊は？",
      choices: ["延命地蔵菩薩", "阿弥陀如来", "大日如来", "千手観音"],
      answer: 0,
      reveal: "延命地蔵菩薩です（駒札・タビマグ）。",
    },
  ],
  quiz: [
    {
      q: "上品蓮台寺の宗派は何ですか。",
      a: "真言宗智山派",
      why: "京都観光Navi、駒札、タビマグによる。",
    },
    {
      q: "上品蓮台寺は、はじめは何という名前でしたか。",
      a: "香隆寺",
      why: "京都観光Navi 駒札による。",
    },
    {
      q: "960年に寺を建てなおしたとされる僧はだれですか。",
      a: "寛空",
      why: "京都観光Navi 駒札、タビマグによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「上品蓮台寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=220",
    },
    {
      label: "京都観光Navi 駒札「上品蓮台寺」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=24",
    },
    {
      label: "タビマグ「上品蓮台寺」",
      url: "https://tabi-mag.jp/ky0097/",
    },
  ],
  checkedAt: "2026-12-05",
};
