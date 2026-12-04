import type { KyotoSpot } from "../types";

// 平安神宮。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は観光庁 多言語解説文「平安神宮」（2019年）、nippon.com の京都の桜の記事、平安神宮 公式サイトで確認（2026-12-03）。
// 大鳥居の高さ・重要文化財の指定年は確かめられなかったので書かない。神苑の広さは観光庁の「約3万平方メートル」を使う。

export const HEIANJINGU: KyotoSpot = {
  id: "heianjingu",
  kind: "jinja",
  name: "平安神宮",
  reading: "へいあんじんぐう",
  hitokoto:
    "平安遷都1100年を記念して、明治に建てられた神社。平安京の朝堂院を8分の5の大きさで再現した。",
  data: [
    ["まつる神", "桓武天皇・孝明天皇"],
    ["はじまり", "1895年（明治28年）、平安遷都1100年を記念して創建"],
    [
      "社殿",
      "平安京の朝堂院を8分の5の大きさで再現。大極殿・応天門などが重要文化財",
    ],
    ["神苑", "約3万平方メートルの回遊式の庭。国の名勝"],
    ["時代祭", "毎年10月22日"],
    ["場所", "京都市左京区"],
  ],
  image: {
    src: "/media/kyoto/heianjingu.jpg",
    width: 1280,
    height: 855,
    alt: "平安神宮の神苑。池の中に、丸い飛び石がならぶ",
    credit: {
      via: "Wikimedia Commons",
      author: "Jakub Hałun",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Heian_Shrine_Garden,_Kyoto,_Japan,_20240820_0954_4946.jpg",
    },
  },
  official: {
    label: "平安神宮 公式サイト（参拝の案内はこちら）",
    url: "https://www.heianjingu.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/heianjingu-t1.jpg",
      width: 1280,
      height: 960,
      alt: "緑の屋根と朱色の柱の、2階建ての大きな門",
      caption: "応天門",
      credit: {
        via: "Wikimedia Commons",
        author: "そらみみ",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Otemmon_of_Heian_Shrine.JPG",
      },
    },
    {
      src: "/media/kyoto/heianjingu-t2.jpg",
      width: 1280,
      height: 855,
      alt: "睡蓮の葉がうかぶ池に、丸い飛び石がならぶ",
      caption: "神苑の池と飛び石",
      credit: {
        via: "Wikimedia Commons",
        author: "Jakub Hałun",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Heian_Shrine_Garden,_Kyoto,_Japan,_20240820_0954_4946.jpg",
      },
    },
    {
      src: "/media/kyoto/heianjingu-t3.jpg",
      width: 1280,
      height: 854,
      alt: "木々にかこまれた、睡蓮の葉がうかぶ池",
      caption: "神苑の池",
      credit: {
        via: "Wikimedia Commons",
        author: "Jakub Hałun",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Heian_Shrine_Garden,_Kyoto,_Japan,_20240820_0951_4939.jpg",
      },
    },
  ],
  points: [
    {
      title: "平安京の役所を8分の5で",
      body: "社殿は、平安京で政治が行われた朝堂院を、8分の5の大きさで再現したものです。正面の応天門、奥の大極殿（外拝殿）など、創建のときの建物が国の重要文化財になっています。",
      kata: ["tatemono", "ricchi"],
      image: {
        src: "/media/kyoto/heianjingu-p0.jpg",
        width: 1280,
        height: 853,
        alt: "白い砂の広場のむこうに、緑の屋根と朱色の柱の横に長い建物",
        caption: "大極殿（外拝殿）",
        credit: {
          via: "Wikimedia Commons",
          author: "ttshr1970",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Heian_Shrine,_Daigokuden_(Worship_Hall)_-1_(November_2008)_-_panoramio.jpg",
        },
      },
    },
    {
      title: "4つの庭をめぐる神苑",
      body: "社殿のまわりの神苑は、西・中・東・南の4つの庭からなる回遊式の庭で、国の名勝です。作ったのは七代目小川治兵衛で、西と中は1895年、東は1916年に作られました。近くの疏水から水を引いた池があります。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/heianjingu-p1.jpg",
        width: 1280,
        height: 819,
        alt: "池の上にかかる屋根つきの橋。水面に建物がうつる",
        caption: "東神苑の泰平閣（橋殿）",
        credit: {
          via: "Wikimedia Commons",
          author: "Kakidai",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Taihei-kaku,_Heian-jing%C5%AB.jpg",
        },
      },
    },
    {
      title: "最初と最後の天皇",
      body: "まつられているのは、平安京をひらいた桓武天皇と、平安京の最後の天皇・孝明天皇です。都のはじまりと終わりの2人をいっしょにまつっています。",
      kata: ["butsuzo"],
    },
  ],
  stories: [
    {
      title: "元気をなくした京都のために",
      body: "京都の経済が落ちこみ、人口が減っていた時期に、平安神宮は建てられました。完成した1895年には、京都で大きな博覧会が開かれました。",
    },
    {
      title: "時代祭",
      body: "毎年10月22日の時代祭では、8世紀から19世紀までの衣装を着た人々が、京都御所から平安神宮まで行列します。京都三大祭の1つです。",
    },
    {
      title: "紅しだれの桜",
      body: "神苑には約20種・約300本の桜があり、そのうち約150本が八重紅枝垂桜です。",
    },
  ],
  values: [
    { key: "古さ", score: 2, why: "1895年創建の新しい神社" },
    { key: "文化財", score: 4, why: "社殿の一部が重要文化財。神苑が名勝" },
    { key: "歴史の舞台", score: 3, why: "平安遷都1100年の記念。時代祭" },
    { key: "技", score: 4, why: "朝堂院の再現と、小川治兵衛の庭" },
    { key: "影響", score: 3, why: "京都三大祭の1つ・時代祭の神社" },
  ],
  compare: [
    {
      id: "toji",
      text: "東寺は平安京とともに建てられ、いまも残るただ1つの寺。平安神宮は、1100年後に平安京の建物を再現した神社です。「本物の古さ」と「再現」を比べましょう。",
    },
    {
      id: "nanzenji",
      text: "南禅寺の水路閣も、平安神宮の神苑の池も、明治の琵琶湖疏水とつながっています。疏水が京都の町に何をもたらしたかを考えましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "正面の大きな門を見つけよう。この門の名前は？",
      choices: ["応天門", "朱雀門", "羅城門", "建礼門"],
      answer: 0,
      reveal: "応天門。創建のときの建物で、国の重要文化財です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "社殿は、平安京の朝堂院を何分の何の大きさで再現している？",
      choices: ["2分の1", "3分の2", "8分の5", "同じ大きさ"],
      answer: 2,
      reveal: "8分の5。奥の大極殿（外拝殿）も同じ考えで建てられました。",
    },
    {
      id: "m3",
      kind: "count",
      task: "神苑をめぐろう。庭はいくつに分かれている？",
      choices: ["2つ", "3つ", "4つ", "5つ"],
      answer: 2,
      reveal: "4つ。西・中・東・南の庭からなり、七代目小川治兵衛が作りました。",
    },
  ],
  quiz: [
    {
      q: "社殿は、平安京の朝堂院を何分の何の大きさで再現していますか。",
      a: "8分の5",
      why: "大極殿・応天門などが国の重要文化財。",
    },
    {
      q: "まつられている2人の天皇はだれですか。",
      a: "桓武天皇と孝明天皇",
      why: "平安京の最初の天皇と、最後の天皇。",
    },
    {
      q: "時代祭は毎年何月何日に行われますか。",
      a: "10月22日",
      why: "京都御所から平安神宮まで、時代ごとの衣装で行列する。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「平安神宮」",
      url: "https://www.mlit.go.jp/tagengo-db/en/R1-01617.html",
    },
    {
      label: "nippon.com「『平安神宮』の桜をめでて古き都をしのぶ」",
      url: "https://www.nippon.com/ja/guide-to-japan/gu003017/",
    },
    { label: "平安神宮 公式サイト", url: "https://www.heianjingu.or.jp/" },
  ],
  checkedAt: "2026-12-03",
};
