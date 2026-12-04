import type { KyotoSpot } from "../types";

// 大原野神社（京都市西京区大原野）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は観光庁 多言語解説文「大原野神社」（2023年）、ニッポン旅マガジン、るるぶ&more.（2018年の記事）、ことりっぷで確認（2026-12-03）。
// 公式サイトの URL は確かめられなかったので、official は観光庁の解説。本殿の年は観光庁・るるぶの1822年で書く（旅マガジンの850年の造営はいまの本殿か分からないので書かない）。
// 文化財の指定は資料にないので書かない。池の名前は表記がゆれるので「鯉沢の池」（旅マガジン・るるぶ）。

export const OHARANO: KyotoSpot = {
  id: "oharano",
  kind: "jinja",
  name: "大原野神社",
  reading: "おおはらのじんじゃ",
  hitokoto:
    "長岡京に都が移った784年、奈良の春日大社から神を迎えた神社。狛犬のかわりに鹿が本殿を守る。",
  data: [
    [
      "はじまり",
      "784年（延暦3年）、長岡京遷都にともない春日大社から神を迎えた",
    ],
    ["まつる神", "春日大明神（4柱）。藤原氏の守り神"],
    ["神の使い", "鹿。狛犬のかわりに雄と雌の鹿の像"],
    ["本殿", "春日造の4つの社殿。1822年の建物とされる"],
    ["千眼桜", "満開は3日ほどの「幻の桜」"],
    ["場所", "京都市西京区大原野"],
  ],
  image: {
    src: "/media/kyoto/oharano.jpg",
    width: 1280,
    height: 853,
    alt: "大原野神社の境内。柵に囲まれて白い花を咲かせた枝垂れ桜",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source:
        "https://commons.wikimedia.org/wiki/File:Oharano-jinja_Kyoto03bs3s4200.jpg",
    },
  },
  official: {
    label: "大原野神社の紹介（観光庁 多言語解説文）",
    url: "https://www.mlit.go.jp/tagengo-db/R5-00167.html",
  },
  points: [
    {
      title: "狛犬ではなく狛鹿",
      body: "春日大明神が、白い鹿に乗って藤原家の祖先の前に現れたという伝説から、鹿が神の使いとされます。狛犬のかわりに雄と雌の鹿の石像が置かれ、手水舎でも銅の鹿の口から水が出ます。",
      kata: ["butsuzo", "kurashi"],
      image: {
        src: "/media/kyoto/oharano-p0.jpg",
        width: 1280,
        height: 960,
        alt: "石の台の上にすわる、角のある鹿の像。うしろに朱色の社殿",
        caption: "狛犬のかわりの鹿の像",
        credit: {
          via: "Wikimedia Commons",
          author: "Yanajin33",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Ooharano-jinja_Shika_no_zo.jpg",
        },
      },
    },
    {
      title: "4つ並んだ春日造",
      body: "本殿は春日造で、4つの社殿にそれぞれ春日大明神をまつります。いまの本殿は1822年の建物とされます。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/oharano-p1.jpg",
        width: 1280,
        height: 853,
        alt: "朱色の柱とかやぶき屋根の小さな社殿が、横にならんでいる",
        caption: "ならんだ春日造の本殿",
        credit: {
          via: "Wikimedia Commons",
          author: "ChiefHira",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Oharano_jinja_Honden.JPG",
        },
      },
    },
    {
      title: "参道の池と幻の桜",
      body: "参道ぞいの「鯉沢の池」には朱色の橋がかかり、睡蓮やカキツバタが咲きます。奈良の猿沢池をまねてつくられたともいわれます。柵に囲まれた枝垂れ桜「千眼桜」は、満開が3日ほどしかないため「幻の桜」とよばれます。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "最初の春日の分社",
      body: "長岡京に都が移った784年、藤原氏が新しい都の近くに守り神をまつるため、奈良の春日大社から神を迎えました。全国の春日神社の中で最初の分社とされ、「京春日」ともよばれます。",
    },
    {
      title: "紫式部と大原野",
      body: "1005年（寛弘2年）、一条天皇の中宮・藤原彰子が大原野神社をおとずれたとき、父の藤原道長と、女房の紫式部がいっしょだったとされます。『源氏物語』にも、大原野への行列がえがかれています。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "784年に神を迎えた" },
    {
      key: "文化財",
      score: 2,
      why: "今回の出典では文化財の指定は確かめられなかった",
    },
    { key: "歴史の舞台", score: 4, why: "長岡京遷都と藤原氏、紫式部ゆかり" },
    { key: "技", score: 3, why: "4つ並んだ春日造の本殿" },
    { key: "影響", score: 4, why: "全国の春日神社で最初の分社とされる" },
  ],
  compare: [
    {
      id: "hirano",
      text: "平野神社は平安遷都のとき、大原野神社は長岡京遷都のときに、奈良から神を迎えたと伝わります。都が移るとき神さまも移った例を比べましょう。",
    },
    {
      id: "yoshiminedera",
      text: "善峯寺と大原野神社は、どちらも西京区大原野にあります。山の寺と、ふもとの神社を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "本殿の前を見よう。狛犬のかわりに置かれている動物は？",
      choices: ["鹿", "きつね", "牛", "猿"],
      answer: 0,
      reveal:
        "鹿。春日大明神が白い鹿に乗って現れたという伝説から、神の使いとされます。",
    },
    {
      id: "m2",
      kind: "count",
      task: "本殿の社殿を数えよう。いくつならんでいる？",
      choices: ["2つ", "3つ", "4つ", "5つ"],
      answer: 2,
      reveal: "4つ。春日造の社殿に、それぞれ春日大明神をまつります。",
    },
    {
      id: "m3",
      kind: "read",
      task: "案内を読もう。満開が3日ほどしかない「幻の桜」の名前は？",
      choices: ["千眼桜", "魁桜", "渓仙桜", "御室桜"],
      answer: 0,
      reveal: "千眼桜。柵に囲まれた枝垂れ桜です。",
    },
  ],
  quiz: [
    {
      q: "大原野神社で、狛犬のかわりに置かれている動物の像は何ですか。",
      a: "鹿",
      why: "春日大明神が白い鹿に乗って現れたという伝説から。",
    },
    {
      q: "大原野神社は、奈良のどの神社から神を迎えましたか。",
      a: "春日大社",
      why: "784年、長岡京遷都のとき。",
    },
    {
      q: "満開が3日ほどしかないため「幻の桜」とよばれる桜を何といいますか。",
      a: "千眼桜",
      why: "大きな花が房のように咲く枝垂れ桜。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「大原野神社」",
      url: "https://www.mlit.go.jp/tagengo-db/R5-00167.html",
    },
    {
      label: "ニッポン旅マガジン「大原野神社」",
      url: "https://tabi-mag.jp/ky0069/",
    },
    {
      label: "るるぶ&more.「大原野神社」の記事（2018年）",
      url: "https://rurubu.jp/andmore/article/3532",
    },
    {
      label: "ことりっぷ「大原野神社」",
      url: "https://co-trip.jp/post/649617",
    },
  ],
  checkedAt: "2026-12-03",
};
