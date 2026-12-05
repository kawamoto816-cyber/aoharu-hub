import type { KyotoSpot } from "../types";

// 宝泉院（京都市左京区大原勝林院町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、観光庁「地域観光資源の多言語解説文データベース」の「宝泉院 額縁庭園」と、
// 京都観光Navi「秋の夜灯り 大原宝泉院」（2026年度は中止の案内）で確かめた（2026-12-05）。
// 始まりの年は、観光庁の日本語版が「11世紀初頭(1200年頃)」と食いちがうので、英語版と京都観光Naviにそろえて「約800年前（1200年ごろ）」と書く。
// 「血天井」などは読んだ資料にないので書かない。五葉松の天然記念物の指定も資料にないので書かない。料金・時間は書かない。

export const HOSENIN: KyotoSpot = {
  id: "hosenin",
  kind: "tera",
  name: "宝泉院",
  reading: "ほうせんいん",
  hitokoto:
    "大原の勝林院の僧坊として始まった天台宗の寺。柱と柱のあいだを額縁に見立てて庭をながめる「額縁庭園」と、樹齢約700年とされる五葉松で知られる。",
  data: [
    ["始まり", "約800年前（1200年ごろ）、勝林院の僧坊として"],
    ["宗派", "天台宗"],
    ["庭", "盤桓園（額縁庭園）"],
    ["場所", "京都市左京区大原勝林院町"],
  ],
  image: {
    src: "/media/kyoto/hosenin.jpg",
    width: 1280,
    height: 853,
    alt: "明かりに照らされた紅葉と竹林の庭",
    credit: {
      via: "Wikimedia Commons",
      author: "ttshr1970",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Hosen-in,_Bankan-en_(Garden)_-1_(November_2013)_-_panoramio.jpg",
    },
  },
  official: {
    label: "観光庁 多言語解説文データベース「宝泉院 額縁庭園」",
    url: "https://www.mlit.go.jp/tagengo-db/R1-01671.html",
  },
  tour: [
    {
      src: "/media/kyoto/hosenin-t1.jpg",
      width: 1280,
      height: 853,
      alt: "瓦屋根の門",
      caption: "門",
      credit: {
        via: "Wikimedia Commons",
        author: "Tetsuhiro Terada",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Gate,_H%C5%8Dsen-in_temple,_Kyoto_-_Apr_16,_2019.jpg",
      },
    },
    {
      src: "/media/kyoto/hosenin-t2.jpg",
      width: 1280,
      height: 851,
      alt: "こけの屋根の門と石の橋",
      caption: "参道と門",
      credit: {
        via: "Wikimedia Commons",
        author: "Asturio Cantabrio",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Hosenin_(Kyoto)_ac_(2).jpg",
      },
    },
  ],
  points: [
    {
      title: "柱が額縁になる庭",
      body: "京都観光Naviによると、客殿の西の庭「盤桓園」は、柱と柱のあいだを額に見立ててながめる庭で、「額縁庭園」ともよばれます。観光庁の解説によると、木の柱と横木にかこまれた庭は、絵のように見えます。右がわにも、もう1つの「額縁」があります。",
      kata: ["niwa", "tatemono"],
    },
    {
      title: "樹齢約700年の五葉松",
      body: "観光庁の解説によると、庭の中央の五葉松は、樹齢約700年と考えられています。庭のうしろには背の高い竹がならび、風でゆれて音をたてます。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/hosenin-p1.jpg",
        width: 1280,
        height: 853,
        alt: "太い幹が横に広がる大きな松",
        caption: "五葉松（ライトアップ）",
        credit: {
          via: "Wikimedia Commons",
          author: "ttshr1970",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Hosen-in,_Goyo-no-matsu_(Pinus_Parviflora)_-1_(November_2014)_-_panoramio.jpg",
        },
      },
    },
    {
      title: "水琴窟の音",
      body: "観光庁の解説によると、庭には、こけにおおわれた手水鉢と「水琴窟」があります。竹の入れものに水がたまるとかたむいて水がこぼれ、もとにもどるときに音がひびきます。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "声明の道場の僧坊",
      body: "京都観光Naviによると、となりの勝林院は、平安時代の終わりから、「天台声明」の中心の道場でした。宝泉院は、その古くからの僧坊（僧が住む建物）の1つで、約800年前からあったと伝わります。",
    },
    {
      title: "お茶を飲みながら",
      body: "観光庁の解説によると、ここでは抹茶を飲みながら庭をながめ、ゆっくりと考えごとをすることができます。秋は、木々が色づき、1年でいちばん美しい時期とされます。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "約800年前に始まると伝わる" },
    { key: "文化財", score: 3, why: "樹齢約700年の五葉松" },
    { key: "歴史の舞台", score: 3, why: "天台声明の勝林院の僧坊" },
    { key: "技", score: 5, why: "柱を額縁に見立てる庭の見せ方" },
    { key: "影響", score: 4, why: "「額縁庭園」として広く知られる" },
  ],
  compare: [
    {
      id: "sanzenin",
      text: "三千院も大原にある天台宗の寺です。2つの寺の庭を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "庭を「額縁」のようにかこんでいるものは何？",
      choices: ["柱", "窓ガラス", "石垣", "鳥居"],
      answer: 0,
      reveal: "柱。柱と柱のあいだを額に見立てます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "庭の中央の五葉松の樹齢は、約何年と考えられている？",
      choices: ["約700年", "約70年", "約200年", "約1500年"],
      answer: 0,
      reveal: "約700年です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "水がこぼれるときに音がひびくしかけを何という？",
      choices: ["水琴窟", "ししおどし", "噴水", "井戸"],
      answer: 0,
      reveal: "水琴窟です。",
    },
  ],
  quiz: [
    {
      q: "宝泉院は、もともと何の寺の僧坊でしたか。",
      a: "勝林院",
      why: "天台声明の中心の道場だった。",
    },
    {
      q: "宝泉院の額縁庭園の名前は何ですか。",
      a: "盤桓園",
      why: "京都観光Naviによる。",
    },
    {
      q: "庭のうしろにならび、風でゆれて音をたてる植物は何ですか。",
      a: "竹",
      why: "観光庁の解説による。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「宝泉院 額縁庭園」",
      url: "https://www.mlit.go.jp/tagengo-db/R1-01671.html",
    },
    {
      label: "京都観光Navi「秋の夜灯り 大原宝泉院」（2026年度）",
      url: "https://ja.kyoto.travel/event/single.php?event_id=5013",
    },
  ],
  checkedAt: "2026-12-05",
};
