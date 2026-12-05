import type { KyotoSpot } from "../types";

// 戒光寺（泉涌寺の塔頭。京都市東山区泉涌寺山内町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、文化遺産オンライン（文化庁）「木造浄業坐像」の解説と、るるぶ&more.「戒光寺」で確かめた（2026-12-05）。
// 本尊の大きさは、文化庁が「5メートルをこえる」、るるぶが「全長10m」とちがうので、文化庁の言い方で書く。
// 「運慶・湛慶の合作」と「身代わり」の言い伝えは、るるぶだけなので出典名をつけ、言い伝えの場面はくわしく書かない。
// 宗派は資料にないので書かない。料金・時間は書かない。

export const KAIKOJI: KyotoSpot = {
  id: "kaikoji",
  kind: "tera",
  name: "戒光寺",
  reading: "かいこうじ",
  hitokoto:
    "泉涌寺の塔頭（境内の小さな寺）。5メートルをこえる本尊の釈迦如来立像（重要文化財）で名高い。このお釈迦さまには、天皇の身代わりになったという言い伝えがある。",
  data: [
    ["本尊", "釈迦如来立像（重要文化財。5メートルをこえる）"],
    ["始まり", "1223年ごろ、曇照（浄業）が建てたとされる"],
    ["重要文化財", "本尊のほか、木造浄業坐像"],
    ["場所", "京都市東山区泉涌寺山内町"],
  ],
  image: {
    src: "/media/kyoto/kaikoji.jpg",
    width: 1280,
    height: 960,
    alt: "瓦屋根の本堂",
    credit: {
      via: "Wikimedia Commons",
      author: "KENPEI",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Kaikoji_hondo.jpg",
    },
  },
  official: {
    label: "文化遺産オンライン「木造浄業坐像」",
    url: "https://online.bunka.go.jp/db/heritages/detail/130487",
  },
  tour: [
    {
      src: "/media/kyoto/kaikoji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石段の上の山門",
      caption: "山門",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
        source: "https://commons.wikimedia.org/wiki/File:Kaikoji1.jpg",
      },
    },
  ],
  points: [
    {
      title: "見上げるほど大きな釈迦如来",
      body: "本尊の釈迦如来立像は、5メートルをこえる大きな像で、国の重要文化財です。るるぶ&more.によると、運慶と湛慶の親子がいっしょにつくったと伝わります。",
      kata: ["butsuzo"],
    },
    {
      title: "身代わりのお釈迦さま",
      body: "るるぶ&more.によると、江戸時代、後水尾天皇があぶない目にあったとき、このお釈迦さまが身代わりになったと伝わります。それがきっかけで、泉涌寺の塔頭になりました。",
      kata: ["butsuzo"],
    },
    {
      title: "開いた僧の像",
      body: "寺をひらいた曇照（浄業）の坐像も、国の重要文化財です。文化庁の解説によると、鎌倉時代の、戒律を重んじる僧の姿をあらわした彫刻です。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "中国で学んだ僧がひらく",
      body: "文化庁の解説によると、曇照（浄業）は1215年に中国（宋）にわたって戒律を学び、日本にもどってから、1223年ごろに戒光寺を建てて、戒律を学ぶ道場にしました。",
    },
    {
      title: "何度も引っこした寺",
      body: "はじめは八条猪熊にありましたが、何度も場所をうつし、江戸時代のはじめに、いまの泉涌寺の境内にうつりました。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1223年ごろに始まる" },
    { key: "文化財", score: 4, why: "本尊と浄業坐像が重要文化財" },
    { key: "歴史の舞台", score: 3, why: "身代わりのお釈迦さまの言い伝え" },
    { key: "技", score: 5, why: "5メートルをこえる大きな木の像" },
    { key: "影響", score: 3, why: "身代わりの仏として信仰される" },
  ],
  compare: [
    {
      id: "sokujoin",
      text: "即成院も、泉涌寺の境内にある塔頭です。2つの寺の仏像を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "戒光寺の本尊は、どんな仏さま？",
      choices: ["釈迦如来", "阿弥陀如来", "不動明王", "薬師如来"],
      answer: 0,
      reveal: "釈迦如来。5メートルをこえる大きな像です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "戒光寺は、どの大きな寺の境内にある？",
      choices: ["泉涌寺", "東福寺", "清水寺", "東寺"],
      answer: 0,
      reveal: "泉涌寺。その塔頭です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "本尊のお釈迦さまには、天皇の何になったという言い伝えがある？",
      choices: ["身代わり", "先生", "道案内", "お守り役"],
      answer: 0,
      reveal: "身代わり。後水尾天皇の身代わりになったと伝わります。",
    },
  ],
  quiz: [
    {
      q: "戒光寺の本尊の釈迦如来立像は、どのくらいの大きさですか。",
      a: "5メートルをこえる",
      why: "文化庁の解説による。国の重要文化財。",
    },
    {
      q: "戒光寺を建てたとされる僧はだれですか。",
      a: "曇照（浄業）",
      why: "中国で戒律を学んだ。",
    },
    {
      q: "本尊をつくったと伝わる仏師の親子はだれですか。",
      a: "運慶と湛慶",
      why: "るるぶ&more.による。",
    },
  ],
  sources: [
    {
      label: "文化遺産オンライン（文化庁）「木造浄業坐像」",
      url: "https://online.bunka.go.jp/db/heritages/detail/130487",
    },
    {
      label: "るるぶ&more.「戒光寺」",
      url: "https://rurubu.jp/andmore/spot/80026924",
    },
  ],
  checkedAt: "2026-12-05",
};
