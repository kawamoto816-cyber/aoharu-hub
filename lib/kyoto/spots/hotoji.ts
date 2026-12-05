import type { KyotoSpot } from "../types";

// 宝塔寺（寳塔寺。京都市伏見区深草宝塔寺山町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、まっぷる「宝塔寺」、京都市伏見区深草支所「ええとこマップ」（2018年）、奈良文化財研究所の全国遺跡報告総覧
// 「重要文化財寳塔寺本堂・多宝塔修理工事報告書」（2003年、京都府教育委員会）の書誌で確かめた（2026-12-05）。
// 宗派・山号・創建の年・ひらいた僧は、信頼できる資料で確かめられなかったので書かない（旅行者のクチコミだけのものは使わない）。
// 多宝塔の「京都でいちばん古い」もクチコミだけなので書かない。料金・時間は書かない。

export const HOTOJI: KyotoSpot = {
  id: "hotoji",
  kind: "tera",
  name: "宝塔寺",
  reading: "ほうとうじ",
  hitokoto:
    "伏見・深草にある寺。室町時代に建てられた多宝塔と、江戸時代の本堂が、国の重要文化財。むかしは「極楽寺」とよばれ、『源氏物語』にも出てくる。",
  data: [
    ["重要文化財", "多宝塔（室町時代）、本堂（江戸時代）"],
    ["むかしの名", "極楽寺（『源氏物語』に出てくる）"],
    ["場所", "京都市伏見区深草宝塔寺山町"],
  ],
  image: {
    src: "/media/kyoto/hotoji.jpg",
    width: 1280,
    height: 960,
    alt: "木々の間に建つ2つの屋根の塔",
    credit: {
      via: "Wikimedia Commons",
      author: "L26",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Kyoto_Hotoji_tahoto.jpg",
    },
  },
  official: {
    label: "まっぷる「宝塔寺」",
    url: "https://www.mapple.net/spot/26010818/",
  },
  tour: [
    {
      src: "/media/kyoto/hotoji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "瓦屋根の門",
      caption: "仁王門",
      credit: {
        via: "Wikimedia Commons",
        author: "L26",
        license: "CC BY 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kyoto_Hotoji_nioumon.jpg",
      },
    },
  ],
  points: [
    {
      title: "室町時代の多宝塔",
      body: "まっぷるによると、境内の多宝塔は室町時代に建てられ、「行基葺き」という古いやり方で瓦がふかれています。国の重要文化財です。屋根の重なり方を見てみましょう。",
      kata: ["tatemono"],
    },
    {
      title: "江戸時代の本堂",
      body: "本堂は江戸時代に建てられたもので、多宝塔とともに国の重要文化財です。2003年には、京都府教育委員会が本堂と多宝塔を修理した記録（報告書）を出しています。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/hotoji-p1.jpg",
        width: 1280,
        height: 960,
        alt: "瓦屋根の本堂",
        caption: "本堂",
        credit: {
          via: "Wikimedia Commons",
          author: "L26",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Kyoto_Hotoji_hondo.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "『源氏物語』の極楽寺",
      body: "まっぷるによると、この寺はむかし「極楽寺」とよばれ、『源氏物語』にも登場する古い寺です。伏見区の「ええとこマップ」は、第33帖「藤裏葉」の舞台となった極楽寺の跡として紹介しています。",
    },
    {
      title: "外科のお医者さんの墓",
      body: "伏見区の「ええとこマップ」によると、境内には、「伊良子派外科」という外科の一派をはじめた伊良子道牛の墓があります。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "多宝塔は室町時代" },
    { key: "文化財", score: 4, why: "多宝塔と本堂が重要文化財" },
    { key: "歴史の舞台", score: 4, why: "『源氏物語』の極楽寺" },
    { key: "技", score: 4, why: "行基葺きの瓦屋根" },
    { key: "影響", score: 2, why: "伊良子道牛の墓所" },
  ],
  compare: [
    {
      id: "fushimiinari",
      text: "伏見稲荷大社も、深草の近くにあります。神社と寺の建物のちがいを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "多宝塔の屋根は、いくつ重なっている？",
      choices: ["2つ", "3つ", "5つ", "1つ"],
      answer: 0,
      reveal: "2つ。多宝塔は2階建てに見える塔です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "宝塔寺は、むかし何という名の寺だった？",
      choices: ["極楽寺", "清水寺", "金閣寺", "東寺"],
      answer: 0,
      reveal: "極楽寺。『源氏物語』にも出てきます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "宝塔寺で、国の重要文化財になっている建物は？",
      choices: ["多宝塔と本堂", "五重塔", "鐘楼だけ", "茶室"],
      answer: 0,
      reveal: "多宝塔と本堂です。",
    },
  ],
  quiz: [
    {
      q: "宝塔寺の多宝塔は、いつの時代に建てられましたか。",
      a: "室町時代",
      why: "まっぷるによる。国の重要文化財。",
    },
    {
      q: "宝塔寺のむかしの名「極楽寺」が出てくる物語は何ですか。",
      a: "『源氏物語』",
      why: "第33帖「藤裏葉」の舞台とされる。",
    },
    {
      q: "宝塔寺に墓がある、「伊良子派外科」をはじめた人はだれですか。",
      a: "伊良子道牛",
      why: "伏見区「ええとこマップ」による。",
    },
  ],
  sources: [
    {
      label: "まっぷる「宝塔寺」",
      url: "https://www.mapple.net/spot/26010818/",
    },
    {
      label: "京都市伏見区深草支所「ええとこマップ」（2018年）",
      url: "https://www.city.kyoto.lg.jp/fushimi/cmsfiles/contents/0000243/243035/eetokomap.pdf",
    },
    {
      label:
        "全国遺跡報告総覧「重要文化財寳塔寺本堂・多宝塔修理工事報告書」（2003年）",
      url: "https://sitereports.nabunken.go.jp/136082",
    },
  ],
  checkedAt: "2026-12-05",
};
