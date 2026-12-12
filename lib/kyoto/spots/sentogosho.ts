import type { KyotoSpot } from "../types";

// 仙洞御所（京都御苑の中）。位をゆずった天皇の住まいとして1630年に建てられた御所。
// 事実は、観光庁 多言語解説文 H30-00844 と「博覧会場跡」H30-00828 の日本語の文で確かめた（2026-12-08）。クチコミは使わない。
// 英語の文だけにある年（天皇の生まれ年など）は使わない。茶室の名前は資料にないので書かない。
// 資料には「一般参観可」とあるが、時間・料金は書かない。中で見られるものの説明が少ないので、ミッションは「読む」だけにする。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない（あとで足す）。

export const SENTOGOSHO: KyotoSpot = {
  id: "sentogosho",
  kind: "rikyu",
  name: "仙洞御所",
  reading: "せんとうごしょ",
  formal: "仙洞御所",
  hitokoto:
    "位をゆずった天皇の住まいとして、1630年に建てられた御所。母屋は火事でなくなったが、池のまわりを歩いてめぐる庭と茶室がのこっている。",
  data: [
    ["建てられた年", "1630年"],
    ["最初に住んだ人", "後水尾天皇"],
    ["のこるもの", "池泉回遊式の庭園と茶室"],
    ["見学", "一般参観ができる（観光庁の資料による）"],
    ["場所", "京都府京都市上京区（京都御苑）"],
  ],
  image: {
    src: "/media/kyoto/sentogosho.jpg",
    width: 1280,
    height: 1833,
    alt: "仙洞御所の庭。丸い石をしきつめた岸辺と、おくに茶室の建物",
    credit: {
      via: "Wikimedia Commons",
      author: "Daderot",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Sento_Imperial_Palace_-_Seika-tei_with_beach.jpg",
    },
  },
  official: {
    label: "観光庁 多言語解説文（京都御所・仙洞御所など）",
    url: "https://www.mlit.go.jp/tagengo-db/H30-00844.html",
  },
  points: [
    {
      title: "位をゆずった天皇の住まい",
      body: "観光庁の解説によると、仙洞御所は1630年、位をゆずった天皇の住まいとして建てられました。最初にここに住んだのは後水尾天皇です。",
      kata: ["kurashi"],
    },
    {
      title: "のこった庭と茶室",
      body: "観光庁の解説によると、1854年の火事で母屋はなくなりましたが、池のまわりを歩いてめぐる美しい庭（池泉回遊式庭園）と茶室はのこっています。",
      kata: ["niwa", "tatemono"],
    },
  ],
  stories: [
    {
      title: "博覧会の会場に",
      body: "観光庁の解説「博覧会場跡」によると、明治のはじめ、京都の伝統の工業製品を紹介する博覧会のうち、第2回から第9回は仙洞御所を会場にして開かれました。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1630年に建てられた" },
    { key: "文化財", score: 2, why: "指定は資料にない" },
    { key: "歴史の舞台", score: 4, why: "位をゆずった天皇の住まい" },
    { key: "技", score: 4, why: "池のまわりをめぐる庭" },
    { key: "影響", score: 3, why: "博覧会の会場にもなった" },
  ],
  compare: [
    {
      id: "kyotogosho",
      text: "京都御所は、1869年まで天皇の住まいだった御所です。位についている天皇と、位をゆずった天皇の住まいをくらべてみましょう。",
    },
    {
      id: "hakurankai",
      text: "博覧会場跡は、仙洞御所などで開かれた明治のはじめの博覧会を伝える場所です。",
    },
    {
      id: "shugakuin",
      text: "修学院離宮も、後水尾天皇にゆかりのある離宮です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "仙洞御所は、だれの住まいとして建てられた？",
      choices: [
        "位をゆずった天皇",
        "幕府の将軍",
        "大きなお寺のお坊さん",
        "外国からのお客さん",
      ],
      answer: 0,
      reveal: "位をゆずった天皇の住まいです（観光庁の解説）。",
    },
    {
      id: "m2",
      kind: "read",
      task: "最初に仙洞御所に住んだ天皇は？",
      choices: ["後水尾天皇", "光厳天皇", "孝明天皇", "明治天皇"],
      answer: 0,
      reveal: "後水尾天皇です（観光庁の解説）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "1854年の火事のあと、のこったものは？",
      choices: ["庭と茶室", "母屋だけ", "門だけ", "何ものこらなかった"],
      answer: 0,
      reveal: "池のまわりをめぐる庭と茶室です（観光庁の解説）。",
    },
  ],
  quiz: [
    {
      q: "池のまわりを歩いてめぐる庭のかたちを、何とよびますか。",
      a: "池泉回遊式庭園",
      why: "観光庁の解説による。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文 H30-00844（京都御所・仙洞御所など）",
      url: "https://www.mlit.go.jp/tagengo-db/H30-00844.html",
    },
    {
      label: "観光庁 多言語解説文「博覧会場跡」（H30-00828）",
      url: "https://www.mlit.go.jp/tagengo-db/H30-00828.html",
    },
  ],
  checkedAt: "2026-12-08",
};
