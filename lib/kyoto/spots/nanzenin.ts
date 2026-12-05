import type { KyotoSpot } from "../types";

// 南禅院（南禅寺の塔頭。京都市左京区南禅寺福地町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、ニッポン旅マガジン「南禅寺」の南禅院の項と、まっぷる「南禅院」で確かめた（2026-12-05）。
// 庭の国の指定は、ニッポン旅マガジンは「名勝」、まっぷるは「史跡」と書いているので、出典名をつけて両方を書く。
// 亀山法皇の廟所は宮内庁の管理なので、見られるものとしては書かない。料金・時間は書かない。

export const NANZENIN: KyotoSpot = {
  id: "nanzenin",
  kind: "tera",
  name: "南禅院",
  reading: "なんぜんいん",
  hitokoto:
    "南禅寺の別院。亀山天皇が1264年に営んだ離宮の跡にあり、南禅寺が始まった場所とされる。鎌倉時代の終わりごろにつくられた、池をめぐる庭が残る。",
  data: [
    ["始まり", "亀山天皇が1264年に営んだ離宮（禅林寺殿）の跡"],
    ["方丈", "1703年、桂昌院（徳川綱吉の母）が再建"],
    ["庭", "鎌倉時代の終わりごろの池泉回遊式庭園"],
    ["場所", "京都市左京区南禅寺福地町"],
  ],
  image: {
    src: "/media/kyoto/nanzenin.jpg",
    width: 1280,
    height: 960,
    alt: "木々にかこまれた池と、苔の岸",
    credit: {
      via: "Wikimedia Commons",
      author: "Daderot",
      license: "Public domain",
      licenseUrl: "/",
      source:
        "https://commons.wikimedia.org/wiki/File:Nanzen-in_-_Nanzenji_-_IMG_5397.JPG",
    },
  },
  official: {
    label: "ニッポン旅マガジン「南禅寺」",
    url: "https://tabi-mag.jp/ky0273/",
  },
  tour: [
    {
      src: "/media/kyoto/nanzenin-t1.jpg",
      width: 1280,
      height: 960,
      alt: "苔の屋根の小さな建物の入口",
      caption: "入口",
      credit: {
        via: "Wikimedia Commons",
        author: "Daderot",
        license: "Public domain",
        source:
          "https://commons.wikimedia.org/wiki/File:Nanzen-in_-_Nanzenji_-_IMG_5366.JPG",
      },
    },
    {
      src: "/media/kyoto/nanzenin-t2.jpg",
      width: 1280,
      height: 960,
      alt: "厚い檜皮の屋根の軒",
      caption: "屋根",
      credit: {
        via: "Wikimedia Commons",
        author: "Daderot",
        license: "Public domain",
        source:
          "https://commons.wikimedia.org/wiki/File:Nanzen-in_-_Nanzenji_-_IMG_5363.JPG",
      },
    },
  ],
  points: [
    {
      title: "鎌倉時代の池の庭",
      body: "ニッポン旅マガジンによると、南禅院の庭は、池のまわりを歩いてめぐる池泉回遊式の庭で、夢窓疎石がつくったと伝わります。「京都で唯一現存する鎌倉時代の名園」とされ、「京都の三名勝史蹟庭園」のひとつにかぞえられます。",
      kata: ["niwa"],
    },
    {
      title: "竜の形の池",
      body: "ニッポン旅マガジンによると、上の池「曹源池」は竜の形をしていて、まん中に蓬莱島があります。下の池には、心の字の形をした心字島があります。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/nanzenin-p1.jpg",
        width: 1280,
        height: 960,
        alt: "緑の木々の奥に建つ、大きな屋根の建物",
        caption: "庭から見た建物",
        credit: {
          via: "Wikimedia Commons",
          author: "Daderot",
          license: "Public domain",
          source:
            "https://commons.wikimedia.org/wiki/File:Nanzen-in_-_Nanzenji_-_IMG_5401.JPG",
        },
      },
    },
    {
      title: "桂昌院が再建した方丈",
      body: "ニッポン旅マガジンによると、いまの方丈は1703年、徳川5代将軍・綱吉の母、桂昌院が再建しました。中には、狩野常信の筆といわれる襖絵『柳鶯図』があります。",
      kata: ["tatemono", "sakuhin"],
      image: {
        src: "/media/kyoto/nanzenin-p2.jpg",
        width: 1280,
        height: 960,
        alt: "庭の向こうに建つ、反った屋根の方丈",
        caption: "方丈",
        credit: {
          via: "Wikimedia Commons",
          author: "Daderot",
          license: "Public domain",
          source:
            "https://commons.wikimedia.org/wiki/File:Nanzen-in_-_Nanzenji_-_IMG_5394.JPG",
        },
      },
    },
  ],
  stories: [
    {
      title: "南禅寺はここから始まった",
      body: "まっぷるによると、南禅院は、亀山天皇が営んだ離宮を禅寺に改めたもので、南禅寺が始まった場所に建っています。ニッポン旅マガジンによると、離宮の「禅林寺殿」は1291年に大明国師（無関普門）にあたえられ、これが南禅寺になりました。",
    },
    {
      title: "亀山法皇のお墓",
      body: "ニッポン旅マガジンによると、南禅院は亀山天皇をまつる別院で、庭の東南のすみには、宮内庁が管理する亀山法皇の廟所（お墓）があります。",
    },
    {
      title: "名勝か、史跡か",
      body: "庭の国の指定を、ニッポン旅マガジンは「国の名勝」、まっぷるは「国の史跡」と書いています。資料によって書き方がちがうときは、両方を見くらべましょう。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "1264年の離宮の跡、鎌倉時代の庭" },
    { key: "文化財", score: 4, why: "国の指定を受けた庭" },
    {
      key: "歴史の舞台",
      score: 5,
      why: "南禅寺が始まった場所、亀山法皇の廟所",
    },
    { key: "技", score: 4, why: "竜の形の池をめぐる池泉回遊式の庭" },
    { key: "影響", score: 4, why: "京都の三名勝史蹟庭園のひとつ" },
  ],
  compare: [
    {
      id: "nanzenji",
      text: "南禅院は南禅寺の境内にあり、南禅寺の始まりの場所です。本山と比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "南禅院は、どの天皇の離宮の跡にある？",
      choices: ["亀山天皇", "後醍醐天皇", "桓武天皇", "後白河天皇"],
      answer: 0,
      reveal: "亀山天皇。1264年に離宮を営みました。",
    },
    {
      id: "m2",
      kind: "find",
      task: "上の池「曹源池」は、何の形をしているといわれる？",
      choices: ["竜", "亀", "鶴", "ひょうたん"],
      answer: 0,
      reveal: "竜の形。まん中に蓬莱島があります。",
    },
    {
      id: "m3",
      kind: "read",
      task: "1703年に方丈を再建したのはだれ？",
      choices: ["桂昌院", "北政所（ねね）", "春日局", "芳春院（まつ）"],
      answer: 0,
      reveal: "桂昌院。徳川綱吉の母です。",
    },
  ],
  quiz: [
    {
      q: "南禅院の庭をつくったと伝わる僧はだれですか。",
      a: "夢窓疎石",
      why: "ニッポン旅マガジンによる。",
    },
    {
      q: "南禅院の方丈の襖絵『柳鶯図』は、だれの筆といわれますか。",
      a: "狩野常信",
      why: "ニッポン旅マガジンによる。",
    },
    {
      q: "亀山天皇の離宮「禅林寺殿」は、1291年にだれにあたえられましたか。",
      a: "大明国師（無関普門）",
      why: "これが南禅寺の始まり。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「南禅寺」（南禅院の項）",
      url: "https://tabi-mag.jp/ky0273/",
    },
    {
      label: "ニッポン旅マガジン「南禅寺方丈」",
      url: "https://tabi-mag.jp/ky0435/",
    },
    {
      label: "まっぷる「南禅院」",
      url: "https://www.mapple.net/article/37802/",
    },
  ],
  checkedAt: "2026-12-05",
};
