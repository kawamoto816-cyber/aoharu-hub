import type { KyotoSpot } from "../types";

// 大御堂 観音寺（京都府京田辺市普賢寺下大門13）。奈良時代の国宝・十一面観音立像をまつる寺。
// 事実は、京都府「山城地域の国宝（大御堂観音寺）」、観光庁 多言語解説文「観音寺 概要」「観音寺 十一面観音立像」、
// 京田辺市「京田辺市内の指定文化財」で確かめた（2026-12-06）。クチコミは使わない。
// 観光庁の「観音寺」（R2-01446）は京都市の別の観音寺の話なので使わない。宗派・始まりの年・像の高さは資料にないので書かない。
// 火事のことは短くだけ書く。料金・時間は書かない。公開のようすが資料にないので、ミッションは「読む」だけにする。
// 写真は、このとき Commons の画像の権利を確かめられなかったので、のせない（あとで足す）。

export const KANNONJI: KyotoSpot = {
  id: "kannonji",
  kind: "tera",
  name: "観音寺",
  reading: "かんのんじ",
  formal: "大御堂 観音寺",
  hitokoto:
    "京田辺市の普賢寺にある寺。「大御堂」ともよばれ、奈良時代につくられた国宝の十一面観音立像をまつる。",
  data: [
    ["始まり", "天武天皇の願いで、義淵が開いたとされる（京都府）"],
    ["本尊", "十一面観音立像（国宝・木心乾漆造）"],
    ["場所", "京都府京田辺市普賢寺下大門13"],
  ],
  image: {
    src: "/media/kyoto/kannonji.jpg",
    width: 1280,
    height: 960,
    alt: "京田辺の観音寺（大御堂）。池のむこうに本堂が見える",
    credit: {
      via: "Wikimedia Commons",
      author: "NoharaR",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Kannnonnjioomidou.jpg",
    },
  },
  official: {
    label: "京都府「山城地域の国宝（大御堂観音寺）」",
    url: "https://www.pref.kyoto.jp/kyotoyamashiro/treasure_6.html",
  },
  points: [
    {
      title: "国宝の十一面観音",
      body: "京田辺市と観光庁の解説によると、本尊の十一面観音立像は奈良時代につくられた国宝です。観光庁の解説によると、744年に本尊としてまつられました。",
      kata: ["butsuzo"],
    },
    {
      title: "木心乾漆という技",
      body: "観光庁の解説によると、木でつくった芯に、漆をまぜたものを重ねてかたちをつくる「木心乾漆造」という方法でつくられています。この方法の国宝の十一面観音立像は、2体しかありません。",
      kata: ["sakuhin"],
    },
    {
      title: "ただ一つ残った大御堂",
      body: "京都府と観光庁の解説によると、1437年（永享9年）の火事で多くの建物が焼け、そのあとは大御堂だけが建てなおされました。観光庁の解説によると、今の本堂は1953年に建てなおされたものです。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "33の建物があった寺",
      body: "観光庁の解説によると、8世紀にもっともさかえたころには、33の建物がありました。",
    },
    {
      title: "五重塔のなごり",
      body: "観光庁の解説によると、境内の石は、五重塔のなごりと考えられています。",
    },
    {
      title: "藤原氏の再建",
      body: "観光庁の解説によると、火事のあと、藤原氏が寺を建てなおしました。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "奈良時代の本尊、744年にまつられた" },
    { key: "文化財", score: 5, why: "国宝の十一面観音立像" },
    { key: "歴史の舞台", score: 3, why: "天武天皇の願いで開かれたとされる" },
    { key: "技", score: 5, why: "木心乾漆造の国宝" },
    { key: "影響", score: 3, why: "さかえたころは33の建物" },
  ],
  compare: [
    {
      id: "zenjoji",
      text: "禅定寺にも、平安時代の大きな十一面観音立像があります。2つの十一面観音をくらべてみましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "観音寺の本尊の十一面観音立像は、何時代につくられた？",
      choices: ["奈良時代", "平安時代", "鎌倉時代", "江戸時代"],
      answer: 0,
      reveal: "奈良時代です（京田辺市・観光庁の解説）。",
    },
    {
      id: "m2",
      kind: "read",
      task: "本尊がつくられた方法は？",
      choices: ["木心乾漆造", "金銅", "石造", "粘土"],
      answer: 0,
      reveal: "木心乾漆造です（京田辺市・観光庁の解説）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "1437年の火事のあと、建てなおされたお堂は？",
      choices: ["大御堂", "五重塔", "山門", "鐘楼"],
      answer: 0,
      reveal: "大御堂です（京都府）。",
    },
  ],
  quiz: [
    {
      q: "観音寺の本尊がまつられたのは何年ですか。",
      a: "744年",
      why: "観光庁の解説による。",
    },
    {
      q: "観音寺の本尊の文化財の指定は何ですか。",
      a: "国宝",
      why: "京田辺市、京都府、観光庁の解説による。",
    },
    {
      q: "もっともさかえたころ、観音寺にはいくつの建物がありましたか。",
      a: "33",
      why: "観光庁の解説による。",
    },
  ],
  sources: [
    {
      label: "京都府「山城地域の国宝（大御堂観音寺）」",
      url: "https://www.pref.kyoto.jp/kyotoyamashiro/treasure_6.html",
    },
    {
      label: "観光庁 多言語解説文「観音寺 概要」",
      url: "https://www.mlit.go.jp/tagengo-db/H30-00789.html",
    },
    {
      label: "観光庁 多言語解説文「観音寺 十一面観音立像」",
      url: "https://www.mlit.go.jp/tagengo-db/H30-00790.html",
    },
    {
      label: "京田辺市「京田辺市内の指定文化財」",
      url: "https://www.city.kyotanabe.lg.jp/0000015433.html",
    },
  ],
  checkedAt: "2026-12-06",
};
