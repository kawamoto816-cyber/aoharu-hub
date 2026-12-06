import type { KyotoSpot } from "../types";

// 護浄院（清荒神。京都市上京区荒神口通寺町東入荒神町122）。荒神口の名前の始まりとなった寺。
// 事実は、京都観光Navi「護浄院」・京都観光Navi 駒札「護浄院」、ニッポン旅マガジン「護浄院（清荒神）」で確かめた（2026-12-06）。クチコミは使わない。
// 始まりの年は「772年」（京都観光Navi）と「771年」（旅マガジン）で書き方がちがうので、出典名をつけて書く。
// 「護浄院」の名をもらった年も「1694年」（旅マガジン）と「元禄10年」（駒札）でちがうので、年は書かない。
// 尊天堂の像は「福徳恵美須神」（駒札）と「福禄寿」（旅マガジン）でちがうので書かない。料金・時間は書かない。

export const GOJOIN: KyotoSpot = {
  id: "gojoin",
  kind: "tera",
  name: "護浄院（清荒神）",
  reading: "ごじょういん（きよしこうじん）",
  hitokoto:
    "寺町通の荒神口にある天台宗の寺。「清荒神」とよばれ、火とかまどの神さま・荒神をまつる。1600年に、御所を守るため今の場所に移された。",
  data: [
    [
      "始まり",
      "772年（宝亀2年）、光仁天皇の皇子・開成皇子が開いた（京都観光Navi）",
    ],
    ["宗派", "天台宗"],
    ["本尊", "清三宝大荒神（駒札）"],
    ["場所", "京都市上京区荒神口通寺町東入荒神町122"],
  ],
  image: {
    src: "/media/kyoto/gojoin.jpg",
    width: 1280,
    height: 960,
    alt: "「清荒神」と書かれた大きなちょうちんの下がる門",
    credit: {
      via: "Wikimedia Commons",
      author: "Brakeet",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Goj%C5%8D-in_(Kiyoshi-koujin)_Kyoto_001.jpg",
    },
  },
  official: {
    label: "京都観光Navi 駒札「護浄院」",
    url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=59",
  },
  tour: [
    {
      src: "/media/kyoto/gojoin-t1.jpg",
      width: 1280,
      height: 960,
      alt: "色とりどりの幕がかかった、横に長い瓦屋根のお堂",
      caption: "境内のお堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Brakeet",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Goj%C5%8D-in_(Kiyoshi-koujin)_Kyoto_003.jpg",
      },
    },
    {
      src: "/media/kyoto/gojoin-t2.jpg",
      width: 1280,
      height: 960,
      alt: "むらさきの幕と白いちょうちんのある、小さなお堂",
      caption: "小さなお堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Brakeet",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Goj%C5%8D-in_(Kiyoshi-koujin)_Kyoto_002.jpg",
      },
    },
  ],
  points: [
    {
      title: "火とかまどの神さま・荒神",
      body: "本尊は、火の神・かまどの神としてまつられる荒神です（京都観光Navi）。駒札によると、荒神はかまどの上にまつられ、火を守る神とされてきました。",
      kata: ["butsuzo"],
    },
    {
      title: "「荒神口」の名前の始まり",
      body: "京都の出入り口「京の七口」の一つ、荒神口の名前は、この清荒神から起こりました（旅マガジン）。荒神町という町の名前も、ここから起こったといわれます（駒札）。",
      kata: ["ricchi"],
    },
    {
      title: "本堂の前の鳥居",
      body: "旅マガジンによると、寺なのに本堂の前に鳥居があるのは、神と仏をいっしょにまつっていた時代のなごりです。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "勝尾山から醒ヶ井、そして荒神口へ",
      body: "始まりは、摂津国の勝尾山（今の大阪府箕面市）です（旅マガジン。年は京都観光Naviでは772年、旅マガジンでは771年）。のちに後小松天皇の命で、僧の乗厳が京都の醒ヶ井高辻にうつしてまつり、はじめて「清荒神」とよばれました（駒札）。",
    },
    {
      title: "御所を守るために",
      body: "1600年（慶長5年）、後陽成天皇によって、御所を守るために今の場所に移されました（京都観光Navi・駒札・旅マガジン）。のちに東山天皇が、御所の清らかな場所を護ることから「護浄院」と名づけました（京都観光Navi）。",
    },
    {
      title: "毎月28日の大護摩",
      body: "京都観光Naviによると、毎月28日には、本尊の荒神の前で大護摩がたかれます。今も皇室にお札をおさめています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "772年（771年）の始まり" },
    { key: "文化財", score: 1, why: "文化財の指定は資料に書かれていない" },
    { key: "歴史の舞台", score: 4, why: "御所を守るために移された寺" },
    { key: "技", score: 2, why: "本堂の前の鳥居" },
    { key: "影響", score: 4, why: "荒神口・荒神町の名前の始まり" },
  ],
  compare: [
    {
      id: "nashinoki",
      text: "梨木神社も御所の東にあります。旅マガジンによると、護浄院の手水の水は、梨木神社の「染井の水」と同じ水です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "門の大きなちょうちんに書かれている、この寺のよび名は？",
      choices: ["清荒神", "荒神口", "常施無畏", "護浄院"],
      answer: 0,
      reveal: "「清荒神」です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "寺なのに、本堂の前に立っているものは？",
      choices: ["鳥居", "狛犬", "五重塔", "鐘楼"],
      answer: 0,
      reveal:
        "鳥居です。神と仏をいっしょにまつっていた時代のなごりです（旅マガジン）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "荒神は、家のどこにまつられてきた神さま？",
      choices: ["かまどの上", "玄関", "井戸", "屋根の上"],
      answer: 0,
      reveal: "かまどの上です。火を守る神とされてきました（駒札）。",
    },
  ],
  quiz: [
    {
      q: "護浄院が今の場所に移されたのは何年ですか。",
      a: "1600年（慶長5年）",
      why: "京都観光Navi、駒札、旅マガジンによる。",
    },
    {
      q: "「護浄院」と名づけた天皇はだれですか。",
      a: "東山天皇",
      why: "京都観光Navi、旅マガジンによる。",
    },
    {
      q: "護浄院の宗派は何ですか。",
      a: "天台宗",
      why: "駒札、旅マガジンによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「護浄院」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=288",
    },
    {
      label: "京都観光Navi 駒札「護浄院」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=59",
    },
    {
      label: "ニッポン旅マガジン「護浄院（清荒神）」",
      url: "https://tabi-mag.jp/ky0480/",
    },
  ],
  checkedAt: "2026-12-06",
};
