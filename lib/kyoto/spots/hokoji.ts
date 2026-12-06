import type { KyotoSpot } from "../types";

// 方広寺（京都市東山区大和大路通七条上ル茶屋町527-2）。豊臣秀吉が大仏をまつるためにつくった天台宗の寺。
// 事実は、京都市「フィールド・ミュージアム京都 都市史19 大仏殿」、ニッポン旅マガジン「方広寺」「方広寺・国家安康の鐘」
// 「方広寺・大仏殿跡」、きょうと修学旅行ナビ「方広寺」で確かめた（2026-12-06）。クチコミは使わない。
// 大仏の高さは資料で「約19m」（京都市）と「18m」（旅マガジン ky0088）に分かれるので、京都市の数字に出典名をつけて書く。
// 鐘の銘文と大坂の陣のつながりは、短い事実だけ書く。戦い・地震・火事のくわしいこと、耳塚のことは書かない。料金・時間は書かない。

export const HOKOJI: KyotoSpot = {
  id: "hokoji",
  kind: "tera",
  name: "方広寺",
  reading: "ほうこうじ",
  hitokoto:
    "豊臣秀吉が、大仏をまつるためにつくった天台宗の寺。「国家安康」の文字で知られる、重要文化財の大きな鐘がある。",
  data: [
    ["始まり", "1586年（天正14年）、豊臣秀吉が大仏づくりを計画した"],
    ["宗派", "天台宗"],
    ["場所", "京都市東山区大和大路通七条上ル茶屋町527-2"],
  ],
  image: {
    src: "/media/kyoto/hokoji.jpg",
    width: 1280,
    height: 853,
    alt: "青空の下の、大きな瓦屋根の本堂",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source:
        "https://commons.wikimedia.org/wiki/File:Hokoji_Kyoto01bs1920.jpg",
    },
  },
  official: {
    label: "京都市「都市史19 大仏殿」",
    url: "https://www2.city.kyoto.lg.jp/somu/rekishi/fm/nenpyou/htmlsheet/toshi19.html",
  },
  tour: [
    {
      src: "/media/kyoto/hokoji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石の台の上に建つ、反った屋根の鐘楼",
      caption: "鐘楼",
      credit: {
        via: "Wikimedia Commons",
        author: "先従隗始",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:H%C5%8Dk%C5%8D-ji_Temple_20200909_01.jpg",
      },
    },
    {
      src: "/media/kyoto/hokoji-t2.jpg",
      width: 1280,
      height: 960,
      alt: "鐘楼の中につるされた、大きな青銅の鐘",
      caption: "重要文化財の鐘",
      credit: {
        via: "Wikimedia Commons",
        author: "popsaurus",
        license: "CC BY 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E6%96%B9%E5%BA%83%E5%AF%BA_%E9%90%98%EF%BC%88H%C5%8Dk%C5%8D-ji_Temple_bell%EF%BC%89_-_panoramio.jpg",
      },
    },
    {
      src: "/media/kyoto/hokoji-t3.jpg",
      width: 712,
      height: 898,
      alt: "鐘の表面にきざまれた文字のうち、白いわくでかこまれた「君臣豊楽」と「国家安康」",
      caption: "「国家安康」「君臣豊楽」の文字",
      credit: {
        via: "Wikimedia Commons",
        author: "Fg2",
        license: "パブリックドメイン",
        licenseUrl: "/",
        source:
          "https://commons.wikimedia.org/wiki/File:Hokoji-BellDetail-M1767.jpg",
      },
    },
  ],
  points: [
    {
      title: "秀吉の大仏",
      body: "京都市の資料によると、1586年に豊臣秀吉が大仏づくりを計画し、1595年ごろに大仏殿ができました。京都市の資料では、大仏は高さ約19メートルの木の坐像だったとされます。",
      kata: ["butsuzo"],
    },
    {
      title: "「国家安康」の鐘",
      body: "1614年（慶長19年）、豊臣秀頼が大仏殿を建てなおしたときにつくられた鐘で、重要文化財です（京都市・旅マガジン）。きざまれた「国家安康」「君臣豊楽」の文字を徳川家康がとがめたことが、大坂の陣のきっかけになったとされます。",
      kata: ["sakuhin"],
    },
    {
      title: "大仏殿のあと",
      body: "京都市の資料によると、近くには大仏殿のあとが緑地として残り、発掘で建物の土台が見つかりました。大きな石を積んだ石塁も国の史跡になっています。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "日本三大梵鐘の一つ",
      body: "ニッポン旅マガジンによると、方広寺の鐘は「日本三大梵鐘」の一つにかぞえられています。",
    },
    {
      title: "何度もつくりなおされた大仏",
      body: "京都市の資料によると、大仏は地震や火事で何度も失われ、そのたびにつくりなおされました。いまの本堂には、10分の1の大きさにした大仏がまつられています。",
    },
    {
      title: "佛光寺のあった場所",
      body: "ニッポン旅マガジンによると、方広寺は、もともと佛光寺があった土地につくられ、佛光寺は別の場所に移りました。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1586年、秀吉の計画に始まる" },
    { key: "文化財", score: 4, why: "重要文化財の鐘、国の史跡の石塁" },
    { key: "歴史の舞台", score: 5, why: "秀吉の大仏、鐘の銘文" },
    { key: "技", score: 4, why: "日本三大梵鐘の一つ" },
    { key: "影響", score: 4, why: "大坂の陣のきっかけになったとされる鐘" },
  ],
  compare: [
    {
      id: "toyokuni",
      text: "豊国神社は、秀吉をまつる神社です。秀吉にゆかりのある2つの場所をくらべてみましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "鐘楼につるされている鐘の色は？",
      choices: ["青銅色（緑がかった色）", "金色", "白", "赤"],
      answer: 0,
      reveal: "青銅の色です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "鐘にきざまれ、白いわくでしるされている4文字は？",
      choices: ["国家安康", "天下泰平", "一期一会", "不動明王"],
      answer: 0,
      reveal: "「国家安康」です（もう一つは「君臣豊楽」）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "方広寺の大仏づくりを計画したのは？",
      choices: ["豊臣秀吉", "徳川家康", "織田信長", "足利義満"],
      answer: 0,
      reveal: "豊臣秀吉です（京都市の資料）。",
    },
  ],
  quiz: [
    {
      q: "方広寺の鐘がつくられたのは何年ですか。",
      a: "1614年（慶長19年）",
      why: "京都市の資料、ニッポン旅マガジンによる。",
    },
    {
      q: "方広寺の宗派は何ですか。",
      a: "天台宗",
      why: "京都市の資料、ニッポン旅マガジンによる。",
    },
    {
      q: "大仏殿ができたのは何年ごろですか。",
      a: "1595年（文禄4年）ごろ",
      why: "京都市の資料、ニッポン旅マガジンによる。",
    },
  ],
  sources: [
    {
      label: "京都市「フィールド・ミュージアム京都 都市史19 大仏殿」",
      url: "https://www2.city.kyoto.lg.jp/somu/rekishi/fm/nenpyou/htmlsheet/toshi19.html",
    },
    {
      label: "ニッポン旅マガジン「方広寺」",
      url: "https://tabi-mag.jp/ky0088/",
    },
    {
      label: "ニッポン旅マガジン「方広寺・国家安康の鐘」",
      url: "https://tabi-mag.jp/ky0610/",
    },
    {
      label: "ニッポン旅マガジン「方広寺・大仏殿跡（大仏殿跡緑地）」",
      url: "https://tabi-mag.jp/ky0603/",
    },
    {
      label: "きょうと修学旅行ナビ「方広寺」",
      url: "https://shugakuryoko.kyoto.travel/spot/429/",
    },
  ],
  checkedAt: "2026-12-06",
};
