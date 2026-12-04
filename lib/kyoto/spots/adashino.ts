import type { KyotoSpot } from "../types";

// 化野念仏寺（京都市右京区嵯峨）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は観光庁 多言語解説文「化野念仏寺の概要」（2020年）、ウォーカープラス（2026年3月時点）で確認（2026-12-03）。
// 空海・法然とのかかわりは「言われる」「寺伝」として書く。宗派は今回の資料に明記がないので書かない。

export const ADASHINO: KyotoSpot = {
  id: "adashino",
  kind: "tera",
  name: "化野念仏寺",
  reading: "あだしのねんぶつじ",
  hitokoto:
    "奥嵯峨の、古くから人をほうむり、とむらってきた土地の寺。約8000体の石仏・石塔が並ぶ。",
  data: [
    [
      "はじまり",
      "空海が、この地にほうむられた人々をまつるために開いたと言われる",
    ],
    ["念仏", "のちに法然が、念仏を修行する寺に改めた"],
    ["西院の河原", "約8000体の石仏・石塔を集めてまつる"],
    ["千灯供養", "8月下旬、石仏の間にろうそくをともす"],
    ["場所", "京都市右京区嵯峨鳥居本"],
  ],
  image: {
    src: "/media/kyoto/adashino.jpg",
    width: 1280,
    height: 959,
    alt: "化野念仏寺の西院の河原。たくさんの石仏・石塔が並ぶ",
    credit: {
      via: "Wikimedia Commons",
      author: "Zairon",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Kyoto_Adashino_Nenbutsu-ji_5.jpg",
    },
  },
  official: {
    label: "化野念仏寺 公式サイト（参拝の案内はこちら）",
    url: "https://nenbutsuji.jp/",
  },
  points: [
    {
      title: "とむらいの土地",
      body: "化野（あだしの）は、古くから人をほうむり、とむらってきた土地です。地名そのものに「はかなさ」の意味があると説明されています。寺は、この土地の歴史とともにあります。",
      kata: ["ricchi"],
    },
    {
      title: "西院の河原",
      body: "境内の「西院の河原」には、このあたりにほうむられた人々の石仏や石塔が約8000体並びます。明治時代の中ごろに、地元の人々がまわりの無縁仏の墓を集めてまつりました。中央に向かって並び、まん中には十三重の塔と阿弥陀如来坐像があります。",
      kata: ["butsuzo", "kurashi"],
      image: {
        src: "/media/kyoto/adashino-p1.jpg",
        width: 1280,
        height: 947,
        alt: "たくさんの石仏がならび、おくに十三重の石の塔が立つ",
        caption: "西院の河原。石仏と十三重の塔",
        credit: {
          via: "Wikimedia Commons",
          author: "Zairon",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Kyoto_Adashino_Nenbutsu-ji_3.jpg",
        },
      },
    },
    {
      title: "竹林の小径",
      body: "境内には竹林と、その中を抜ける小径があります。秋には楓が色づき、石仏の並ぶ景色が赤く染まります。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/adashino-p2.jpg",
        width: 1280,
        height: 960,
        alt: "竹林の中をのぼっていく、石段の小道",
        caption: "竹林の小径",
        credit: {
          via: "Wikimedia Commons",
          author: "Yanajin33",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Le_Temple_Adashino-Nenbutsu-ji_-_La_for%C3%AAt_de_bambous.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "千灯供養",
      body: "毎年8月の終わりの夕方、石仏・石塔の間に数千本のろうそくをともす「千灯供養」が行われます。",
    },
    {
      title: "空海と法然",
      body: "寺伝では、空海が「五智山如来寺」を開き、野ざらしになっていた人々をほうむったのが始まりとされます。のちに法然が、念仏を唱え続ける道場に改めたといわれます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "約1200年前に空海が開いたと言われる" },
    {
      key: "文化財",
      score: 2,
      why: "今回の出典では文化財の指定は確かめられなかった",
    },
    { key: "歴史の舞台", score: 4, why: "化野という土地の、とむらいの歴史" },
    { key: "技", score: 3, why: "8000体の石仏を中央に向けて並べた河原" },
    { key: "影響", score: 3, why: "千灯供養が地域の夏の行事として続く" },
  ],
  compare: [
    {
      id: "tenryuji",
      text: "天龍寺も同じ嵯峨の寺。天龍寺から化野までの道のりで、町なかから山あいへ景色が変わるのを確かめましょう。",
    },
    {
      id: "chionin",
      text: "化野念仏寺を念仏の寺に改めたとされる法然は浄土宗の開祖で、知恩院の御影堂にまつられています。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "西院の河原のまん中の石の塔を見よう。何重の塔？",
      choices: ["三重", "五重", "十三重", "十五重"],
      answer: 2,
      reveal: "十三重。石仏や石塔が、中央に向かってならんでいます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。ならんでいる石仏・石塔は、およそ何体？",
      choices: ["約800体", "約3000体", "約8000体", "約3万体"],
      answer: 2,
      reveal: "約8000体。明治時代の中ごろに、地元の人々が集めてまつりました。",
    },
    {
      id: "m3",
      kind: "read",
      task: "この寺を念仏の道場に改めたといわれる僧はだれ？",
      choices: ["空海", "法然", "親鸞", "一遍"],
      answer: 1,
      reveal: "法然。寺伝では、空海が開いたのが始まりとされます。",
    },
  ],
  quiz: [
    {
      q: "西院の河原には、石仏・石塔がおよそ何体並んでいますか。",
      a: "約8000体",
      why: "明治時代の中ごろに、地元の人々が無縁仏の墓を集めた。",
    },
    {
      q: "8月の終わりに、石仏の間にろうそくをともす行事を何といいますか。",
      a: "千灯供養",
      why: "数千本のろうそくがともされる。",
    },
    {
      q: "化野念仏寺を、念仏の寺に改めたといわれる僧はだれですか。",
      a: "法然",
      why: "寺のはじまりは空海と言われる。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「化野念仏寺の概要」",
      url: "https://www.mlit.go.jp/tagengo-db/R2-01519.html",
    },
    {
      label: "ウォーカープラス「化野念仏寺」",
      url: "https://www.walkerplus.com/spot/ar0726s572729/",
    },
  ],
  checkedAt: "2026-12-03",
};
