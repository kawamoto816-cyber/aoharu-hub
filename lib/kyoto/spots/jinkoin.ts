import type { KyotoSpot } from "../types";

// 神光院（放光山神光院。京都市北区西賀茂）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「神光院」（施設）と京都観光Naviの駒札「神光院」で確かめた（2026-12-05）。
// 番地は Navi（神光院町120）と駒札（神光院町5）でちがうので、町名までにする。
// 蓮月尼のいた建物は、資料の言い方（「茶室」「茶所」）にあわせ、「蓮月庵」の名は使わない。
// 病気にかかわる行事は短くふれるだけにする。料金・時間は書かない。

export const JINKOIN: KyotoSpot = {
  id: "jinkoin",
  kind: "tera",
  name: "神光院",
  reading: "じんこういん",
  hitokoto:
    "西賀茂にある真言宗の寺。「西賀茂の弘法さん」とよばれ、空海が自分で刻んだと伝わる弘法大師像を本尊とする。幕末の歌人・大田垣蓮月尼が晩年をすごした。",
  data: [
    [
      "始まり",
      "1217年（建保5）、上賀茂神社の神主・賀茂能久が開いたと伝わる（寺伝）",
    ],
    ["宗派", "真言宗（山号は放光山）"],
    ["本尊", "弘法大師像（空海が42歳のときに自ら刻んだと伝わる）"],
    ["場所", "京都市北区西賀茂神光院町"],
  ],
  image: {
    src: "/media/kyoto/jinkoin.jpg",
    width: 1280,
    height: 961,
    alt: "白いかべのあいだにある瓦屋根の山門と、石だたみの参道",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Jinko-in_Tanritsu_(Kita-ku_Kyoto)_Temple_hdsr_S5_001.jpg",
    },
  },
  official: {
    label: "京都観光Navi「神光院」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=376",
  },
  tour: [
    {
      src: "/media/kyoto/jinkoin-t1.jpg",
      width: 1280,
      height: 961,
      alt: "苔の庭と池にかかる石の橋、そのおくの小さなお堂",
      caption: "境内の池",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Jinko-in_Tanritsu_(Kita-ku_Kyoto)_Pond_hdsr_S5_01.jpg",
      },
    },
    {
      src: "/media/kyoto/jinkoin-t2.jpg",
      width: 1280,
      height: 960,
      alt: "夕ぐれの山門と石だたみの参道",
      caption: "夕ぐれの山門",
      credit: {
        via: "Wikimedia Commons",
        author: "もかめーる",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source: "https://commons.wikimedia.org/wiki/File:Jinkoin_Sanmon.JPG",
      },
    },
  ],
  points: [
    {
      title: "厄除大師",
      body: "京都観光Naviによると、本堂の本尊の弘法大師像は、空海が42歳のときに自ら刻んだと伝わり、「厄除大師」として知られています。",
      kata: ["butsuzo"],
      image: {
        src: "/media/kyoto/jinkoin-p0.jpg",
        width: 1280,
        height: 960,
        alt: "松の木のむこうの、瓦屋根の本堂",
        caption: "本堂",
        credit: {
          via: "Wikimedia Commons",
          author: "もかめーる",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source: "https://commons.wikimedia.org/wiki/File:Jinkoin_Hondo.JPG",
        },
      },
    },
    {
      title: "仏眼曼荼羅図",
      body: "京都観光Naviの駒札によると、寺宝として、重要文化財の仏眼曼荼羅図などがのこっています。",
      kata: ["sakuhin"],
    },
    {
      title: "蓮月尼の茶室",
      body: "京都観光Naviによると、境内には、幕末の歌人・大田垣蓮月尼が晩年をすごした茶室があります。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/jinkoin-p2.jpg",
        width: 1280,
        height: 960,
        alt: "障子のある、瓦屋根の小さな建物",
        caption: "蓮月尼ゆかりの茶室",
        credit: {
          via: "Wikimedia Commons",
          author: "もかめーる",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Jinkoin_Rengetsuan.JPG",
        },
      },
    },
  ],
  stories: [
    {
      title: "名前のもとになったお告げ",
      body: "京都観光Naviによると、寺伝では、上賀茂神社の神主・賀茂能久が神のお告げを受けて寺を建てたといわれ、それが寺の名前の由来になっています。",
    },
    {
      title: "焼けて、明治に再興",
      body: "京都観光Naviの駒札によると、天保年間に建物を焼失しましたが、1878年（明治11）に和田月心によって再興されました。",
    },
    {
      title: "きうり加持",
      body: "京都観光Naviによると、夏には、きゅうりに病気を封じていのる「きうり加持」が行われます。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "鎌倉時代のはじめに始まると伝わる" },
    { key: "文化財", score: 3, why: "重要文化財の仏眼曼荼羅図" },
    { key: "歴史の舞台", score: 3, why: "上賀茂神社の神主が開いたと伝わる" },
    { key: "技", score: 3, why: "空海作と伝わる弘法大師像" },
    { key: "影響", score: 3, why: "「西賀茂の弘法さん」として親しまれる" },
  ],
  compare: [
    {
      id: "kamigamo",
      text: "上賀茂神社の神主・賀茂能久が開いたと伝わるのが神光院です。",
    },
    {
      id: "toji",
      text: "東寺も空海ゆかりの真言宗の寺です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "神光院の通称は？",
      choices: [
        "西賀茂の弘法さん",
        "西賀茂のお地蔵さん",
        "西賀茂の天神さん",
        "西賀茂のお稲荷さん",
      ],
      answer: 0,
      reveal: "「西賀茂の弘法さん」です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "神光院を開いたと伝わるのはだれ？",
      choices: ["賀茂能久", "空海", "足利義政", "桂昌院"],
      answer: 0,
      reveal: "上賀茂神社の神主・賀茂能久です（寺伝）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "境内で晩年をすごした幕末の歌人は？",
      choices: ["大田垣蓮月尼", "紫式部", "清少納言", "小野小町"],
      answer: 0,
      reveal: "大田垣蓮月尼です。",
    },
  ],
  quiz: [
    {
      q: "神光院の本尊は何ですか。",
      a: "弘法大師像（厄除大師）",
      why: "空海が42歳のときに自ら刻んだと伝わる（京都観光Navi）。",
    },
    {
      q: "神光院が明治に再興されたのは何年ですか。",
      a: "1878年（明治11）",
      why: "和田月心による（京都観光Naviの駒札）。",
    },
    {
      q: "神光院の宗派は何ですか。",
      a: "真言宗",
      why: "京都観光Naviによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「神光院」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=376",
    },
    {
      label: "京都観光Navi「神光院」（駒札）",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=26",
    },
  ],
  checkedAt: "2026-12-05",
};
