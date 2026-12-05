import type { KyotoSpot } from "../types";

// 大田神社（上賀茂神社の境外摂社。京都市北区上賀茂本山）。世界遺産「古都京都の文化財」の17か所には入っていない
// （上賀茂神社は入っている）。
// 事実は、ニッポン旅マガジン「大田神社（大田ノ沢のかきつばた群落）」、京都観光Navi「大田神社」、るるぶ&more.「大田神社のカキツバタ」で確かめた（2026-12-05）。
// 上賀茂神社からの距離は資料で約500m・約800mとちがうので書かない。藤原俊成の歌は、歌そのものは書かず「歌によまれた」とだけ書く。
// 創建の年は資料にないので書かない。料金・時間は書かない。

export const OTAJINJA: KyotoSpot = {
  id: "otajinja",
  kind: "jinja",
  name: "大田神社",
  reading: "おおたじんじゃ",
  hitokoto:
    "上賀茂神社の摂社（本社とつながりの深い神社）。天鈿女命をまつる。境内の「大田ノ沢」には、国の天然記念物のカキツバタの群落があり、5月上旬に紫の花がさく。",
  data: [
    ["まつる神", "天鈿女命（あめのうずめのみこと）"],
    ["天然記念物", "大田ノ沢のかきつばた群落（国）"],
    ["見ごろ", "5月上旬"],
    ["場所", "京都市北区上賀茂本山"],
  ],
  image: {
    src: "/media/kyoto/otajinja.jpg",
    width: 1280,
    height: 851,
    alt: "石段の先にある、木々にかこまれた拝殿",
    credit: {
      via: "Wikimedia Commons",
      author: "Saigen Jiro",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Ota-jinja_(Kyoto)_haiden.JPG",
    },
  },
  official: {
    label: "京都観光Navi「大田神社」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=243",
  },
  tour: [
    {
      src: "/media/kyoto/otajinja-t1.jpg",
      width: 1280,
      height: 851,
      alt: "緑の中に立つ朱色の鳥居",
      caption: "鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "Saigen Jiro",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Ota-jinja_(Kyoto)_torii.JPG",
      },
    },
    {
      src: "/media/kyoto/otajinja-t2.jpg",
      width: 1280,
      height: 961,
      alt: "鳥居の向こうに続く道と灯籠",
      caption: "参道",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Ota-jinja_(Kita-ku_Kyoto)_Kamo-jinja_Shikinaisha_hdsr_S5_10.jpg",
      },
    },
  ],
  points: [
    {
      title: "大田ノ沢のカキツバタ",
      body: "ニッポン旅マガジンとるるぶ&more.によると、大田ノ沢には約2万5000株の野生のカキツバタが育ち、国の天然記念物です。京都観光Naviによると、5月上旬の花のころには、お参りの人や花を見る人でにぎわいます。",
      kata: ["ricchi"],
      image: {
        src: "/media/kyoto/otajinja-p0.jpg",
        width: 240,
        height: 320,
        alt: "一面にさく、紫の花",
        caption: "大田ノ沢のカキツバタ",
        credit: {
          via: "Wikimedia Commons",
          author: "もかめーる",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Ota-jinja_Kakitsubata.jpg",
        },
      },
    },
    {
      title: "平安時代からの名所",
      body: "京都観光Naviによると、大田の沢のカキツバタは、藤原俊成の歌にもよまれ、平安時代にはすでに有名でした。",
      kata: ["sakuhin"],
    },
    {
      title: "江戸時代の本殿と拝殿",
      body: "ニッポン旅マガジンによると、いまの本殿と拝殿は1628年（寛永5年）に建てられたものです。平安時代にまとめられた『延喜式』の神名帳にものっている古い神社（式内社）です。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/otajinja-p2.jpg",
        width: 1280,
        height: 851,
        alt: "朱色の垣にかこまれた本殿",
        caption: "本殿",
        credit: {
          via: "Wikimedia Commons",
          author: "Saigen Jiro",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Ota-jinja_(Kyoto)_honden.JPG",
        },
      },
    },
  ],
  stories: [
    {
      title: "芸能の神さま",
      body: "るるぶ&more.によると、大田神社は芸能・長寿の神さまとして信仰を集めています。",
    },
    {
      title: "葵祭のころにさく",
      body: "ニッポン旅マガジンによると、カキツバタは、上賀茂神社の「賀茂祭」（葵祭）のころに合わせるように、5月上旬から中旬に花を開きます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "『延喜式』にのる式内社" },
    { key: "文化財", score: 4, why: "国の天然記念物のカキツバタ群落" },
    { key: "歴史の舞台", score: 3, why: "上賀茂神社の摂社" },
    { key: "技", score: 3, why: "1628年の本殿と拝殿" },
    { key: "影響", score: 4, why: "平安時代から歌によまれたカキツバタの名所" },
  ],
  compare: [
    {
      id: "kamigamo",
      text: "大田神社は上賀茂神社の摂社です。本社と比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "大田ノ沢にさく、国の天然記念物の花は？",
      choices: ["カキツバタ", "ハス", "アジサイ", "ハナショウブ"],
      answer: 0,
      reveal: "カキツバタ。約2万5000株の野生の群落です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "大田神社がまつる神さまは？",
      choices: ["天鈿女命", "大国主命", "素戔嗚尊", "少彦名命"],
      answer: 0,
      reveal: "天鈿女命（あめのうずめのみこと）です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "大田神社は、どの神社の摂社？",
      choices: ["上賀茂神社", "下鴨神社", "八坂神社", "伏見稲荷大社"],
      answer: 0,
      reveal: "上賀茂神社（賀茂別雷神社）です。",
    },
  ],
  quiz: [
    {
      q: "大田の沢のカキツバタを歌によんだ平安時代の歌人はだれですか。",
      a: "藤原俊成",
      why: "京都観光Naviによる。",
    },
    {
      q: "カキツバタの見ごろは、いつごろですか。",
      a: "5月上旬",
      why: "葵祭のころ。",
    },
    {
      q: "いまの本殿と拝殿は、何年に建てられましたか。",
      a: "1628年（寛永5年）",
      why: "ニッポン旅マガジンによる。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「大田神社（大田ノ沢のかきつばた群落）」",
      url: "https://tabi-mag.jp/ky0577/",
    },
    {
      label: "京都観光Navi「大田神社」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=243",
    },
    {
      label: "るるぶ&more.「大田神社のカキツバタ」",
      url: "https://rurubu.jp/andmore/spot/80025981",
    },
  ],
  checkedAt: "2026-12-05",
};
