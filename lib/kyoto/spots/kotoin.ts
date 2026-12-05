import type { KyotoSpot } from "../types";

// 高桐院（大徳寺の塔頭。京都市北区紫野大徳寺町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、ニッポン旅マガジン「高桐院」で確かめた（2026-12-05）。資料が1つなので、本文に出典名をつける。
// 千利休の最期や、細川ガラシャの最期の場面は書かない。いまの拝観の状況は資料にないので書かない。料金・時間は書かない。

export const KOTOIN: KyotoSpot = {
  id: "kotoin",
  kind: "tera",
  name: "高桐院",
  reading: "こうとういん",
  hitokoto:
    "大徳寺の塔頭（境内の小さな寺）。戦国大名で茶人の細川忠興が、父・細川幽斎をとむらうために建てた。苔と楓の「楓の庭」や、千利休ゆかりの灯籠で知られる。",
  data: [
    ["始まり", "1602年ごろ、細川忠興が建てる"],
    ["宗派", "臨済宗大徳寺派（大徳寺の塔頭）"],
    ["庭", "楓の庭（江戸時代のはじめ）"],
    ["場所", "京都市北区紫野大徳寺町"],
  ],
  image: {
    src: "/media/kyoto/kotoin.jpg",
    width: 1280,
    height: 853,
    alt: "苔の上に石灯籠が立つ、楓と竹にかこまれた庭",
    credit: {
      via: "Wikimedia Commons",
      author: "ttshr1970",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Koto-in,_Garden_-1_(April_2014)_-_panoramio.jpg",
    },
  },
  official: {
    label: "ニッポン旅マガジン「高桐院」",
    url: "https://tabi-mag.jp/ky0404/",
  },
  tour: [
    {
      src: "/media/kyoto/kotoin-t1.jpg",
      width: 1280,
      height: 853,
      alt: "竹と木々のあいだにのびる石だたみの参道",
      caption: "参道",
      credit: {
        via: "Wikimedia Commons",
        author: "ttshr1970",
        license: "CC BY 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Koto-in,_Precincts_-1_(April_2014)_-_panoramio.jpg",
      },
    },
    {
      src: "/media/kyoto/kotoin-t2.jpg",
      width: 1280,
      height: 853,
      alt: "苔の庭と本堂の縁側",
      caption: "本堂と庭",
      credit: {
        via: "Wikimedia Commons",
        author: "ttshr1970",
        license: "CC BY 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Koto-in,_Garden_-2_(February_2016)_-_panoramio.jpg",
      },
    },
    {
      src: "/media/kyoto/kotoin-t3.jpg",
      width: 1280,
      height: 853,
      alt: "部屋の中から見た、石灯籠のある庭",
      caption: "部屋から見た楓の庭",
      credit: {
        via: "Wikimedia Commons",
        author: "KimonBerlin",
        license: "CC BY-SA 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Koto-in_2011-04_(5822278779).jpg",
      },
    },
  ],
  points: [
    {
      title: "苔と楓の「楓の庭」",
      body: "ニッポン旅マガジンによると、方丈（本堂）の前の庭は江戸時代のはじめにつくられ、「楓の庭」とよばれます。苔の緑と楓が一体になり、新緑と紅葉のころはとくに美しいことで知られます。庭の中央の石灯籠は、鎌倉時代のものです。",
      kata: ["niwa"],
    },
    {
      title: "北野大茶会の茶室「松向軒」",
      body: "ニッポン旅マガジンによると、裏手の茶室「松向軒」は、1587年に豊臣秀吉がひらいた北野大茶会で細川忠興がつくった茶室を、1628年にうつしたものです。",
      kata: ["tatemono"],
    },
    {
      title: "利休が大切にした灯籠",
      body: "ニッポン旅マガジンによると、細川家の墓所では、細川忠興と妻のガラシャの墓として、千利休が大切にしていた春日灯籠が使われています。当時「天下一」とよばれた灯籠で、うらの一部がわざと欠かれていると伝わります。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "細川家ゆかりの寺",
      body: "ニッポン旅マガジンによると、高桐院は1602年ごろ、千利休の高弟「利休七哲」の1人、細川忠興が、父・細川幽斎（藤孝）をとむらうために建てました。寺をひらいた玉甫紹琮は、幽斎の弟です。",
    },
    {
      title: "利休の屋敷をうつした書院",
      body: "ニッポン旅マガジンによると、書院「意北軒」は、千利休が京都に住んでいた屋敷（聚楽屋敷）をうつしたものと伝えられています。",
    },
    {
      title: "国宝の山水画",
      body: "ニッポン旅マガジンによると、寺の宝である李唐の「絹本墨画山水図」2幅は、中国の南宋のはじめの山水画の名作で、国宝です。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1602年ごろに始まる" },
    { key: "文化財", score: 5, why: "李唐の山水図が国宝" },
    { key: "歴史の舞台", score: 5, why: "細川忠興・ガラシャ・千利休のゆかり" },
    { key: "技", score: 4, why: "苔と楓の庭、茶室" },
    { key: "影響", score: 4, why: "茶の湯の文化を伝える" },
  ],
  compare: [
    {
      id: "daitokuji",
      text: "高桐院は大徳寺の境内にあります。大きな本山と塔頭のつくりを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "高桐院を建てた戦国大名はだれ？",
      choices: ["細川忠興", "織田信長", "前田利家", "伊達政宗"],
      answer: 0,
      reveal: "細川忠興。父の細川幽斎をとむらうために建てました。",
    },
    {
      id: "m2",
      kind: "find",
      task: "方丈の前の庭は、何という名前？",
      choices: ["楓の庭", "桜の庭", "松の庭", "梅の庭"],
      answer: 0,
      reveal: "楓の庭。苔と楓が一体になった庭です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "細川忠興とガラシャの墓になっている灯籠を大切にしていた人は？",
      choices: ["千利休", "小堀遠州", "古田織部", "武野紹鴎"],
      answer: 0,
      reveal: "千利休。「天下一」とよばれた春日灯籠です。",
    },
  ],
  quiz: [
    {
      q: "茶室「松向軒」は、もとはどの茶会のためにつくられましたか。",
      a: "北野大茶会（1587年）",
      why: "1628年に高桐院にうつされた。",
    },
    {
      q: "高桐院の書院「意北軒」は、だれの屋敷をうつしたと伝わりますか。",
      a: "千利休",
      why: "京都の聚楽屋敷とされる。",
    },
    {
      q: "楓の庭の中央の石灯籠は、いつの時代のものですか。",
      a: "鎌倉時代",
      why: "ニッポン旅マガジンによる。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「高桐院」",
      url: "https://tabi-mag.jp/ky0404/",
    },
  ],
  checkedAt: "2026-12-05",
};
