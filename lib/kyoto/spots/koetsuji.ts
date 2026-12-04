import type { KyotoSpot } from "../types";

// 光悦寺（京都市北区鷹峯光悦町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、ニッポン旅マガジン、ジョルダン「光悦寺」、JAANUS（日本の建築・美術の用語集、コロンビア大学）「光悦寺垣」で確かめた（2026-12-04）。
// 公式サイトと、京都市・京都府などの公的な解説は見つからなかった。official は旅マガジンにして、そのことをラベルに書く。
// 光悦の草庵の名は、旅マガジンが「太虚庵」、ジョルダンが「大虚庵」。茶室の名は旅マガジンの「太虚庵」にそろえ、字のちがいを注に書く。
// 茶室は7つあるが、名前が確かめられた4つだけ書く。いまの茶室は大正時代より後の建物（旅マガジン）。
// 光悦の墓、漆芸は、読めた資料にないので書かない。拝観料・時間は書かない。

export const KOETSUJI: KyotoSpot = {
  id: "koetsuji",
  kind: "tera",
  name: "光悦寺",
  reading: "こうえつじ",
  hitokoto:
    "江戸時代のはじめ、書や焼き物の名人・本阿弥光悦が、一族や職人たちとくらした「芸術の村」のあと。竹を斜めに組んだ「光悦垣」と、鷹峯の山々のながめで知られる。",
  data: [
    ["宗派", "日蓮宗"],
    [
      "始まり",
      "1615年（元和元年）、本阿弥光悦が徳川家康からこの地をあたえられ、草庵と法華題目堂を建てた。光悦が亡くなったあと寺になった",
    ],
    ["見どころ", "光悦垣（臥牛垣）、7つの茶室、鷹峯三山のながめ"],
    ["場所", "京都市北区鷹峯光悦町。市バス「鷹峯源光庵前」から歩いてすぐ"],
  ],
  image: {
    src: "/media/kyoto/koetsuji.jpg",
    width: 1280,
    height: 960,
    alt: "苔の庭をゆるやかに曲がっていく竹垣。うしろに木の多い山",
    credit: {
      via: "Wikimedia Commons",
      author: "＋－",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E5%85%89%E6%82%A6%E5%9E%A3.jpg",
    },
  },
  official: {
    label: "ニッポン旅マガジン「光悦寺」（公式サイトは確かめられませんでした）",
    url: "https://tabi-mag.jp/ky0281/",
  },
  tour: [
    {
      src: "/media/kyoto/koetsuji-t1.jpg",
      width: 1280,
      height: 853,
      alt: "開いた木の門の向こうに、石だたみの参道と木々",
      caption: "門から参道へ",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:K%C5%8Detsuji_Kyoto_HDSR_IMG_3071.jpg",
      },
    },
    {
      src: "/media/kyoto/koetsuji-t2.jpg",
      width: 1280,
      height: 566,
      alt: "苔の上の竹垣と、その奥の小さな茶室",
      caption: "竹垣と茶室",
      credit: {
        via: "Wikimedia Commons",
        author: "Fg2",
        license: "Public domain",
        source:
          "https://commons.wikimedia.org/wiki/File:Koetsuji-Fence-Teahouse.jpg",
      },
    },
  ],
  points: [
    {
      title: "光悦垣（臥牛垣）",
      body: "割った竹を斜めに組んで、ひし形の目にした竹垣です。JAANUS によると、光悦寺の垣は、北の端で高さ2メートルほど、そこから南へ18メートルほどかけて、ゆるやかに地面まで下がっていきます。牛がねそべったような形から「臥牛垣」ともよばれます。",
      kata: ["niwa", "sakuhin"],
      image: {
        src: "/media/kyoto/koetsuji-p0.jpg",
        width: 1280,
        height: 960,
        alt: "割った竹を斜めに組んで、ひし形の目にした竹垣",
        caption: "光悦垣（臥牛垣）",
        credit: {
          via: "Wikimedia Commons",
          author: "松田丹後",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E5%85%89%E6%82%A6%E5%9E%A3%EF%BC%88%E5%85%89%E6%82%A6%E5%AF%BA%EF%BC%89.jpg",
        },
      },
    },
    {
      title: "7つの茶室",
      body: "境内には7つの茶室があり、そのうち太虚庵・三巴亭・了寂軒・本阿弥庵などが知られています。太虚庵は、光悦が亡くなった場所にちなむ茶室です。旅マガジンによると、いまの茶室は大正時代より後に建てられたものです。",
      kata: ["tatemono"],
    },
    {
      title: "鷹峯三山のながめ",
      body: "庭からは、鷹ヶ峰・鷲ヶ峰・天ヶ峰の「鷹峯三山」がながめられます。",
      kata: ["ricchi"],
    },
    {
      title: "紅葉の参道",
      body: "門から本堂へつづく参道は、秋の紅葉で知られます。ジョルダンは、霜の具合によって、色づきはじめの「薄もみじ」もよいと紹介しています。",
      kata: ["niwa", "kurashi"],
    },
  ],
  stories: [
    {
      title: "家康からもらった土地",
      body: "1615年、本阿弥光悦は、徳川家康から鷹峯の土地をあたえられました。光悦は草庵と、お題目をとなえるお堂（法華題目堂）を建て、一族や職人たちとうつりすみました。旅マガジンは、ここを「光悦村」、芸術の里とよんでいます。",
    },
    {
      title: "何でもできた光悦",
      body: "本阿弥家は、刀の目ききを家の仕事にしていました。光悦は書や焼き物、絵や庭づくりにもすぐれ、書では「寛永の三筆」のひとりに数えられます。",
    },
    {
      title: "草庵から寺へ",
      body: "光悦は80歳で亡くなり、そのあと、草庵は日蓮宗の寺になりました。本阿弥家は法華経を深く信じていて、光悦寺は一族の菩提寺になりました。草庵の名は、資料によって「太虚庵」とも「大虚庵」とも書かれます。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "1615年の光悦の草庵から" },
    { key: "文化財", score: 2, why: "国宝・重要文化財の建物はない" },
    { key: "歴史の舞台", score: 4, why: "本阿弥光悦の「芸術の村」" },
    { key: "技", score: 4, why: "光悦垣（臥牛垣）の竹の組み方" },
    { key: "影響", score: 4, why: "「光悦垣」は竹垣の型の名前になった" },
  ],
  compare: [
    {
      id: "genkoan",
      text: "源光庵も光悦寺も、鷹峯にある寺です。歩いてすぐの2つの寺の、庭とながめを比べましょう。",
    },
    {
      id: "shisendo",
      text: "詩仙堂も光悦寺も、江戸時代のはじめの文化人がくらした場所です。2人の暮らし方と庭を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "竹垣「光悦垣」を見つけよう。竹はどう組まれている？",
      choices: [
        "斜めに組んで、ひし形の目",
        "まっすぐ縦にならべただけ",
        "横に積み重ねている",
        "竹ではなく木の板",
      ],
      answer: 0,
      reveal: "割った竹を斜めに組んだ、ひし形の目の竹垣です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "光悦垣の高さを、はしからはしまで見よう。どうなっている？",
      choices: [
        "片方が高く、だんだん低くなる",
        "どこも同じ高さ",
        "まん中がいちばん高い",
        "ずっと地面にふせている",
      ],
      answer: 0,
      reveal:
        "北の端で2メートルほど、南へゆるやかに下がります。牛がねそべった形から「臥牛垣」。",
    },
    {
      id: "m3",
      kind: "find",
      task: "庭から山を見よう。ここからながめられる3つの山をまとめて何とよぶ？",
      choices: ["鷹峯三山", "東山三十六峰", "比叡山", "大文字山"],
      answer: 0,
      reveal: "鷹ヶ峰・鷲ヶ峰・天ヶ峰の「鷹峯三山」です。",
    },
  ],
  quiz: [
    {
      q: "光悦寺のもとになった「芸術の村」をつくったのはだれですか。",
      a: "本阿弥光悦",
      why: "1615年、徳川家康からこの地をあたえられた。",
    },
    {
      q: "光悦寺の竹垣は、牛がねそべった形から何とよばれますか。",
      a: "臥牛垣（光悦垣）",
      why: "割った竹を斜めに組んだ、ひし形の目の垣。",
    },
    {
      q: "本阿弥光悦は、書では何に数えられていますか。",
      a: "寛永の三筆",
      why: "書・焼き物・絵・庭づくりにもすぐれた。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「光悦寺」",
      url: "https://tabi-mag.jp/ky0281/",
    },
    {
      label: "ジョルダン「光悦寺」",
      url: "https://sp.jorudan.co.jp/leaf/spot_J0301.html",
    },
    {
      label: "JAANUS「光悦寺垣」（コロンビア大学）",
      url: "https://projects.mcah.columbia.edu/jaanus/node/2872",
    },
  ],
  checkedAt: "2026-12-04",
};
