import type { KyotoSpot } from "../types";

// 常寂光寺（京都市右京区嵯峨小倉山）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は常寂光寺公式サイト「常寂光寺について」、ニッポン旅マガジン、るるぶ&more.（2022年の記事）で確認（2026-12-03）。
// 開創の年は資料で分かれる（1595／1596年、1604年に寺に改めた）ので「慶長年間」（公式）で書く。敷地の寄進者も分かれるので書かない。
// 多宝塔の1620年・重要文化財は旅マガジンだけなので「とされる」。本堂の屋根の改修は資料で食いちがうので書かない。時雨亭跡は「伝わる」。

export const JOJAKKOJI: KyotoSpot = {
  id: "jojakkoji",
  kind: "tera",
  name: "常寂光寺",
  reading: "じょうじゃっこうじ",
  hitokoto:
    "小倉山の中腹から嵯峨野を見わたす日蓮宗の寺。石段の上の多宝塔と、200本あまりのカエデの紅葉で知られる。",
  data: [
    ["宗派", "日蓮宗"],
    ["はじまり", "慶長年間（1596〜1614年）、本圀寺の日禛が開いた"],
    ["本堂", "伏見桃山城の客殿を移したもの"],
    ["仁王門", "もと本圀寺の南門。境内でいちばん古い建物。茅葺き"],
    ["多宝塔", "高さ約12m。1620年の建立で、重要文化財とされる"],
    ["場所", "京都市右京区嵯峨小倉山"],
  ],
  image: {
    src: "/media/kyoto/jojakkoji.jpg",
    width: 1280,
    height: 960,
    alt: "常寂光寺の多宝塔と、松の木ごしに見える嵯峨野",
    credit: {
      via: "Wikimedia Commons",
      author: "Daderot",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Jojakkoji_-_Kyoto_-_DSC06175.JPG",
    },
  },
  official: {
    label: "常寂光寺 公式サイト（拝観の案内はこちら）",
    url: "https://jojakko-ji.or.jp/about/",
  },
  points: [
    {
      title: "名前は「常寂光土」から",
      body: "寺の名は、法華経に説かれる、仏が永遠に住む安らかな国土「常寂光土」から名づけられたといわれます。小倉山の中腹にあり、嵯峨野の景色を見下ろします。",
      kata: ["ricchi"],
    },
    {
      title: "茅葺きの仁王門",
      body: "仁王門は、もとは本圀寺の客殿の南門で、1616年にここへ移されました。境内でいちばん古い建物で、茅葺きの屋根がめずらしい門です。仁王像は運慶の作と伝わり、わらじを奉納する習わしがあります。",
      kata: ["tatemono", "butsuzo"],
    },
    {
      title: "石段の上の多宝塔",
      body: "多宝塔は高さ約12mで、和様と唐様をあわせた形です。中には釈迦如来と多宝仏がまつられています（非公開）。塔のあたりからは嵯峨と京都の町が見わたせます。",
      kata: ["tatemono", "ricchi"],
      image: {
        src: "/media/kyoto/jojakkoji-p2.jpg",
        width: 1280,
        height: 853,
        alt: "松の木と青もみじのあいだに立つ多宝塔。遠くに町が見える",
        caption: "多宝塔",
        credit: {
          via: "Wikimedia Commons",
          author: "Casey Yee",
          license: "CC BY-SA 2.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:J%C5%8Djakkoji_Tah%C5%8Dt%C5%8D_May_17,_2009.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "城の客殿が本堂に",
      body: "本堂は、2代目の住職のころ、小早川秀秋の助けで伏見桃山城の客殿を移して建てたものです。",
    },
    {
      title: "藤原定家の山荘",
      body: "仁王門の北側は、藤原定家の小倉山荘の跡と伝えられます。定家が小倉百人一首を選んだとされる「時雨亭」の跡の場所には、いくつかの説があります。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "慶長年間に開かれた。仁王門は14世紀の建物" },
    {
      key: "文化財",
      score: 3,
      why: "多宝塔が重要文化財とされる",
    },
    { key: "歴史の舞台", score: 4, why: "藤原定家の小倉山荘の跡と伝わる" },
    { key: "技", score: 4, why: "和様と唐様をあわせた多宝塔" },
    { key: "影響", score: 3, why: "小倉百人一首ゆかりの地" },
  ],
  compare: [
    {
      id: "gioji",
      text: "祇王寺と常寂光寺は、どちらも嵯峨野の寺。苔と紅葉の景色を比べましょう。",
    },
    {
      id: "shisendo",
      text: "詩仙堂は武士をやめた石川丈山の山荘、常寂光寺は藤原定家の山荘の跡と伝わる地。都の外れの山荘を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "仁王門の屋根を見上げよう。何でふかれている？",
      choices: ["瓦", "茅（かや）", "銅の板", "石"],
      answer: 1,
      reveal: "茅（かや）。境内でいちばん古い建物です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。仁王門がここへ移されたのは何年？",
      choices: ["1392年", "1616年", "1788年", "1868年"],
      answer: 1,
      reveal: "1616年。もとは本圀寺の客殿の南門でした。",
    },
    {
      id: "m3",
      kind: "read",
      task: "石段の上の多宝塔の高さは、およそ何m？",
      choices: ["約6m", "約12m", "約24m", "約55m"],
      answer: 1,
      reveal: "約12m。和様と唐様をあわせた形です。",
    },
  ],
  quiz: [
    {
      q: "常寂光寺の本堂は、どこの建物を移したものですか。",
      a: "伏見桃山城の客殿",
      why: "小早川秀秋の助けで移した。",
    },
    {
      q: "常寂光寺の境内でいちばん古い、茅葺き屋根の門を何といいますか。",
      a: "仁王門",
      why: "もとは本圀寺の南門だった。",
    },
    {
      q: "常寂光寺のある山の名前で、百人一首の名前にもなっている山は何ですか。",
      a: "小倉山",
      why: "藤原定家の小倉山荘の跡と伝えられる。",
    },
  ],
  sources: [
    {
      label: "常寂光寺 公式サイト「常寂光寺について」",
      url: "https://jojakko-ji.or.jp/about/",
    },
    {
      label: "ニッポン旅マガジン「常寂光寺」",
      url: "https://tabi-mag.jp/ky0017/",
    },
    {
      label: "るるぶ&more.「常寂光寺」の記事（2022年）",
      url: "https://rurubu.jp/andmore/article/17964",
    },
  ],
  checkedAt: "2026-12-03",
};
