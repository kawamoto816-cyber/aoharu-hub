import type { KyotoSpot } from "../types";

// 大悲閣 千光寺（京都市西京区嵐山中尾下町62）。嵐山の中腹にある寺。
// 事実は、京都観光Navi 駒札「大悲閣（千光寺）」・京都観光Navi「大悲閣 千光寺」、
// るるぶ&more.の記事（2018年更新）、じゃらんnet「大悲閣千光寺」（紹介文・基本情報だけ）で確かめた（2026-12-05）。クチコミは使わない。
// 了以の像は「木像」（駒札）と「等身坐像」（京都観光Navi）で書き方がちがうので、出典名をつけて書く。料金・時間は書かない。

export const DAIHIKAKU: KyotoSpot = {
  id: "daihikaku",
  kind: "tera",
  name: "大悲閣 千光寺",
  reading: "だいひかく せんこうじ",
  hitokoto:
    "嵐山の中腹、保津川を見下ろす場所にある禅宗の寺。保津川や高瀬川を切りひらいた江戸時代の商人・角倉了以が建てた。京都の町を見わたせる。",
  data: [
    ["始まり", "1614年（慶長19年）、角倉了以が建てた（駒札）"],
    ["宗派", "禅宗（駒札）"],
    ["本尊", "千手観音（了以が大切にした仏）"],
    ["場所", "京都市西京区嵐山中尾下町62"],
  ],
  image: {
    src: "/media/kyoto/daihikaku.jpg",
    width: 1280,
    height: 960,
    alt: "紅葉した山の中腹に建つお堂",
    credit: {
      via: "Wikimedia Commons",
      author: "Hiroyuki0904",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Senkouji.JPG",
    },
  },
  official: {
    label: "京都観光Navi 駒札「大悲閣（千光寺）」",
    url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=391",
  },
  tour: [
    {
      src: "/media/kyoto/daihikaku-t1.jpg",
      width: 1280,
      height: 853,
      alt: "黄色や赤に色づいた山の中の、小さなお堂",
      caption: "山の中腹のお堂",
      credit: {
        via: "Wikimedia Commons",
        author: "KimonBerlin",
        license: "CC BY-SA 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Shonenji_temple_(8279737034).jpg",
      },
    },
  ],
  points: [
    {
      title: "川を切りひらいた角倉了以",
      body: "駒札によると、角倉了以は外国との民間の貿易を始めた人で、保津川・富士川・天竜川・高瀬川などの川を切りひらいて、舟が通れるようにしました。晩年はこの地にくらしたといわれます。",
      kata: ["ricchi"],
    },
    {
      title: "中腹からのながめ",
      body: "京都観光Naviによると、寺は嵐山の中腹、100mほどの高さにあり、京都の市内を一望できます。るるぶ&more.では、保津峡や大文字山、比叡山まで見わたせると書かれています。",
      kata: ["ricchi"],
    },
    {
      title: "了以の像",
      body: "駒札によると、本堂には、法衣すがたの了以の木像がまつられています。京都観光Naviでは「等身坐像」と書かれています。",
      kata: ["butsuzo"],
      image: {
        src: "/media/kyoto/daihikaku-p2.jpg",
        width: 1212,
        height: 1280,
        alt: "法衣すがたで座る角倉了以の木像の古い白黒写真",
        caption: "角倉了以の像（古い写真）",
        credit: {
          via: "Wikimedia Commons",
          author: "作者不明",
          license: "パブリックドメイン",
          source:
            "https://commons.wikimedia.org/wiki/File:Wooden_statue_of_Suminokura_Ryoi.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "林羅山の碑と夢窓国師の石",
      body: "駒札によると、境内には、了以の子・素庵が建てた、林羅山の文による了以をたたえる碑と、夢窓国師が座禅をしたと伝わる大きな石があります。",
    },
    {
      title: "文人が訪れた寺",
      body: "京都観光Naviによると、芭蕉をはじめ、それぞれの時代の文人がおとずれた場所です。",
    },
    {
      title: "200ほどの石段",
      body: "るるぶ&more.によると、参道には200ほどの石段が続きます。秋には、まわりの山が赤や黄色の紅葉にそまります。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "1614年に建てられた" },
    { key: "文化財", score: 2, why: "了以の像と林羅山の文の碑" },
    { key: "歴史の舞台", score: 4, why: "川を切りひらいた角倉了以の寺" },
    { key: "技", score: 2, why: "山の中腹に建つお堂" },
    { key: "影響", score: 3, why: "保津川・高瀬川の水運につながる" },
  ],
  compare: [
    {
      id: "tenryuji",
      text: "天龍寺も嵐山にある禅宗の寺です。夢窓国師が開いた寺として知られます。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "本堂にまつられている、この寺を建てた人の像はだれ？",
      choices: ["角倉了以", "夢窓国師", "松尾芭蕉", "林羅山"],
      answer: 0,
      reveal: "角倉了以です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "角倉了以が切りひらいた川は、どれ？",
      choices: ["保津川", "鴨川", "宇治川", "堀川"],
      answer: 0,
      reveal: "保津川です。高瀬川なども切りひらきました（駒札）。",
    },
    {
      id: "m3",
      kind: "find",
      task: "境内の、夢窓国師が座禅をしたと伝わるものは？",
      choices: ["大きな石", "古い松", "井戸", "鐘"],
      answer: 0,
      reveal: "大きな石（座禅石）です（駒札）。",
    },
  ],
  quiz: [
    {
      q: "大悲閣 千光寺を建てたのはだれですか。",
      a: "角倉了以",
      why: "駒札、京都観光Naviによる。",
    },
    {
      q: "大悲閣 千光寺の本尊は何ですか。",
      a: "千手観音",
      why: "駒札による。",
    },
    {
      q: "了以をたたえる碑の文を書いたのはだれですか。",
      a: "林羅山",
      why: "駒札による。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi 駒札「大悲閣（千光寺）」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=391",
    },
    {
      label: "京都観光Navi「大悲閣 千光寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=548",
    },
    {
      label: "るるぶ&more.「教えたくない秘密の嵐山旅」",
      url: "https://rurubu.jp/andmore/article/4315",
    },
    {
      label: "じゃらんnet「大悲閣千光寺」",
      url: "https://www.jalan.net/kankou/spt_guide000000189872/",
    },
  ],
  checkedAt: "2026-12-05",
};
