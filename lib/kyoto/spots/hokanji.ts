import type { KyotoSpot } from "../types";

// 法観寺（八坂の塔。京都市東山区八坂上町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 公式サイトは資料に見当たらなかったので、ニッポン旅マガジン「八坂の塔（法観寺）」、るるぶ&more.、京阪電車「京都ツウのススメ 京の塔」（2012年）、
// GOOD LUCK TRIP（施設監修）で確かめた（2026-12-05）。
// 創建の年は資料で589年・592年とゆれるので書かない。「如意輪観音のお告げ」は京阪だけなので、出典名をつける。
// 塔の中の公開は不定期（日付・料金・時間は書かない）。

export const HOKANJI: KyotoSpot = {
  id: "hokanji",
  kind: "tera",
  name: "八坂の塔（法観寺）",
  reading: "やさかのとう（ほうかんじ）",
  hitokoto:
    "東山のシンボルとして知られる、高さ約46mの五重塔。いまの塔は1440年に室町幕府の将軍・足利義教が建て直したもので、国の重要文化財。聖徳太子がつくったと伝わる寺の塔で、「八坂の塔」とよばれる。",
  data: [
    ["宗派", "臨済宗建仁寺派"],
    ["五重塔", "高さ約46m。1440年に足利義教が再建。重要文化財"],
    ["塔の中", "五智如来（大日・釈迦・阿閦・宝生・阿弥陀）"],
    ["場所", "京都市東山区八坂通下河原東入ル八坂上町"],
  ],
  image: {
    src: "/media/kyoto/hokanji.jpg",
    width: 1280,
    height: 853,
    alt: "青空にそびえる五重塔と、まわりの町家",
    credit: {
      via: "Wikimedia Commons",
      author: "Suicasmo",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Yasaka_no_T%C5%8D_20211123-1.jpg",
    },
  },
  official: {
    label: "ニッポン旅マガジン「八坂の塔（法観寺）」",
    url: "https://tabi-mag.jp/ky0090/",
  },
  tour: [
    {
      src: "/media/kyoto/hokanji-t1.jpg",
      width: 1280,
      height: 853,
      alt: "石だたみの坂道の先に見える五重塔",
      caption: "八坂通から見た塔",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:150124_At_Yasakakamimachi_Kyoto_Japan01n.jpg",
      },
    },
    {
      src: "/media/kyoto/hokanji-t2.jpg",
      width: 1062,
      height: 1280,
      alt: "色をつけた古い写真の五重塔",
      caption: "1900年ごろの八坂の塔",
      credit: {
        via: "Wikimedia Commons",
        author: "National Museum of Science and Technology",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:H%C5%8Dkan-ji_Yasaka_Pagoda,_Kyoto_(%E6%B3%95%E8%A6%B3%E5%AF%BA_%E5%85%AB%E5%9D%82%E3%81%AE%E5%A1%94,_%E4%BA%AC%E9%83%BD),_circa_1900.jpg",
      },
    },
  ],
  points: [
    {
      title: "高さ約46mの五重塔",
      body: "1440年（永享12年）に足利義教が建て直した五重塔で、国の重要文化財です。るるぶ&more.によると、応仁の乱でも焼けのこりました。木造の五重塔としては、国内でも指おりの高さです。",
      kata: ["tatemono"],
    },
    {
      title: "塔の中に入れる",
      body: "ふだんは見られませんが、公開のときには、塔の1層目の中と、2層目まで上がることができます。塔の中には、大日如来を中心とする5つの如来の像がまつられています。",
      kata: ["butsuzo"],
      image: {
        src: "/media/kyoto/hokanji-p1.jpg",
        width: 1152,
        height: 864,
        alt: "塔の中の、急な木の階段",
        caption: "塔の中の階段",
        credit: {
          via: "Wikimedia Commons",
          author: "＋－",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:YasakanoTouNaibuKaidan.jpg",
        },
      },
    },
    {
      title: "まん中をつらぬく心柱",
      body: "塔のまん中には、上から下まで1本の「心柱」が通っています。GOOD LUCK TRIP によると、地震のゆれをやわらげるつくり（免震構造）になっています。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "聖徳太子の寺",
      body: "飛鳥時代、聖徳太子がつくったと伝わります。京阪電車の「京の塔」特集によると、聖徳太子は如意輪観音のお告げによってこの寺を建てたといわれます。旅マガジンによると、平安京ができるより前から寺があったことは確かとされます。",
    },
    {
      title: "何度も焼けて、建て直された",
      body: "塔は、何度か火事で焼けました。いまの塔は、室町幕府の6代将軍・足利義教が1440年に建て直したものです。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "飛鳥時代に始まったと伝わる" },
    { key: "文化財", score: 4, why: "五重塔は国の重要文化財" },
    {
      key: "歴史の舞台",
      score: 4,
      why: "足利義教が再建。応仁の乱でも焼けのこる",
    },
    { key: "技", score: 5, why: "高さ約46mの木造の塔と心柱" },
    { key: "影響", score: 5, why: "東山のシンボルとして知られる" },
  ],
  compare: [
    {
      id: "kiyomizudera",
      text: "清水寺にも三重塔があります。八坂の塔（五重塔）と、屋根の数や高さを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "塔の屋根を数えよう。いくつある？",
      choices: ["5つ", "3つ", "7つ", "9つ"],
      answer: 0,
      reveal: "5つ。五重塔です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "いまの塔を建て直した室町幕府の将軍はだれ？",
      choices: ["足利義教", "足利尊氏", "足利義満", "足利義政"],
      answer: 0,
      reveal: "足利義教。1440年に建て直しました。",
    },
    {
      id: "m3",
      kind: "read",
      task: "八坂の塔の高さは約何メートル？",
      choices: ["約46m", "約20m", "約80m", "約100m"],
      answer: 0,
      reveal: "約46m。木造の五重塔として指おりの高さです。",
    },
  ],
  quiz: [
    {
      q: "八坂の塔の正式な寺の名前は何ですか。",
      a: "法観寺",
      why: "臨済宗建仁寺派の寺。",
    },
    {
      q: "いまの八坂の塔が建て直されたのは何年ですか。",
      a: "1440年（永享12年）",
      why: "足利義教による再建。",
    },
    {
      q: "塔の中にまつられているのは、どんな仏さまですか。",
      a: "大日如来を中心とする5つの如来（五智如来）",
      why: "公開のときに見られる。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「八坂の塔（法観寺）」",
      url: "https://tabi-mag.jp/ky0090/",
    },
    {
      label: "るるぶ&more.「法観寺（八坂の塔）」",
      url: "https://rurubu.jp/andmore/spot/80026733",
    },
    {
      label: "京阪電車「京都ツウのススメ 京の塔」（2012年）",
      url: "https://www.keihan.co.jp/navi/kyoto_tsu/tsu201208.html",
    },
    {
      label: "GOOD LUCK TRIP「法観寺（八坂の塔）」",
      url: "https://www.gltjp.com/ja/directory/item/17413/",
    },
  ],
  checkedAt: "2026-12-05",
};
