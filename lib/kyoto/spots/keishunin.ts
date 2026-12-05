import type { KyotoSpot } from "../types";

// 桂春院（妙心寺の塔頭。京都市右京区花園寺ノ中町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、ニッポン旅マガジン「桂春院」と、京都市観光協会「Kyoto Travel」の寄稿記事「桂春院庭園」で確かめた（2026-12-05）。
// 創建の年は、ニッポン旅マガジンが1598年、Kyoto Travel が「1568〜1600年ごろ」と書くので、ニッポン旅マガジンの年に出典名をつける。
// 庭の名前はニッポン旅マガジンの表記にそろえる。料金・時間は書かない。

export const KEISHUNIN: KyotoSpot = {
  id: "keishunin",
  kind: "tera",
  name: "桂春院",
  reading: "けいしゅんいん",
  hitokoto:
    "妙心寺の塔頭（境内の小さな寺）。方丈をかこむ「清浄・思惟・真如・侘」の4つの庭が、国の名勝・史跡になっている。",
  data: [
    ["始まり", "1598年、織田秀則が見性院として建てる（ニッポン旅マガジン）"],
    ["寺の名", "1632年、石川貞政が整えて桂春院に改める"],
    ["名勝・史跡", "桂春院庭園（4つの庭）"],
    ["場所", "京都市右京区花園寺ノ中町"],
  ],
  image: {
    src: "/media/kyoto/keishunin.jpg",
    width: 1280,
    height: 960,
    alt: "縁側の先に広がる緑の庭",
    credit: {
      via: "Wikimedia Commons",
      author: "Hiro2006",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Keisyun-in_3.JPG",
    },
  },
  official: {
    label: "ニッポン旅マガジン「桂春院」",
    url: "https://tabi-mag.jp/ky0014/",
  },
  tour: [
    {
      src: "/media/kyoto/keishunin-t1.jpg",
      width: 1024,
      height: 768,
      alt: "木の枝の下の小さな門と苔の庭",
      caption: "侘の庭",
      credit: {
        via: "Wikimedia Commons",
        author: "Hiro2006",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E6%A1%82%E6%98%A5%E9%99%A2_%E4%BE%98%E3%81%AE%E5%BA%AD.JPG",
      },
    },
    {
      src: "/media/kyoto/keishunin-t2.jpg",
      width: 1280,
      height: 960,
      alt: "石像と苔のある緑の庭",
      caption: "庭",
      credit: {
        via: "Wikimedia Commons",
        author: "Hiro2006",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source: "https://commons.wikimedia.org/wiki/File:Keisyun-in_2.JPG",
      },
    },
  ],
  points: [
    {
      title: "名前のある4つの庭",
      body: "ニッポン旅マガジンによると、方丈の北に「清浄の庭」、東に「思惟の庭」、南に「真如の庭」、書院から茶室へつづく露地に「侘の庭」があります。4つの庭は「桂春院庭園」として、国の名勝・史跡です。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/keishunin-p0.jpg",
        width: 952,
        height: 768,
        alt: "かりこみと木々が重なる緑の庭",
        caption: "思惟の庭",
        credit: {
          via: "Wikimedia Commons",
          author: "Hiro2006",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E6%A1%82%E6%98%A5%E9%99%A2_%E6%80%9D%E6%83%9F%E3%81%AE%E5%BA%AD.JPG",
        },
      },
    },
    {
      title: "長浜城からうつした茶室",
      body: "ニッポン旅マガジンによると、書院の東北のすみには、草庵風の茶室「既白庵」があります。1631年に、書院とともに長浜城からうつされたと伝わります。",
      kata: ["tatemono"],
    },
    {
      title: "狩野山雪の絵",
      body: "Kyoto Travel の記事によると、方丈の絵は、狩野山楽の弟子・狩野山雪の作品です。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "父と母の名から1字ずつ",
      body: "ニッポン旅マガジンによると、1632年、旗本の石川貞政が本堂などを整え、寺の名を桂春院に改めました。父の法名から「桂」、母の法名から「春」の字をとったといわれます。",
    },
    {
      title: "いつでも見られる塔頭",
      body: "ニッポン旅マガジンによると、桂春院は、妙心寺の塔頭の中で、退蔵院などとともに1年を通して公開されている寺です。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1598年に始まる" },
    { key: "文化財", score: 4, why: "庭が国の名勝・史跡" },
    { key: "歴史の舞台", score: 3, why: "織田家と旗本の石川家のゆかり" },
    { key: "技", score: 4, why: "表情のちがう4つの庭" },
    { key: "影響", score: 3, why: "1年を通して公開される塔頭" },
  ],
  compare: [
    {
      id: "taizoin",
      text: "退蔵院も妙心寺の塔頭で、いくつもの庭があります。2つの寺の庭を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "桂春院の庭は、いくつある？",
      choices: ["4つ", "2つ", "3つ", "7つ"],
      answer: 0,
      reveal: "4つ。清浄・思惟・真如・侘の庭です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "方丈の南にある庭の名前は？",
      choices: ["真如の庭", "清浄の庭", "思惟の庭", "侘の庭"],
      answer: 0,
      reveal: "真如の庭です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "「桂春院」の名前は、だれの法名からとった？",
      choices: ["石川貞政の父と母", "織田信長", "妙心寺の開山", "徳川家康"],
      answer: 0,
      reveal: "石川貞政の父と母の法名から1字ずつとりました。",
    },
  ],
  quiz: [
    {
      q: "桂春院の茶室の名前は何ですか。",
      a: "既白庵",
      why: "長浜城からうつされたと伝わる。",
    },
    {
      q: "桂春院は、はじめ何という名前でしたか。",
      a: "見性院",
      why: "1598年、織田秀則が建てた（ニッポン旅マガジン）。",
    },
    {
      q: "書院から茶室へつづく露地の庭の名前は何ですか。",
      a: "侘の庭",
      why: "ニッポン旅マガジンによる。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「桂春院」",
      url: "https://tabi-mag.jp/ky0014/",
    },
    {
      label: "京都市観光協会 Kyoto Travel「桂春院庭園（妙心寺の塔頭）」",
      url: "https://kyoto.travel/cn/travel-inspiration/keishunin-temple-gardensubtemple-of-myoshinji/",
    },
  ],
  checkedAt: "2026-12-05",
};
