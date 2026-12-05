import type { KyotoSpot } from "../types";

// 等持院（京都市北区等持院北町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、ニッポン旅マガジン「等持院」と、るるぶ&more.「等持院」で確かめた（2026-12-05）。
// 霊光殿の木像は、るるぶが「尊氏から義昭まで（5代・14代をのぞく）」、ニッポン旅マガジンが「歴代将軍と徳川家康」と書くので、両方を出典名つきで書く。
// 茶室は「清漣亭」とも書かれるが、読んだ資料（ニッポン旅マガジン）の表記「清蓮亭」にそろえる。戦いの話は書かない。料金・時間は書かない。

export const TOJIIN: KyotoSpot = {
  id: "tojiin",
  kind: "tera",
  name: "等持院",
  reading: "とうじいん",
  hitokoto:
    "足利尊氏が1341年に建てた足利将軍家の菩提寺。霊光殿には歴代将軍の木像がならび、夢窓疎石の作と伝わる庭がある。",
  data: [
    ["始まり", "1341年、足利尊氏が夢窓疎石をまねいて建てる"],
    ["宗派", "臨済宗天龍寺派"],
    ["見どころ", "霊光殿（歴代将軍の木像）、東の心字池と西の芙蓉池の庭"],
    ["場所", "京都市北区等持院北町"],
  ],
  image: {
    src: "/media/kyoto/tojiin.jpg",
    width: 1280,
    height: 853,
    alt: "岩と丸くかりこんだ木が重なる庭",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:251231_Toji-in_Kyoto_Japan33s3.jpg",
    },
  },
  official: {
    label: "ニッポン旅マガジン「等持院」",
    url: "https://tabi-mag.jp/ky0103/",
  },
  tour: [
    {
      src: "/media/kyoto/tojiin-t1.jpg",
      width: 1280,
      height: 853,
      alt: "瓦屋根の門と、その先の参道",
      caption: "門",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:251231_Toji-in_Kyoto_Japan01s3.jpg",
      },
    },
    {
      src: "/media/kyoto/tojiin-t2.jpg",
      width: 1280,
      height: 853,
      alt: "木々の向こうの白壁と木組みの建物",
      caption: "方丈",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:251231_Toji-in_Kyoto_Japan08s3.jpg",
      },
    },
  ],
  points: [
    {
      title: "将軍の木像がならぶ霊光殿",
      body: "るるぶ&more.によると、霊光殿には、初代の尊氏から15代の義昭まで、歴代将軍の木像（5代と14代をのぞく）がならびます。ニッポン旅マガジンによると、徳川家康の木像もあり、家康が42歳の厄ばらいのために石清水八幡宮の豊蔵坊におさめたものが、明治時代に等持院にうつされました。",
      kata: ["butsuzo"],
      image: {
        src: "/media/kyoto/tojiin-p0.jpg",
        width: 1280,
        height: 852,
        alt: "新緑のかえでの奥に建つ白壁のお堂",
        caption: "霊光殿",
        credit: {
          via: "Wikimedia Commons",
          author: "Atelier Verde",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Toji-in_Temple_Reikou-den140512NI1.JPG",
        },
      },
    },
    {
      title: "東と西の2つの庭",
      body: "るるぶ&more.によると、夢窓疎石の作と伝わる庭は、東の心字池と西の芙蓉池の2つでできています。書院から見る西の庭は、石組がダイナミックで、池にかかる石橋など、こった造りです。",
      kata: ["niwa"],
    },
    {
      title: "茶室「清蓮亭」と方丈",
      body: "ニッポン旅マガジンによると、西の芙蓉池の庭には茶室「清蓮亭」が建っています。方丈は、1616年に福島正則が妙心寺の塔頭に建てたものを、1818年にうつしたものです。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "足利将軍家の菩提寺",
      body: "ニッポン旅マガジンによると、等持院は、足利尊氏が夢窓疎石をまねいて建てた寺です。尊氏がここにほうむられてから、足利将軍家の菩提寺として栄えました。境内には、尊氏の墓といわれる宝筐印塔もあります。",
    },
    {
      title: "日本映画の父の像",
      body: "ニッポン旅マガジンによると、境内には、日本で初めての劇映画を撮影し「日本映画の父」といわれるマキノ省三の像が、1957年に建てられています。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "1341年に始まる" },
    { key: "文化財", score: 4, why: "歴代将軍の木像" },
    { key: "歴史の舞台", score: 5, why: "足利将軍家の菩提寺" },
    { key: "技", score: 4, why: "夢窓疎石の作と伝わる庭" },
    { key: "影響", score: 4, why: "室町幕府とのつながり" },
  ],
  compare: [
    {
      id: "tenryuji",
      text: "天龍寺も、足利尊氏と夢窓疎石にゆかりのある寺です。2つの寺の庭を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "等持院を建てた人はだれ？",
      choices: ["足利尊氏", "足利義満", "源頼朝", "織田信長"],
      answer: 0,
      reveal: "足利尊氏。1341年のことです。",
    },
    {
      id: "m2",
      kind: "find",
      task: "歴代将軍の木像がならぶお堂の名前は？",
      choices: ["霊光殿", "金堂", "法堂", "舎利殿"],
      answer: 0,
      reveal: "霊光殿です。",
    },
    {
      id: "m3",
      kind: "count",
      task: "等持院の庭は、いくつの池でできている？",
      choices: ["2つ", "1つ", "3つ", "5つ"],
      answer: 0,
      reveal: "2つ。東の心字池と西の芙蓉池です。",
    },
  ],
  quiz: [
    {
      q: "等持院の庭をつくったと伝わる僧はだれですか。",
      a: "夢窓疎石",
      why: "天龍寺や西芳寺の庭でも知られる。",
    },
    {
      q: "霊光殿には、足利将軍のほかに、だれの木像がありますか。",
      a: "徳川家康",
      why: "ニッポン旅マガジンによる。",
    },
    {
      q: "「日本映画の父」といわれ、等持院に像がある人はだれですか。",
      a: "マキノ省三",
      why: "1957年に像が建てられた。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「等持院」",
      url: "https://tabi-mag.jp/ky0103/",
    },
    {
      label: "るるぶ&more.「等持院」",
      url: "https://rurubu.jp/andmore/spot/80025976",
    },
  ],
  checkedAt: "2026-12-05",
};
