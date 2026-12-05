import type { KyotoSpot } from "../types";

// 瑞峯院（大徳寺の塔頭。京都市北区紫野大徳寺町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、るるぶ&more.「瑞峯院」と、サライ.jp「冬こそ枯山水を深く味わえる、京都の石庭3選」（2020年）で確かめた（2026-12-05）。
// 独坐庭の作庭年、茶室の名前、開いた僧の名は読んだ資料にないので書かない。料金・時間は書かない。

export const ZUIHOIN: KyotoSpot = {
  id: "zuihoin",
  kind: "tera",
  name: "瑞峯院",
  reading: "ずいほういん",
  hitokoto:
    "大徳寺の塔頭（境内の小さな寺）。キリシタン大名として知られる大友宗麟が1535年に建てた。石組で十字架をあらわした「閑眠庭」がある。",
  data: [
    ["始まり", "1535年（天文4年）、大友宗麟が建てる"],
    ["宗派", "臨済宗大徳寺派（大徳寺の塔頭）"],
    ["重要文化財", "表門と本堂（建てられたころのもの）"],
    ["場所", "京都市北区紫野大徳寺町"],
  ],
  image: {
    src: "/media/kyoto/zuihoin.jpg",
    width: 1280,
    height: 961,
    alt: "白い砂の庭に面した方丈の縁側",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Zuiho-in_Daitokuji_(Kita-Ku_Kyoto)_SubTemple_hdsr_S5_20.jpg",
    },
  },
  official: {
    label: "るるぶ&more.「瑞峯院」",
    url: "https://rurubu.jp/andmore/spot/80025991",
  },
  tour: [
    {
      src: "/media/kyoto/zuihoin-t1.jpg",
      width: 961,
      height: 1280,
      alt: "苔の庭に立つ大きな松",
      caption: "庭の松",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Zuiho-in_Daitokuji_(Kita-Ku_Kyoto)_SubTemple_hdsr_S5_03.jpg",
      },
    },
    {
      src: "/media/kyoto/zuihoin-t2.jpg",
      width: 961,
      height: 1280,
      alt: "方丈のまわりの長い廊下",
      caption: "方丈の廊下",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Zuiho-in_Daitokuji_(Kita-Ku_Kyoto)_SubTemple_hdsr_S5_13.jpg",
      },
    },
  ],
  points: [
    {
      title: "荒波の中の蓬莱山「独坐庭」",
      body: "サライ.jpによると、独坐庭は、昭和を代表する作庭家・重森三玲がつくった庭です。仙人がすむという蓬莱山を大きな石であらわし、砂の波もようで荒波を表しています。荒波が打ちよせても、どっしりと座っている姿です。",
      kata: ["niwa"],
    },
    {
      title: "十字架の庭「閑眠庭」",
      body: "るるぶ&more.によると、方丈のうらの閑眠庭では、枯山水の庭を横ぎるように、7つの石で十字架があらわされています。サライ.jpによると、これも重森三玲の作で、キリシタン灯籠を中心に、たてに4つ、横に3つの石がならびます。",
      kata: ["niwa"],
    },
    {
      title: "建てたころの表門と本堂",
      body: "るるぶ&more.によると、表門と本堂は、寺が建てられたころの建物で、どちらも国の重要文化財です。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/zuihoin-p2.jpg",
        width: 1280,
        height: 961,
        alt: "瓦屋根の木の門",
        caption: "表門",
        credit: {
          via: "Wikimedia Commons",
          author: "Hyppolyte de Saint-Rambert",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Zuiho-in_Daitokuji_(Kita-Ku_Kyoto)_SubTemple_hdsr_S5_02.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "宗麟の名から",
      body: "サライ.jpによると、瑞峯院は、九州の豊前・豊後の領主だった大友宗麟の菩提寺として建てられました。大友義鎮が出家して宗麟と名を改め、その法名「瑞峯院殿瑞峯宗麟居士」から、瑞峯院という名がつきました。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1535年に始まる" },
    { key: "文化財", score: 4, why: "表門と本堂が重要文化財" },
    { key: "歴史の舞台", score: 4, why: "キリシタン大名・大友宗麟の菩提寺" },
    { key: "技", score: 5, why: "重森三玲の2つの庭" },
    { key: "影響", score: 3, why: "十字架をあらわした庭として知られる" },
  ],
  compare: [
    {
      id: "daisenin",
      text: "大仙院も大徳寺の塔頭で、枯山水の庭があります。室町時代の庭と昭和の庭を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "瑞峯院を建てた大名はだれ？",
      choices: ["大友宗麟", "高山右近", "細川忠興", "織田信長"],
      answer: 0,
      reveal: "大友宗麟。キリシタン大名として知られます。",
    },
    {
      id: "m2",
      kind: "count",
      task: "閑眠庭の十字架は、いくつの石でできている？",
      choices: ["7つ", "4つ", "9つ", "3つ"],
      answer: 0,
      reveal: "7つ。たてに4つ、横に3つです。",
    },
    {
      id: "m3",
      kind: "read",
      task: "独坐庭と閑眠庭をつくった作庭家は？",
      choices: ["重森三玲", "小堀遠州", "夢窓疎石", "中根金作"],
      answer: 0,
      reveal: "重森三玲。昭和を代表する作庭家です。",
    },
  ],
  quiz: [
    {
      q: "独坐庭の大きな石は、何をあらわしていますか。",
      a: "蓬莱山",
      why: "砂の波もようは荒波をあらわす。",
    },
    {
      q: "瑞峯院という名前は、どこからきていますか。",
      a: "大友宗麟の法名（瑞峯院殿瑞峯宗麟居士）",
      why: "サライ.jpによる。",
    },
    {
      q: "瑞峯院で、国の重要文化財になっている建物は何ですか。",
      a: "表門と本堂",
      why: "建てられたころの建物。",
    },
  ],
  sources: [
    {
      label: "るるぶ&more.「瑞峯院」",
      url: "https://rurubu.jp/andmore/spot/80025991",
    },
    {
      label: "サライ.jp「冬こそ枯山水を深く味わえる、京都の石庭3選」（2020年）",
      url: "https://serai.jp/tour/385616",
    },
  ],
  checkedAt: "2026-12-05",
};
