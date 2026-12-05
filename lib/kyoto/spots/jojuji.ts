import type { KyotoSpot } from "../types";

// 浄住寺（京都市西京区山田開キ町9）。葉室山と号する黄檗宗の寺。
// 事実は、京都観光Navi 駒札「浄住寺」・京都観光Navi「浄住寺 2026秋の特別公開」、
// とっておきの京都プロジェクト（2本）、京都観光Naviぷらす（2022年の記事）で確かめた（2026-12-05）。クチコミは使わない。
// とっておきの京都によると、ふだんは非公開で、秋などに特別公開される。現地でさがすミッションは作らない。
// 開創の年は「弘仁元年（810）」（4つの資料）と「弘仁年間」（駒札）で書き方がちがうので、出典名をつけて書く。
// 戦乱で焼けたこと、葉室家の菩提寺であることなどは書かない。人が写る写真は使わない。料金・時間は書かない。

export const JOJUJI: KyotoSpot = {
  id: "jojuji",
  kind: "tera",
  name: "浄住寺",
  reading: "じょうじゅうじ",
  formal: "葉室山 浄住寺",
  hitokoto:
    "西京区の山田にある黄檗宗の寺。中国風のお堂が石段にそって一列にならび、秋は参道のもみじで知られる。とっておきの京都によると、ふだんは非公開で、秋などに特別公開される。",
  data: [
    [
      "始まり",
      "810年（弘仁元年）、嵯峨天皇の願いで円仁（慈覚大師）が開いた（とっておきの京都など）",
    ],
    ["宗派", "黄檗宗"],
    ["本尊", "釈迦牟尼仏坐像"],
    ["場所", "京都市西京区山田開キ町9"],
  ],
  image: {
    src: "/media/kyoto/jojuji.jpg",
    width: 1280,
    height: 857,
    alt: "赤や黄色にそまったもみじと、石段の上のお堂",
    credit: {
      via: "Wikimedia Commons",
      author: "ketou-daisuki",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E6%B5%84%E4%BD%8F%E5%AF%BA_(2073218421).jpg",
    },
  },
  official: {
    label: "京都観光Navi 駒札「浄住寺」",
    url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=389",
  },
  tour: [
    {
      src: "/media/kyoto/jojuji-t1.jpg",
      width: 1280,
      height: 857,
      alt: "空をおおうように色づいたもみじ",
      caption: "秋のもみじ",
      credit: {
        via: "Wikimedia Commons",
        author: "ketou-daisuki",
        license: "CC BY-SA 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E7%B4%85%E8%91%89%EF%BC%A0%E6%B5%84%E4%BD%8F%E5%AF%BA_(2074008278).jpg",
      },
    },
    {
      src: "/media/kyoto/jojuji-t2.jpg",
      width: 1280,
      height: 857,
      alt: "見上げた赤やだいだい色のもみじ",
      caption: "見上げたもみじ",
      credit: {
        via: "Wikimedia Commons",
        author: "ketou-daisuki",
        license: "CC BY-SA 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E7%B4%85%E8%91%89%EF%BC%A0%E6%B5%84%E4%BD%8F%E5%AF%BA_(2074015414).jpg",
      },
    },
  ],
  points: [
    {
      title: "一列にならぶ中国風のお堂",
      body: "京都観光Naviによると、黄檗宗の寺らしい中国風のお堂が、階段のように一列にならんでいます。とっておきの京都によると、本堂から寿塔までの4つのお堂は京都市の有形文化財です。",
      kata: ["tatemono"],
    },
    {
      title: "伊達綱村ゆかりの方丈",
      body: "京都観光Naviによると、方丈は、仙台藩の4代藩主・伊達綱村が子どものころにすごした屋敷を移したものです。",
      kata: ["tatemono"],
    },
    {
      title: "池の庭と変わった竹",
      body: "とっておきの京都によると、本堂のすぐ横に池泉式の庭があり、2018年に京都市の名勝になりました。参道のわきには、「亀甲竹」というめずらしい形の竹など、さまざまな竹や笹が植えられています。5〜6月ごろには睡蓮がさきます。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "3度の始まり",
      body: "とっておきの京都によると、はじめは天台宗の寺として開かれました。1261年、葉室定嗣が西大寺の叡尊をまねいて建てなおし、「浄住寺」と名前を改めました。さらに1689年（元禄2年）、鉄牛禅師によって黄檗宗の寺として再興されました（駒札）。",
    },
    {
      title: "810年か、弘仁年間か",
      body: "始まりは、とっておきの京都などでは810年（弘仁元年）、駒札では「弘仁年間（810〜824）」と書かれています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "平安時代のはじめに開かれた" },
    { key: "文化財", score: 4, why: "お堂が京都市の有形文化財、庭が名勝" },
    { key: "歴史の舞台", score: 3, why: "3度の始まりをもつ寺" },
    { key: "技", score: 4, why: "中国風の黄檗宗のお堂" },
    { key: "影響", score: 2, why: "紅葉のかくれた名所" },
  ],
  compare: [
    {
      id: "manpukuji",
      text: "宇治の萬福寺も黄檗宗の寺です。浄住寺は1689年に黄檗宗の寺として再興されました（駒札）。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "浄住寺の宗派は？",
      choices: ["黄檗宗", "臨済宗", "浄土宗", "日蓮宗"],
      answer: 0,
      reveal: "黄檗宗です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "方丈は、どの藩主が子どものころにすごした屋敷？",
      choices: ["伊達綱村", "前田綱紀", "徳川光圀", "上杉鷹山"],
      answer: 0,
      reveal: "仙台藩の伊達綱村です（京都観光Navi）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "参道のわきに植えられている、めずらしい形の竹の名前は？",
      choices: ["亀甲竹", "孟宗竹", "黒竹", "真竹"],
      answer: 0,
      reveal: "亀甲竹です（とっておきの京都）。",
    },
  ],
  quiz: [
    {
      q: "浄住寺の本尊は何ですか。",
      a: "釈迦牟尼仏坐像",
      why: "駒札、とっておきの京都による。",
    },
    {
      q: "1689年に浄住寺を黄檗宗の寺として再興した僧はだれですか。",
      a: "鉄牛禅師",
      why: "駒札、とっておきの京都、京都観光Naviぷらすによる。",
    },
    {
      q: "浄住寺の庭が京都市の名勝になったのは何年ですか。",
      a: "2018年",
      why: "とっておきの京都による。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi 駒札「浄住寺」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=389",
    },
    {
      label: "京都観光Navi「浄住寺 2026秋の特別公開」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=10473",
    },
    {
      label: "とっておきの京都プロジェクト「浄住寺の紅葉」",
      url: "https://totteoki.kyoto.travel/42781/",
    },
    {
      label:
        "とっておきの京都プロジェクト「もみじの名所 浄住寺で特別拝観と坐禅体験」",
      url: "https://totteoki.kyoto.travel/17016/",
    },
    {
      label:
        "京都観光Naviぷらす「浄住寺住職と心の対話坐禅体験と普茶料理を食す」",
      url: "https://plus.kyoto.travel/entry/joju-jizazen",
    },
  ],
  checkedAt: "2026-12-05",
};
