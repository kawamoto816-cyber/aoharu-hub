import type { KyotoSpot } from "../types";

// 大仙院（大徳寺の塔頭。京都市北区紫野大徳寺町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、るるぶ&more.「大仙院」と、まっぷる「大徳寺周辺の見どころ」（2025年更新）で確かめた（2026-12-05）。
// 創建の年・開いた僧・庭の作者は、読んだ資料にないので書かない。庭の中は写真がないので、境内の写真だけをのせる。
// 料金・時間は書かない。

export const DAISENIN: KyotoSpot = {
  id: "daisenin",
  kind: "tera",
  name: "大仙院",
  reading: "だいせんいん",
  hitokoto:
    "大徳寺の塔頭（境内の小さな寺）。国宝の方丈（本堂）は、禅の建築のなかでもっとも古い方丈とされる。まわりの枯山水の庭は、国の特別名勝・史跡。",
  data: [
    ["国宝", "方丈（本堂）。檜皮葺の屋根"],
    ["特別名勝・史跡", "方丈をとりまく枯山水の庭（室町時代）"],
    ["重要文化財", "書院「拾雲軒」、狩野元信の筆と伝わる花鳥図"],
    ["場所", "京都市北区紫野大徳寺町"],
  ],
  image: {
    src: "/media/kyoto/daisenin.jpg",
    width: 1280,
    height: 853,
    alt: "まっ赤に色づいた紅葉と瓦屋根",
    credit: {
      via: "Wikimedia Commons",
      author: "KimonBerlin",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Kyoto_2008-11-20_(3104899379).jpg",
    },
  },
  official: {
    label: "るるぶ&more.「大仙院」",
    url: "https://rurubu.jp/andmore/spot/80025983",
  },
  tour: [
    {
      src: "/media/kyoto/daisenin-t1.jpg",
      width: 1280,
      height: 961,
      alt: "白い塀と瓦屋根の建物がならぶ境内",
      caption: "境内",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Daisen-in_Daitokuji_(Kita-Ku_Kyoto)_SubTemple_hdsr_S5_06.jpg",
      },
    },
    {
      src: "/media/kyoto/daisenin-t2.jpg",
      width: 1280,
      height: 961,
      alt: "苔の上に枝を広げる松",
      caption: "松と苔",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Daisen-in_Daitokuji_(Kita-Ku_Kyoto)_SubTemple_hdsr_S5_03.jpg",
      },
    },
  ],
  points: [
    {
      title: "いちばん古い方丈",
      body: "まっぷるによると、「床の間」と「玄関」をもつ国宝の方丈は、禅の考え方にもとづく建物の中で、もっとも古いものです。るるぶ&more.によると、屋根は檜の皮でふいた檜皮葺です。",
      kata: ["tatemono"],
    },
    {
      title: "石と砂でえがく水の流れ",
      body: "るるぶ&more.によると、方丈をとりまく枯山水の庭は、蓬莱山から大海へいたる水の流れを、石組や砂利であらわしています。まっぷるによると、室町時代の庭で、国の特別名勝です。",
      kata: ["niwa"],
    },
    {
      title: "方丈の襖絵",
      body: "るるぶ&more.によると、方丈の中は、狩野元信の筆と伝わる花鳥図（国の重要文化財）などの襖絵でかざられています。書院の「拾雲軒」も、国の重要文化財です。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "大徳寺の名刹",
      body: "まっぷるによると、大仙院は、大徳寺の塔頭のなかでも由緒ある名刹です。るるぶ&more.によると、座禅の体験や、抹茶をいただくこともできます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "室町時代の庭と、もっとも古い方丈" },
    { key: "文化財", score: 5, why: "方丈が国宝、庭が特別名勝" },
    { key: "歴史の舞台", score: 3, why: "大徳寺の由緒ある塔頭" },
    { key: "技", score: 5, why: "石と砂で水の流れをえがく" },
    { key: "影響", score: 4, why: "禅の建築と庭の代表" },
  ],
  compare: [
    {
      id: "ryoanji",
      text: "龍安寺の石庭も、水を使わない枯山水です。2つの庭の表し方を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "大仙院の方丈の屋根は、何でふかれている？",
      choices: ["檜の皮", "瓦", "かや", "銅板"],
      answer: 0,
      reveal: "檜の皮。檜皮葺の屋根です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "大仙院の庭は、どんな流れを表している？",
      choices: [
        "蓬莱山から大海への水の流れ",
        "雲の流れ",
        "人の一生",
        "星の動き",
      ],
      answer: 0,
      reveal: "蓬莱山から大海へいたる水の流れです。",
    },
    {
      id: "m3",
      kind: "read",
      task: "方丈の花鳥図をえがいたと伝わる絵師は？",
      choices: ["狩野元信", "雪舟", "俵屋宗達", "伊藤若冲"],
      answer: 0,
      reveal: "狩野元信です。",
    },
  ],
  quiz: [
    {
      q: "大仙院の方丈は、何に指定されていますか。",
      a: "国宝",
      why: "禅の建築のなかでもっとも古い方丈とされる（まっぷる）。",
    },
    {
      q: "大仙院の枯山水の庭は、いつの時代の庭ですか。",
      a: "室町時代",
      why: "国の特別名勝・史跡。",
    },
    {
      q: "大仙院の書院の名前は何ですか。",
      a: "拾雲軒",
      why: "国の重要文化財。",
    },
  ],
  sources: [
    {
      label: "るるぶ&more.「大仙院」",
      url: "https://rurubu.jp/andmore/spot/80025983",
    },
    {
      label: "まっぷる「大徳寺周辺の見どころピックアップ」（2025年更新）",
      url: "https://www.mapple.net/article/37734/",
    },
  ],
  checkedAt: "2026-12-05",
};
