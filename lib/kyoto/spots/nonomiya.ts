import type { KyotoSpot } from "../types";

// 野宮神社（京都市右京区嵯峨野）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は野宮神社 公式サイト（トップ・由来）、るるぶ&more.、ことりっぷで確認（2026-12-03）。
// 「日本最古の鳥居の様式」は神社の説明・「といわれる」として書く。斎王の制度が途絶えた時期は資料で分かれるので書かない。ご利益の効果は書かない。

export const NONOMIYA: KyotoSpot = {
  id: "nonomiya",
  kind: "jinja",
  name: "野宮神社",
  reading: "ののみやじんじゃ",
  hitokoto:
    "伊勢神宮に仕える皇女（斎王）が、伊勢へ行く前に身を清めた場所。黒木の鳥居と小柴垣は『源氏物語』にも描かれる。",
  data: [
    ["まつる神", "野宮大神（天照皇大神）"],
    [
      "斎王",
      "天皇の代わりに伊勢神宮に仕える皇女。伊勢へ行く前にここで身を清めた",
    ],
    [
      "はじまり",
      "嵯峨天皇の皇女・仁子内親王が最初に使ったとされる（平安時代のはじめ）",
    ],
    ["黒木の鳥居", "クヌギの皮をむかずに使う。日本最古の鳥居の様式といわれる"],
    ["源氏物語", "「賢木」の巻に、黒木の鳥居と小柴垣の風景が描かれる"],
    ["場所", "京都市右京区嵯峨野"],
  ],
  image: {
    src: "/media/kyoto/nonomiya.jpg",
    width: 1280,
    height: 961,
    alt: "野宮神社の境内。木の鳥居の奥に社殿が見える",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Nonomiya-jinja_(Ukyō-ku_Kyoto)_Shrine_hdsr_S5_02.jpg",
    },
  },
  official: {
    label: "野宮神社 公式サイト（参拝の案内はこちら）",
    url: "https://www.nonomiya.com/",
  },
  points: [
    {
      title: "皮のついたままの鳥居",
      body: "黒木の鳥居は、クヌギの木の皮をむかずにそのまま使ったもので、日本最古の鳥居の様式といわれます。まわりの小柴垣にはクロモジの木が使われています。ほかの神社の朱色の鳥居とくらべてみましょう。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/nonomiya-p0.jpg",
        width: 1280,
        height: 961,
        alt: "木の皮がついたままの黒っぽい鳥居を近くから。しめ縄と白い紙がさがる",
        caption: "皮のついたままの黒木の鳥居",
        credit: {
          via: "Wikimedia Commons",
          author: "Hyppolyte de Saint-Rambert",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Nonomiya-jinja_(Uky%C5%8D-ku_Kyoto)_Torii_hdsr_S5_05.jpg",
        },
      },
    },
    {
      title: "伊勢へ行く前の清めの場",
      body: "斎王は、天皇の代わりに伊勢神宮に仕える皇女や女王です。伊勢へ向かう前に、この野宮で身を清めました。嵯峨天皇の皇女・仁子内親王が、この地を使った最初とされます。",
      kata: ["ricchi", "butsuzo"],
    },
    {
      title: "じゅうたんのような苔",
      body: "本殿の右奥には、じゅうたんのような苔の庭があります。嵐山のメインストリートから竹林へ向かう小道を入ったところにあり、竹におおわれた道の先に神社が現れます。",
      kata: ["niwa", "ricchi"],
      image: {
        src: "/media/kyoto/nonomiya-p2.jpg",
        width: 1280,
        height: 960,
        alt: "木々にかこまれた、なだらかにもり上がる一面の苔",
        caption: "じゅうたんのような苔の庭",
        credit: {
          via: "Wikimedia Commons",
          author: "nnh",
          license: "Public domain",
          source:
            "https://commons.wikimedia.org/wiki/File:Nonomiya-jinja_garden.jpeg",
        },
      },
    },
  ],
  stories: [
    {
      title: "光源氏と六条御息所",
      body: "『源氏物語』の「賢木」の巻では、光源氏が、伊勢へ向かう六条御息所に別れを告げるために野宮を訪れる場面が描かれます。謡曲『野宮』にも描かれました。",
    },
    {
      title: "斎宮行列",
      body: "秋には、斎王が伊勢へ向かう旅を再現する「斎宮行列」が行われ、約100人が平安時代の装束で歩きます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "平安時代のはじめから斎王が使ったとされる" },
    {
      key: "文化財",
      score: 2,
      why: "今回の出典では文化財の指定は確かめられなかった",
    },
    { key: "歴史の舞台", score: 5, why: "斎王の清めの場。『源氏物語』の舞台" },
    { key: "技", score: 4, why: "皮つきの黒木の鳥居と小柴垣" },
    { key: "影響", score: 4, why: "文学と謡曲にくり返し描かれた" },
  ],
  compare: [
    {
      id: "jonangu",
      text: "城南宮の神苑は『源氏物語』の草木の庭、野宮神社は「賢木」の巻の舞台。源氏物語ゆかりの2つの神社を比べましょう。",
    },
    {
      id: "fushimiinari",
      text: "伏見稲荷大社の朱色の鳥居と、野宮神社の皮つきの黒木の鳥居。鳥居の材料と色を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "鳥居を近くで見よう。ほかの神社の鳥居とちがうところは？",
      choices: [
        "木の皮がついたまま",
        "石でできている",
        "金色にぬられている",
        "屋根がついている",
      ],
      answer: 0,
      reveal:
        "木の皮がついたまま。「黒木の鳥居」とよばれ、日本最古の鳥居の様式といわれます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。黒木の鳥居に使われている木は？",
      choices: ["スギ", "ヒノキ", "クヌギ", "マツ"],
      answer: 2,
      reveal: "クヌギ。まわりの小柴垣にはクロモジの木が使われています。",
    },
    {
      id: "m3",
      kind: "read",
      task: "野宮がえがかれている『源氏物語』の巻の名前は？",
      choices: ["桐壺", "若紫", "賢木", "須磨"],
      answer: 2,
      reveal: "賢木。光源氏が六条御息所に別れを告げに来る場面です。",
    },
  ],
  quiz: [
    {
      q: "黒木の鳥居は、何の木を、どのように使っていますか。",
      a: "クヌギの木を、皮をむかずに使う",
      why: "日本最古の鳥居の様式といわれる。",
    },
    {
      q: "伊勢神宮に仕える皇女が、伊勢へ行く前にここで何をしましたか。",
      a: "身を清めた",
      why: "この皇女を斎王という。",
    },
    {
      q: "野宮神社が描かれている『源氏物語』の巻の名前は何ですか。",
      a: "賢木",
      why: "光源氏が六条御息所に別れを告げに来る場面。",
    },
  ],
  sources: [
    { label: "野宮神社 公式サイト", url: "https://www.nonomiya.com/" },
    {
      label: "野宮神社 公式サイト「野宮神社の由来」",
      url: "https://nonomiya.com/yurai.html",
    },
    {
      label: "るるぶ&more.「野宮神社」",
      url: "https://rurubu.jp/andmore/spot/80027194/",
    },
    {
      label: "ことりっぷ「京都嵐山・青もみじと苔庭が美しい『野宮神社』」",
      url: "https://co-trip.jp/article/624624/",
    },
  ],
  checkedAt: "2026-12-03",
};
