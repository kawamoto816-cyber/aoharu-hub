import type { KyotoSpot } from "../types";

// 京都御所（紫宸殿）。京都御苑の中にある、1869年まで天皇の住まいだった御所。
// 事実は、観光庁 多言語解説文 H30-00844 の日本語の文で確かめた（2026-12-08）。クチコミは使わない。
// 英語の文だけにある年（天皇の生まれ年など）は使わない。資料には「一般参観可」とあるが、時間・料金は書かない。
// 中で見られるものの説明は資料にないので、ミッションは「読む」だけにする。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない（あとで足す）。

export const KYOTOGOSHO: KyotoSpot = {
  id: "kyotogosho",
  kind: "rikyu",
  name: "京都御所",
  reading: "きょうとごしょ",
  formal: "京都御所（紫宸殿）",
  hitokoto:
    "京都御苑の中にある、1869年に都が東京にうつるまで天皇の住まいだった御所。いちばん格の高い建物・紫宸殿では、大切な儀式が行われる。",
  data: [
    ["始まり", "1331年、光厳天皇が位につくときに、この場所に最初の御所"],
    ["天皇の住まい", "1869年に都が東京にうつるまで"],
    ["紫宸殿", "今の建物は1855年。前の建物のつくりにならう"],
    ["見学", "一般参観ができる（観光庁の資料による）"],
    ["場所", "京都府京都市上京区（京都御苑）"],
  ],
  image: {
    src: "/media/kyoto/kyotogosho.jpg",
    width: 1280,
    height: 824,
    alt: "京都御所の紫宸殿。白い砂の庭のおくに大きな屋根の建物",
    credit: {
      via: "Wikimedia Commons",
      author: "Saigen Jiro",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:Kyoto-gosho_Shishinden_zenkei-5.jpg",
    },
  },
  official: {
    label: "観光庁 多言語解説文（京都御所・仙洞御所など）",
    url: "https://www.mlit.go.jp/tagengo-db/H30-00844.html",
  },
  points: [
    {
      title: "いちばん格の高い建物",
      body: "観光庁の解説によると、紫宸殿は御所の中でいちばん格の高い建物で、大切な儀式が行われます。",
      kata: ["tatemono"],
    },
    {
      title: "昔のつくりにならう",
      body: "観光庁の解説によると、今の紫宸殿は1855年に建てられたもので、そのつくりは前の建物にならっています。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "1331年の始まり",
      body: "観光庁の解説によると、1331年、光厳天皇が位につくときに、この場所に最初の御所が建てられました。",
    },
    {
      title: "東京へうつるまで",
      body: "観光庁の解説によると、京都御所は、1869年に都が東京にうつるまで、天皇の住まいとして使われました。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1331年からの御所の場所" },
    { key: "文化財", score: 2, why: "指定は資料にない" },
    { key: "歴史の舞台", score: 5, why: "1869年まで天皇の住まい" },
    { key: "技", score: 4, why: "前の建物のつくりにならう紫宸殿" },
    { key: "影響", score: 5, why: "大切な儀式の場" },
  ],
  compare: [
    {
      id: "sentogosho",
      text: "仙洞御所は、1630年に、位をゆずった天皇の住まいとして建てられた御所です。",
    },
    {
      id: "gakushuin",
      text: "学習院発祥の地は、江戸時代の終わりに御所の中に学校ができたことを伝える場所です。",
    },
    {
      id: "kaninnomiya",
      text: "閑院宮邸跡は、御所のまわりにあった宮家の屋敷のあとです。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "京都御所の中で、いちばん格の高い建物は？",
      choices: ["紫宸殿", "清涼殿", "大極殿", "金堂"],
      answer: 0,
      reveal: "紫宸殿です。大切な儀式が行われます（観光庁の解説）。",
    },
    {
      id: "m2",
      kind: "read",
      task: "今の紫宸殿が建てられたのは何年？",
      choices: ["1855年", "1331年", "1630年", "1869年"],
      answer: 0,
      reveal: "1855年です。つくりは前の建物にならっています（観光庁の解説）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "京都御所が天皇の住まいだったのは、何年まで？",
      choices: ["1869年", "1603年", "1912年", "794年"],
      answer: 0,
      reveal: "1869年に都が東京にうつるまでです（観光庁の解説）。",
    },
  ],
  quiz: [
    {
      q: "この場所に最初の御所が建てられたのは、どの天皇が位につくときですか。",
      a: "光厳天皇（1331年）",
      why: "観光庁の解説による。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文 H30-00844（京都御所・仙洞御所など）",
      url: "https://www.mlit.go.jp/tagengo-db/H30-00844.html",
    },
  ],
  checkedAt: "2026-12-08",
};
