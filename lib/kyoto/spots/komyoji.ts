import type { KyotoSpot } from "../types";

// 光明寺（京都府長岡京市粟生）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は観光庁 多言語解説文「光明寺」（2023年、京都西山・大原野保勝会）、ANA「Japan Travel Planner」で確認（2026-12-03）。
// 「法然が初めて念仏の教えを説いた地」は ANA だけなので「紹介されている」で書く。起源と石棺の話は寺伝として書く。

export const KOMYOJI: KyotoSpot = {
  id: "komyoji",
  kind: "tera",
  name: "光明寺",
  reading: "こうみょうじ",
  hitokoto:
    "法然ゆかりの西山浄土宗の総本山。約200mの「もみじ参道」に約250本のもみじが並ぶ。",
  data: [
    ["宗派", "西山浄土宗の総本山"],
    [
      "はじまり",
      "1198年、法然の弟子・熊谷直実（蓮生）が念仏三昧院を建てたと寺伝にある",
    ],
    ["御影堂", "1754年に建てられた本堂"],
    ["もみじ参道", "約200m、約250本のもみじ"],
    ["境内", "約2万坪"],
    ["場所", "京都府長岡京市"],
  ],
  image: {
    src: "/media/kyoto/komyoji.jpg",
    width: 1280,
    height: 960,
    alt: "光明寺の枯山水の庭と、まわりの建物",
    credit: {
      via: "Wikimedia Commons",
      author: "江戸村のとくぞう",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Komyo-ji-2.jpg",
    },
  },
  official: {
    label: "光明寺 公式サイト（拝観の案内はこちら）",
    url: "http://www.komyo-ji.or.jp/",
  },
  points: [
    {
      title: "もみじのトンネル",
      body: "山門から左に約200m続く「もみじ参道」には、約250本のもみじがトンネルのように並びます。春と夏は緑、秋は赤く色づきます。御影堂へ上る石段「女人坂」も見どころです。",
      kata: ["niwa", "ricchi"],
      image: {
        src: "/media/kyoto/komyoji-p0.jpg",
        width: 1280,
        height: 960,
        alt: "赤く色づいたもみじの下の石段を、人びとが歩いている。奥に門",
        caption: "紅葉の石段",
        credit: {
          via: "Wikimedia Commons",
          author: "江戸村のとくぞう",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source: "https://commons.wikimedia.org/wiki/File:Komyo-ji-1.jpg",
        },
      },
    },
    {
      title: "法然をまつる御影堂",
      body: "1754年に建てられた御影堂の本尊は、法然の張り子の像です。法然が母からの手紙の紙を使って自分で作ったとされます。御影堂の裏の急な階段の上には、法然の遺骨を納めた廟があります（非公開）。",
      kata: ["tatemono", "butsuzo"],
    },
    {
      title: "18の石の庭",
      body: "釈迦堂の前の枯山水の庭では、3つの大きな石が阿弥陀・勢至・観音を、ほかの18の石が阿弥陀仏の48の願いのうち第18の願いを表しています。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "光を放った石棺",
      body: "寺の言い伝えでは、1228年、法然の石棺が光を放ち、その光が念仏三昧院に届いたといいます。遺骸はここで火葬され、「光明」の字をとって寺の名を光明寺に改めました。",
    },
    {
      title: "念仏の聖地",
      body: "光明寺は、法然が日本で初めて念仏の教えを説いた聖地と紹介されています。",
      image: {
        src: "/media/kyoto/komyoji-s1.jpg",
        width: 1280,
        height: 851,
        alt: "青空の下、広い境内に立つ大きな瓦屋根のお堂",
        caption: "境内の大きなお堂",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source:
            "https://commons.wikimedia.org/wiki/File:131130_Komyoji_Nagaokakyo_Kyoto_pref_Japan06s3.jpg",
        },
      },
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1198年に始まったと寺伝にある" },
    {
      key: "文化財",
      score: 2,
      why: "今回の出典では文化財の指定は確かめられなかった",
    },
    { key: "歴史の舞台", score: 4, why: "法然と熊谷直実ゆかり" },
    { key: "技", score: 3, why: "18の石の枯山水と、もみじ参道" },
    { key: "影響", score: 4, why: "西山浄土宗の総本山" },
  ],
  compare: [
    {
      id: "chionin",
      text: "知恩院も光明寺も、法然をまつる御影堂がある寺。法然ゆかりの2つの寺を比べましょう。",
    },
    {
      id: "yoshiminedera",
      text: "善峯寺と光明寺は、どちらも京都の西山のふもと・中腹にある紅葉の寺。山の高さのちがいを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "釈迦堂の前の庭の石を数えよう。3つの大きな石のほかに、石はいくつ？",
      choices: ["8", "12", "18", "48"],
      answer: 2,
      reveal: "18。阿弥陀仏の48の願いのうち、第18の願いをあらわしています。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。もみじ参道のもみじは、およそ何本？",
      choices: ["約50本", "約250本", "約1000本", "約3000本"],
      answer: 1,
      reveal: "約250本。山門から左に約200m、トンネルのようにならびます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "御影堂の本尊の法然の像は、何でできている？",
      choices: ["木", "銅", "紙（張り子）", "石"],
      answer: 2,
      reveal:
        "紙（張り子）。法然が、母からの手紙の紙を使って自分で作ったとされます。",
    },
  ],
  quiz: [
    {
      q: "もみじ参道には、約何本のもみじが並んでいますか。",
      a: "約250本",
      why: "約200mの参道がもみじのトンネルになる。",
    },
    {
      q: "御影堂の本尊の法然像は、何でできていますか。",
      a: "紙（張り子）",
      why: "法然が母の手紙の紙で作ったとされる。",
    },
    {
      q: "光明寺のはじまりとなった念仏三昧院を建てた、法然の弟子はだれですか。",
      a: "熊谷直実（蓮生）",
      why: "寺伝では1198年。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「光明寺」",
      url: "https://www.mlit.go.jp/tagengo-db/R5-00175.html",
    },
    {
      label: "ANA Japan Travel Planner「光明寺」",
      url: "https://www.ana.co.jp/ja/jp/japan-travel-planner/kyoto/0000013.html",
    },
  ],
  checkedAt: "2026-12-03",
};
