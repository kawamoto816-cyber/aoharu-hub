import type { KyotoSpot } from "../types";

// 涌出宮（和伎座天乃夫岐売神社・京都府木津川市山城町平尾里屋敷54）。国の重要無形民俗文化財の宮座行事で知られる神社。
// 事実は、木津川市「Wakidenomiya Shrine（涌出宮）」と木津川市「文化財保存活用地域計画」（令和5年7月）で確かめた（2026-12-06）。
// クチコミは使わない。京都府教育委員会の解説 PDF は読めなかった。
// 祭神の名前・「涌出」の名のわけ・祭りの日・建物の指定は資料にないので書かない。
// 766年に伊勢からうつったという話は、市のページが「言い伝え」とするので、そのように書く。
// 公開のようすがわからないので、ミッションは「読む」だけにする。料金・時間は書かない。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない（あとで足す）。

export const WAKIDENOMIYA: KyotoSpot = {
  id: "wakidenomiya",
  kind: "jinja",
  name: "涌出宮",
  reading: "わきでのみや",
  formal: "和伎座天乃夫岐売神社",
  hitokoto:
    "木津川市の山城町平尾にある神社。中世から続く「居籠祭」などの宮座行事は、国の重要無形民俗文化財。",
  data: [
    [
      "始まり",
      "766年に伊勢国でまつられ、のちに今の場所にうつったと伝わる（木津川市）",
    ],
    ["文化財", "涌出宮の宮座行事（国の重要無形民俗文化財）"],
    ["場所", "京都府木津川市山城町平尾里屋敷54"],
  ],
  image: {
    src: "/media/kyoto/wakidenomiya.jpg",
    width: 1280,
    height: 960,
    alt: "涌出宮（和伎座天乃夫岐売神社）の拝殿",
    credit: {
      via: "Wikimedia Commons",
      author: "Sashimiteishoku",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source: "https://commons.wikimedia.org/wiki/File:Wakidenomiya,_Kizugawa,_Kyoto_202603.jpg",
    },
  },
  official: {
    label: "木津川市「Wakidenomiya Shrine（涌出宮）」",
    url: "https://www.city.kizugawa.lg.jp/index.cfm/12,32277,103,457,html",
  },
  points: [
    {
      title: "国の重要無形民俗文化財",
      body: "木津川市によると、涌出宮の宮座行事は、近畿地方の宮座の行事の中でも、古い氏神のまつりの形をよく残しているため、国の重要無形民俗文化財になっています。",
      kata: ["kurashi"],
    },
    {
      title: "中世から続く居籠祭",
      body: "木津川市によると、「居籠祭」は中世から続く、氏子たちの行事です。",
      kata: ["kurashi"],
    },
    {
      title: "雨をもたらす神",
      body: "木津川市によると、ここの神は、農家の人々から、雨をもたらす神としてあがめられてきました。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "伊勢から来た神社",
      body: "木津川市によると、766年に伊勢国の度会郡（今の三重県）でまつられ、のちに今の場所にうつったという言い伝えがあります。",
    },
    {
      title: "2つの名前",
      body: "正式な名前は「和伎座天乃夫岐売神社」ですが、ふだんは「涌出宮」とよばれています。",
    },
    {
      title: "同じ名前の遺跡",
      body: "木津川市によると、市内には「涌出宮遺跡」という、縄文時代や弥生時代の遺跡もあります。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "766年と伝わる始まり、中世から続く祭り" },
    { key: "文化財", score: 4, why: "国の重要無形民俗文化財の宮座行事" },
    { key: "歴史の舞台", score: 2, why: "伊勢からうつったと伝わる" },
    { key: "技", score: 2, why: "古いまつりの形をのこす" },
    { key: "影響", score: 3, why: "雨をもたらす神として農家があがめた" },
  ],
  compare: [
    {
      id: "jindoji",
      text: "神童寺も、同じ木津川市の山城町にあります。神社と寺の、古くから続く行事をくらべてみましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "涌出宮の宮座行事は、どんな文化財？",
      choices: ["国の重要無形民俗文化財", "国宝", "世界遺産", "市の天然記念物"],
      answer: 0,
      reveal: "国の重要無形民俗文化財です（木津川市）。",
    },
    {
      id: "m2",
      kind: "read",
      task: "涌出宮の神は、農家の人々から何をもたらす神とされてきた？",
      choices: ["雨", "雪", "風", "火"],
      answer: 0,
      reveal: "雨です（木津川市）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "言い伝えで、涌出宮がはじめにまつられた国は？",
      choices: ["伊勢国", "出雲国", "大和国", "近江国"],
      answer: 0,
      reveal: "伊勢国（今の三重県）です（木津川市）。",
    },
  ],
  quiz: [
    {
      q: "涌出宮の正式な名前は何ですか。",
      a: "和伎座天乃夫岐売神社",
      why: "木津川市による。",
    },
    {
      q: "涌出宮で中世から続く、氏子たちの行事の名前は何ですか。",
      a: "居籠祭",
      why: "木津川市による。",
    },
    {
      q: "言い伝えで、涌出宮がはじめにまつられたのは何年ですか。",
      a: "766年",
      why: "木津川市による（言い伝え）。",
    },
  ],
  sources: [
    {
      label: "木津川市「Wakidenomiya Shrine（涌出宮）」",
      url: "https://www.city.kizugawa.lg.jp/index.cfm/12,32277,103,457,html",
    },
    {
      label: "木津川市「木津川市文化財保存活用地域計画」（令和5年7月）",
      url: "https://www.city.kizugawa.lg.jp/cmsfiles/contents/0000001/1564/20230809-131531.pdf",
    },
  ],
  checkedAt: "2026-12-06",
};
