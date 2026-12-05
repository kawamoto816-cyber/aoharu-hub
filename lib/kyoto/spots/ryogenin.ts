import type { KyotoSpot } from "../types";

// 龍源院（大徳寺の塔頭。京都市北区紫野大徳寺町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、るるぶ&more.「龍源院」と、まっぷる「大徳寺周辺の見どころ」（2025年更新）で確かめた（2026-12-05）。
// 庭の数は、るるぶが「4つ」、まっぷるが見出しで「四つの庭」、本文で「3つの禅庭」と書くので、るるぶにそろえ出典名をつける。
// 創建の年・開いた僧、「日本最小の石庭」は読んだ資料にないので書かない。料金・時間は書かない。

export const RYOGENIN: KyotoSpot = {
  id: "ryogenin",
  kind: "tera",
  name: "龍源院",
  reading: "りょうげんいん",
  hitokoto:
    "大徳寺の塔頭（境内の小さな寺）。表門と方丈は国の重要文化財で、大徳寺でもっとも古い建物。方丈は、趣のちがう4つの庭にかこまれている。",
  data: [
    ["重要文化財", "表門と方丈（本堂）。大徳寺でもっとも古い建物"],
    ["庭", "龍吟庭（北）、一枝坦（南）、東滴壺（東）など"],
    ["宗派", "臨済宗大徳寺派（大徳寺の塔頭）"],
    ["場所", "京都市北区紫野大徳寺町"],
  ],
  image: {
    src: "/media/kyoto/ryogenin.jpg",
    width: 1280,
    height: 844,
    alt: "白い塀のあいだに建つ表門と石段",
    credit: {
      via: "Wikimedia Commons",
      author: "Kakidai",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Omote-mon,_Ryogen-in,_Daitokuji.jpg",
    },
  },
  official: {
    label: "るるぶ&more.「龍源院」",
    url: "https://rurubu.jp/andmore/spot/80025967",
  },
  tour: [
    {
      src: "/media/kyoto/ryogenin-t1.jpg",
      width: 1280,
      height: 853,
      alt: "縁側から見た、庭のむこうの小さなお堂",
      caption: "縁側からの眺め",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Ry%C5%8Dgen-in_pavillon.jpg",
      },
    },
  ],
  points: [
    {
      title: "大徳寺でいちばん古い建物",
      body: "るるぶ&more.によると、表門と本堂（方丈）は、どちらも国の重要文化財で、大徳寺でもっとも古い建物です。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/ryogenin-p0.jpg",
        width: 1280,
        height: 961,
        alt: "墨絵の襖にかこまれた広い畳の部屋",
        caption: "方丈の中",
        credit: {
          via: "Wikimedia Commons",
          author: "Hyppolyte de Saint-Rambert",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Ryogen-in_Daitokuji_(Kita-Ku_Kyoto)_H%C5%8Dj%C5%8D_hdsr_S5_06.jpg",
        },
      },
    },
    {
      title: "4つの庭にかこまれた方丈",
      body: "るるぶ&more.によると、方丈は、趣のちがう4つの庭にかこまれています。北には枯山水の「龍吟庭」、南には苔が美しい「一枝坦」、東には「東滴壺」とよばれる坪庭があります。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/ryogenin-p1.jpg",
        width: 1280,
        height: 853,
        alt: "苔の庭にのびる石だたみの道と木々",
        caption: "苔の庭",
        credit: {
          via: "Wikimedia Commons",
          author: "Hyppolyte de Saint-Rambert",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Ry%C5%8Dgen-in_mousse.jpg",
        },
      },
    },
    {
      title: "苔で海を表す龍吟庭",
      body: "まっぷるによると、「東滴壺」と「龍吟庭」は名園として知られます。龍吟庭は、海を表すのに白い砂ではなく杉苔を使っているのがめずらしい庭です。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "小さな坪庭「東滴壺」",
      body: "方丈の東にある「東滴壺」は、建物にかこまれた小さな坪庭です。まっぷるによると、龍吟庭とならぶ名園として知られます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "大徳寺でもっとも古い建物" },
    { key: "文化財", score: 4, why: "表門と方丈が重要文化財" },
    { key: "歴史の舞台", score: 3, why: "大徳寺の塔頭" },
    { key: "技", score: 5, why: "苔で海を表す龍吟庭" },
    { key: "影響", score: 3, why: "名園として知られる" },
  ],
  compare: [
    {
      id: "daisenin",
      text: "大仙院も大徳寺の塔頭です。石と砂利で水の流れを表す大仙院の庭と、苔で海を表す龍吟庭を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "方丈のまわりには、いくつの庭がある？",
      choices: ["4つ", "1つ", "2つ", "6つ"],
      answer: 0,
      reveal: "4つ。趣のちがう庭が方丈をかこみます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "龍吟庭で、海を表すのに使われているものは？",
      choices: ["杉苔", "白い砂", "水", "小石"],
      answer: 0,
      reveal: "杉苔。白い砂ではないのがめずらしい庭です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "方丈の東にある坪庭の名前は？",
      choices: ["東滴壺", "一枝坦", "龍吟庭", "閑眠庭"],
      answer: 0,
      reveal: "東滴壺です。",
    },
  ],
  quiz: [
    {
      q: "龍源院の表門と方丈は、大徳寺の中でどんな建物ですか。",
      a: "もっとも古い建物（国の重要文化財）",
      why: "るるぶ&more.による。",
    },
    {
      q: "方丈の南にある、苔が美しい庭の名前は何ですか。",
      a: "一枝坦",
      why: "るるぶ&more.による。",
    },
    {
      q: "方丈の北にある枯山水の庭の名前は何ですか。",
      a: "龍吟庭",
      why: "杉苔で海を表す。",
    },
  ],
  sources: [
    {
      label: "るるぶ&more.「龍源院」",
      url: "https://rurubu.jp/andmore/spot/80025967",
    },
    {
      label: "まっぷる「大徳寺周辺の見どころピックアップ」（2025年更新）",
      url: "https://www.mapple.net/article/37734/",
    },
  ],
  checkedAt: "2026-12-05",
};
