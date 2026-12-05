import type { KyotoSpot } from "../types";

// 革堂（行願寺。京都市中京区寺町通竹屋町上ル行願寺門前町17）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「行願寺（革堂）」と駒札「革堂（行願寺）」、きょうと修学旅行ナビ「行願寺（革堂）」、
// まっぷる「行願寺(革堂)」、ニッポン旅マガジン「革堂（行願寺）」・「革堂（行願寺）・寿老人神堂」で確かめた（2026-12-05）。
// 宝物館の幽霊絵馬のことは書かない。秀吉による1590年の移転は旅マガジンだけなので出典名をつけて書く。
// 人が写っている山門の写真は使わない。料金・時間は書かない。

export const KODO: KyotoSpot = {
  id: "kodo",
  kind: "tera",
  name: "革堂（行願寺）",
  reading: "こうどう（ぎょうがんじ）",
  hitokoto:
    "鹿の皮を衣にしていた行円上人が開いた天台宗の寺。「皮聖」とよばれた上人にちなんで「革堂」とよばれる。西国三十三所の第19番札所で、都七福神の寿老人もまつる。",
  data: [
    ["始まり", "1004年（寛弘元）、行円上人が一条小川に創建"],
    ["宗派・本尊", "天台宗・千手観音"],
    ["札所", "西国三十三所 第19番、都七福神（寿老人）"],
    ["場所", "京都市中京区寺町通竹屋町上ル行願寺門前町17"],
  ],
  image: {
    src: "/media/kyoto/kodo.jpg",
    width: 1280,
    height: 960,
    alt: "反った屋根の本堂と、正面の石段",
    credit: {
      via: "Wikimedia Commons",
      author: "Daderot",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Kodo_(Gyogan-ji)_-_Kyoto_-_DSC05852.JPG",
    },
  },
  official: {
    label: "京都観光Navi「行願寺（革堂）」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=263",
  },
  tour: [
    {
      src: "/media/kyoto/kodo-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石だたみの道と、植えこみのある境内",
      caption: "境内",
      credit: {
        via: "Wikimedia Commons",
        author: "Daderot",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kodo_(Gyogan-ji)_-_Kyoto_-_DSC05854.JPG",
      },
    },
    {
      src: "/media/kyoto/kodo-t2.jpg",
      width: 1280,
      height: 960,
      alt: "石垣の上の鐘楼と、小さなお堂",
      caption: "鐘楼",
      credit: {
        via: "Wikimedia Commons",
        author: "Daderot",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kodo_(Gyogan-ji)_-_Kyoto_-_DSC05858.JPG",
      },
    },
  ],
  points: [
    {
      title: "本堂",
      body: "京都観光Naviの駒札によると、本堂は文化12年（1815）に建てられました。本尊は千手観音で、行円上人の作と伝わります。",
      kata: ["tatemono"],
    },
    {
      title: "「革堂観音」",
      body: "京都観光Naviやきょうと修学旅行ナビによると、行円上人が鹿の皮を衣にしていたことから「皮聖」とよばれ、寺も「革堂」とよばれるようになりました。本堂の前には「革堂観音」と書かれたちょうちんが下がっています。",
      kata: ["butsuzo"],
      image: {
        src: "/media/kyoto/kodo-p1.jpg",
        width: 1280,
        height: 960,
        alt: "「革堂観音」と書かれた赤いちょうちんが下がる本堂の正面",
        caption: "本堂の正面",
        credit: {
          via: "Wikimedia Commons",
          author: "Brakeet",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source: "https://commons.wikimedia.org/wiki/File:Gyogan-ji_019.jpg",
        },
      },
    },
    {
      title: "寿老人神堂",
      body: "京都観光Naviの駒札とニッポン旅マガジンによると、境内の寿老人神堂には、都七福神のひとつ寿老人がまつられています。ほかに愛染堂、鎮宅霊符神堂、加茂明神塔もあります。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "猟師から僧へ",
      body: "京都観光Naviの駒札によると、行円上人はもとは猟師でした。母鹿を射止めたことを悔いて仏門に入り、その鹿の皮を衣にしてまとったと伝わります。",
    },
    {
      title: "場所をうつした寺",
      body: "京都観光Naviの駒札によると、はじめは一条小川（いまの上京区）にありました。ニッポン旅マガジンによると、1590年（天正18）に豊臣秀吉の都の改造で寺町荒神口へうつり、宝永5年（1708）の大火のあと、いまの場所にうつりました。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "1004年に始まる" },
    { key: "文化財", score: 2, why: "1815年の本堂" },
    { key: "歴史の舞台", score: 4, why: "秀吉の都の改造でうつる" },
    { key: "技", score: 3, why: "江戸時代の本堂" },
    { key: "影響", score: 4, why: "西国三十三所の第19番札所" },
  ],
  compare: [
    {
      id: "rokkakudo",
      text: "六角堂も、西国三十三所の札所になっている町なかの寺です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "本堂の前のちょうちんに書かれている文字は？",
      choices: ["革堂観音", "清水観音", "六角堂", "千本釈迦"],
      answer: 0,
      reveal: "革堂観音。本尊は千手観音です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "行円上人が衣にしていたのは、何の皮？",
      choices: ["鹿", "熊", "牛", "うさぎ"],
      answer: 0,
      reveal: "鹿。だから「皮聖」とよばれました。",
    },
    {
      id: "m3",
      kind: "read",
      task: "革堂は、西国三十三所の何番の札所？",
      choices: ["第19番", "第1番", "第10番", "第33番"],
      answer: 0,
      reveal: "第19番です。",
    },
  ],
  quiz: [
    {
      q: "行円上人は、なぜ「皮聖」とよばれましたか。",
      a: "鹿の皮を衣にしていたから",
      why: "京都観光Navi・きょうと修学旅行ナビによる。",
    },
    {
      q: "革堂の宗派は何ですか。",
      a: "天台宗",
      why: "京都観光Naviによる。",
    },
    {
      q: "都七福神めぐりで、革堂にまつられているのはだれですか。",
      a: "寿老人",
      why: "境内の寿老人神堂（京都観光Naviの駒札）。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「行願寺（革堂）」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=263",
    },
    {
      label: "京都観光Navi「革堂（行願寺）」（駒札）",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=167",
    },
    {
      label: "きょうと修学旅行ナビ「行願寺（革堂）」",
      url: "https://shugakuryoko.kyoto.travel/spot/360/",
    },
    {
      label: "まっぷる「行願寺(革堂)」",
      url: "https://www.mapple.net/spot/26010127/",
    },
    {
      label: "ニッポン旅マガジン「革堂（行願寺）」",
      url: "https://tabi-mag.jp/ky0477/",
    },
    {
      label: "ニッポン旅マガジン「革堂（行願寺）・寿老人神堂」",
      url: "https://tabi-mag.jp/ky0563/",
    },
  ],
  checkedAt: "2026-12-05",
};
