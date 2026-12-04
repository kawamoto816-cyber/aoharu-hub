import type { KyotoSpot } from "../types";

// 八坂神社。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は文化遺産オンライン「八坂神社本殿」、GOOD LUCK TRIP（監修：八坂神社）、るるぶ&more.、コトバンク（精選版 日本国語大辞典・日本歴史地名大系）で確認（2026-12-03）。
// はじまりの年は諸説（656年・666/667年・876年）あるので並べて書く。全国の数も資料で約2300と約3000に分かれるので「多くの」とする。

export const YASAKA: KyotoSpot = {
  id: "yasaka",
  kind: "jinja",
  name: "八坂神社",
  reading: "やさかじんじゃ",
  hitokoto:
    "「祇園さん」とよばれる、祇園祭の神社。疫病をしずめる祈りの、全国の総本社。",
  data: [
    ["まつる神", "素戔嗚尊（すさのおのみこと）・櫛稲田姫命・八柱御子神"],
    ["昔の名前", "祇園社・祇園感神院など。明治元年（1868年）にいまの名前に"],
    ["はじまり", "656年・666年・876年など、いくつもの説がある"],
    ["本殿", "1654年に徳川家綱が再建。国宝（2020年に指定）"],
    ["祇園祭", "869年、疫病がはやったときの祈りがはじまりとされる"],
    ["場所", "京都市東山区"],
  ],
  image: {
    src: "/media/kyoto/yasaka.jpg",
    width: 1280,
    height: 820,
    alt: "四条通の突き当たりに立つ、八坂神社の朱塗りの西楼門",
    credit: {
      via: "Wikimedia Commons",
      author: "DXR",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Nishiromon_Gate,_Yasaka_Shrine,_Kyoto,_West_view_20190416_1.jpg",
    },
  },
  official: {
    label: "八坂神社 公式サイト（参拝の案内はこちら）",
    url: "https://www.yasaka-jinja.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/yasaka-t1.jpg",
      width: 1280,
      height: 960,
      alt: "木々のあいだに立つ、朱色の2階建ての門",
      caption: "正門にあたる南楼門",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Yasaka-jinja_minami_romon.jpg",
      },
    },
    {
      src: "/media/kyoto/yasaka-t2.jpg",
      width: 1280,
      height: 857,
      alt: "たくさんの白い提灯がつるされた建物",
      caption: "提灯がならぶ舞殿",
      credit: {
        via: "Wikimedia Commons",
        author: "hashi photo",
        license: "CC BY 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Yasaka-Jinjya_Kyoto_Japan.JPG",
      },
    },
    {
      src: "/media/kyoto/yasaka-t3.jpg",
      width: 1280,
      height: 853,
      alt: "青空の下の屋根の三角の部分。「舞殿」と書かれた額がある",
      caption: "舞殿の屋根と額",
      credit: {
        via: "Wikimedia Commons",
        author: "Legolas1024",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E5%85%AB%E5%9D%82%E7%A5%9E%E7%A4%BE%E8%88%9E%E6%AE%BF%C2%B7%E6%97%A5%E6%9C%AC%E4%BA%AC%E9%83%BD%C2%B7%E6%AD%87%E5%B1%B1%E9%A1%B6%E5%8F%8A%E5%8C%BE%E9%A2%9D.jpg",
      },
    },
  ],
  points: [
    {
      title: "1つの屋根の下に本殿と拝殿",
      body: "本殿は、神をまつる本殿と、人がおがむ拝殿を、1つの大きな屋根でおおっています。この形を「祇園造」とよびます。いまの本殿は1654年に建てられ、2020年に国宝になりました。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/yasaka-p0.jpg",
        width: 1280,
        height: 960,
        alt: "大きな1つの屋根をもつ、朱色の柱の本殿",
        caption: "本殿。大きな1つの屋根でおおわれている",
        credit: {
          via: "Wikimedia Commons",
          author: "Cun Cun",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Yasaka_Shrine_Honden_(June_2019).jpg",
        },
      },
    },
    {
      title: "四条通の突き当たりの門",
      body: "四条通の東の端に、朱塗りの西楼門（重要文化財）が立ちます。ただし正門は南の楼門で、本殿も南を向いています。町から見える門と、神社の正面がちがうことを確かめましょう。",
      kata: ["ricchi", "tatemono"],
      image: {
        src: "/media/kyoto/yasaka-p1.jpg",
        width: 1280,
        height: 820,
        alt: "道路のむこう、石段の上に立つ朱塗りの門",
        caption: "四条通の突き当たりに立つ西楼門",
        credit: {
          via: "Wikimedia Commons",
          author: "DXR",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Nishiromon_Gate,_Yasaka_Shrine,_Kyoto,_West_view_20190416_1.jpg",
        },
      },
    },
    {
      title: "疫病をしずめる神",
      body: "八坂神社は、疫病が去るように祈る「祇園信仰」の総本社です。全国に、八坂神社や祇園社とよばれる神社が数多くあります。本殿は、祇園祭をになう人々によって守られてきました。",
      kata: ["butsuzo", "kurashi"],
    },
  ],
  stories: [
    {
      title: "祇園祭のはじまり",
      body: "869年（貞観11年）、都で疫病がはやったとき、八坂の神に祈って災いをしずめたのが祇園祭のはじまりとされます。祭は7月に行われ、1100年をこえて続いています。",
    },
    {
      title: "お寺でもあった",
      body: "江戸時代までは「祇園感神院」「祇園社」とよばれ、神と仏をいっしょにまつっていました。明治時代の神仏分離で、いまの「八坂神社」という名前になりました。",
    },
    {
      title: "大みそかの白朮祭",
      body: "大みそかから元日にかけて、白朮（おけら）祭が行われます。新しい年をむかえる京都の行事の1つです。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "656年など、古い創祀の説がある" },
    { key: "文化財", score: 4, why: "本殿が国宝。西楼門が重要文化財" },
    { key: "歴史の舞台", score: 5, why: "869年から続く祇園祭の神社" },
    { key: "技", score: 4, why: "本殿と拝殿を1つの屋根でおおう祇園造" },
    { key: "影響", score: 5, why: "全国の八坂神社・祇園社の総本社" },
  ],
  compare: [
    {
      id: "shimogamo",
      text: "下鴨神社は葵祭、八坂神社は祇園祭。京都の2つの大きな祭の神社です。祭のはじまりと目的を比べましょう。",
    },
    {
      id: "fushimiinari",
      text: "伏見稲荷大社は全国の稲荷神社の、八坂神社は全国の八坂神社・祇園社の総本社です。何をいのる神社として広まったかを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "四条通の突き当たりに立つ朱塗りの門を見つけよう。この門の名前は？",
      choices: ["南楼門", "西楼門", "東門", "北門"],
      answer: 1,
      reveal: "西楼門。重要文化財です。ただし正門は南の楼門です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "本殿の前に立って確かめよう。本殿はどの方角を向いている？",
      choices: ["東", "西", "南", "北"],
      answer: 2,
      reveal: "南。町から見える西楼門と、神社の正面はちがう向きです。",
    },
    {
      id: "m3",
      kind: "read",
      task: "案内を読もう。本殿が国宝になったのは何年？",
      choices: ["1654年", "1869年", "1994年", "2020年"],
      answer: 3,
      reveal: "2020年。いまの本殿は1654年に建てられました。",
    },
  ],
  quiz: [
    {
      q: "八坂神社は、地元の人に何とよばれていますか。",
      a: "祇園さん",
      why: "昔は祇園社・祇園感神院とよばれた。",
    },
    {
      q: "本殿と拝殿を1つの屋根でおおう形を何といいますか。",
      a: "祇園造",
      why: "いまの本殿は1654年の建物で、国宝。",
    },
    {
      q: "四条通の突き当たりに立つ朱塗りの門の名前は何ですか。",
      a: "西楼門",
      why: "重要文化財。正門は南の楼門。",
    },
  ],
  sources: [
    {
      label: "文化遺産オンライン「八坂神社本殿」",
      url: "https://online.bunka.go.jp/heritages/detail/194450",
    },
    {
      label: "GOOD LUCK TRIP「八坂神社」（監修：八坂神社）",
      url: "https://www.gltjp.com/ja/directory/item/12121/",
    },
    {
      label: "るるぶ&more.「八坂神社（祇園さん）」",
      url: "https://rurubu.jp/andmore/spot/80026751",
    },
    {
      label:
        "コトバンク「八坂神社」（精選版 日本国語大辞典・日本歴史地名大系ほか）",
      url: "https://kotobank.jp/word/%E5%85%AB%E5%9D%82%E7%A5%9E%E7%A4%BE-143638",
    },
  ],
  checkedAt: "2026-12-03",
};
