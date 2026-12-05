import type { KyotoSpot } from "../types";

// 天授庵（南禅寺の塔頭。京都市左京区南禅寺福地町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、ニッポン旅マガジン「天授庵」と、るるぶ&more.「南禅寺天授庵」で確かめた（2026-12-05）。
// 重要文化財は、ニッポン旅マガジンの書き方にそろえて「長谷川等伯の襖絵」とし、建物の指定は書かない。
// 襖絵は非公開なので、見られるものとしては書かない。料金・時間は書かない。

export const TENJUAN: KyotoSpot = {
  id: "tenjuan",
  kind: "tera",
  name: "天授庵",
  reading: "てんじゅあん",
  hitokoto:
    "南禅寺の塔頭（境内の小さな寺）。南禅寺を開いた大明国師（無関普門）の塔所として1339年に建てられた。白砂の枯山水の東庭と、池をめぐる南庭の、2つの庭がある。",
  data: [
    ["始まり", "1339年、虎関師錬が大明国師の塔所として建てる"],
    ["再興", "1602年、細川幽斎（藤孝）"],
    ["重要文化財", "長谷川等伯の筆の襖絵（非公開）"],
    ["場所", "京都市左京区南禅寺福地町"],
  ],
  image: {
    src: "/media/kyoto/tenjuan.jpg",
    width: 1280,
    height: 960,
    alt: "波もようの白砂の中にうかぶ苔の島",
    credit: {
      via: "Wikimedia Commons",
      author: "Daderot",
      license: "Public domain",
      licenseUrl: "/",
      source:
        "https://commons.wikimedia.org/wiki/File:Tenjuan_stone_garden_-_Nanzenji_-_IMG_5248.JPG",
    },
  },
  official: {
    label: "ニッポン旅マガジン「天授庵」",
    url: "https://tabi-mag.jp/ky0390",
  },
  tour: [
    {
      src: "/media/kyoto/tenjuan-t1.jpg",
      width: 960,
      height: 1280,
      alt: "松の木と瓦屋根の門",
      caption: "門",
      credit: {
        via: "Wikimedia Commons",
        author: "Daderot",
        license: "Public domain",
        source:
          "https://commons.wikimedia.org/wiki/File:Tenjuan_-_Nanzenji_-_IMG_5245.JPG",
      },
    },
    {
      src: "/media/kyoto/tenjuan-t2.jpg",
      width: 1280,
      height: 853,
      alt: "部屋の中から見た、まっ赤な紅葉",
      caption: "秋の紅葉",
      credit: {
        via: "Wikimedia Commons",
        author: "mrhayata",
        license: "CC BY-SA 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Autumn_leaves,_Tenjuan,_Kyoto_-_Nov_23,_2012.jpg",
      },
    },
  ],
  points: [
    {
      title: "白砂と苔の東庭",
      body: "ニッポン旅マガジンによると、方丈の前の東庭は枯山水の庭です。白砂の庭を、苔にふちどられたひし形の敷石がよこぎり、サツキのかりこみが美しい庭です。小堀遠州の考えを生かした庭といわれます。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/tenjuan-p0.jpg",
        width: 1280,
        height: 960,
        alt: "苔の中にならぶ四角い敷石",
        caption: "東庭の敷石",
        credit: {
          via: "Wikimedia Commons",
          author: "Daderot",
          license: "Public domain",
          source:
            "https://commons.wikimedia.org/wiki/File:Tenjuan_stone_garden_-_Nanzenji_-_IMG_5252.JPG",
        },
      },
    },
    {
      title: "池をめぐる南庭",
      body: "ニッポン旅マガジンによると、書院の南の庭は、池のまわりを歩いてめぐる池泉回遊式の庭です。明治時代に手が加えられましたが、南北朝時代の雰囲気を今に伝える名園です。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/tenjuan-p1.jpg",
        width: 1280,
        height: 960,
        alt: "池をわたる木の橋と木々",
        caption: "南庭",
        credit: {
          via: "Wikimedia Commons",
          author: "Daderot",
          license: "Public domain",
          source:
            "https://commons.wikimedia.org/wiki/File:Tenjuan_-_Nanzenji_-_IMG_5266.JPG",
        },
      },
    },
    {
      title: "細川幽斎が建てた方丈",
      body: "ニッポン旅マガジンによると、方丈は、細川幽斎が寺を再興したときに建てた柿葺きの建物です。中の襖絵は長谷川等伯の筆で、国の重要文化財です（非公開）。",
      kata: ["tatemono", "sakuhin"],
    },
  ],
  stories: [
    {
      title: "南禅寺を開いた人の塔所",
      body: "ニッポン旅マガジンによると、天授庵は1339年、光厳天皇のゆるしを受けて、虎関師錬が建てました。南禅寺を開いた大明国師（無関普門）の塔所（お墓をまつる所）です。",
    },
    {
      title: "歌人の大名が再興",
      body: "ニッポン旅マガジンによると、1602年、歌人としても名高い細川幽斎（藤孝）が天授庵を再興しました。肥後の細川家のもとをきずいた人です。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "1339年に始まる" },
    { key: "文化財", score: 4, why: "長谷川等伯の襖絵が重要文化財" },
    { key: "歴史の舞台", score: 4, why: "南禅寺の開山の塔所、細川幽斎の再興" },
    { key: "技", score: 5, why: "枯山水と池泉回遊式の2つの庭" },
    { key: "影響", score: 3, why: "南禅寺の塔頭として知られる" },
  ],
  compare: [
    {
      id: "nanzenji",
      text: "天授庵は南禅寺の境内にあります。大きな本山と塔頭のつくりを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "東庭の白砂をよこぎる敷石は、どんな形？",
      choices: ["ひし形", "丸", "三角", "星形"],
      answer: 0,
      reveal: "ひし形。苔にふちどられています。",
    },
    {
      id: "m2",
      kind: "count",
      task: "天授庵には、いくつの庭がある？",
      choices: ["2つ", "1つ", "4つ", "5つ"],
      answer: 0,
      reveal: "2つ。枯山水の東庭と、池をめぐる南庭です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "1602年に天授庵を再興した人は？",
      choices: ["細川幽斎", "織田信長", "徳川家康", "千利休"],
      answer: 0,
      reveal: "細川幽斎（藤孝）です。",
    },
  ],
  quiz: [
    {
      q: "天授庵の襖絵をえがいた絵師はだれですか。",
      a: "長谷川等伯",
      why: "国の重要文化財（非公開）。",
    },
    {
      q: "天授庵は、だれの塔所として建てられましたか。",
      a: "大明国師（無関普門）",
      why: "南禅寺を開いた僧。",
    },
    {
      q: "南庭のように、池のまわりを歩いてめぐる庭を何といいますか。",
      a: "池泉回遊式庭園",
      why: "東庭は枯山水。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「天授庵」",
      url: "https://tabi-mag.jp/ky0390",
    },
    {
      label: "るるぶ&more.「南禅寺天授庵」",
      url: "https://rurubu.jp/andmore/spot/80026201/",
    },
  ],
  checkedAt: "2026-12-05",
};
