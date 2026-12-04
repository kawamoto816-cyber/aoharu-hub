import type { KyotoSpot } from "../types";

// 醍醐寺。事実は醍醐寺の公式サイト（醍醐寺略縁起・寺宝と文化財・上醍醐・醍醐の花見の特集）で確認（2026-12-03）。画像は Wikimedia Commons（作者・ライセンスは image.credit）。

export const DAIGOJI: KyotoSpot = {
  id: "daigoji",
  kind: "tera",
  name: "醍醐寺",
  reading: "だいごじ",
  hitokoto:
    "山の上の湧き水からはじまり、山のふもとまで広がった寺。京都府でいちばん古い木造の建物、五重塔が建つ。",
  data: [
    ["はじまり", "貞観16年（874年）、聖宝（理源大師）が上醍醐の山上に開く"],
    ["寺のつくり", "山の上の上醍醐と、ふもとの下醍醐"],
    ["五重塔", "天暦5年（951年）完成。国宝"],
    [
      "寺宝",
      "国宝 75,522点、重要文化財 425点（寺の発表）。指定されていないものもふくめ約15万点",
    ],
    ["世界遺産", "古都京都の文化財（1994年登録）"],
    ["場所", "京都市伏見区"],
  ],
  image: {
    src: "/media/kyoto/daigoji.jpg",
    width: 1280,
    height: 956,
    alt: "緑の木々のあいだに立つ、五重塔の上の部分と相輪",
    credit: {
      via: "Wikimedia Commons",
      author: "Zairon",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Kyoto_Daigo-ji_Pagode_08.jpg",
    },
  },
  official: {
    label: "醍醐寺 公式サイト（拝観の案内はこちら）",
    url: "https://www.daigoji.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/daigoji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "木々の間の参道の先に立つ仁王門",
      caption: "仁王門",
      credit: {
        via: "Wikimedia Commons",
        author: "Shigeru-a24",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source: "https://commons.wikimedia.org/wiki/File:Daigoji_Nioumon.JPG",
      },
    },
    {
      src: "/media/kyoto/daigoji-t2.jpg",
      width: 1280,
      height: 853,
      alt: "大きな屋根の金堂を正面から見たところ",
      caption: "金堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Suicasmo",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Golden_Hall,_Daigoji_20161116-2.jpg",
      },
    },
    {
      src: "/media/kyoto/daigoji-t3.jpg",
      width: 1280,
      height: 956,
      alt: "木々の間から見える五重塔の上の部分",
      caption: "木々ごしの五重塔",
      credit: {
        via: "Wikimedia Commons",
        author: "Zairon",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kyoto_Daigo-ji_Pagode_08.jpg",
      },
    },
    {
      src: "/media/kyoto/daigoji-t4.jpg",
      width: 1280,
      height: 960,
      alt: "池のほとりの朱色の小さなお堂と、朱色の橋",
      caption: "弁天堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Motokoka",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Bentendo_Hall,_Daigo-ji.jpg",
      },
    },
  ],
  points: [
    {
      title: "山の上の湧き水",
      body: "寺のはじまりは、上醍醐の山上にわく「醍醐水」です。聖宝がこの水を得て小さなお堂を建てたのが、874年の開創とされています。水はいまも飲むことができます。",
      kata: ["ricchi"],
    },
    {
      title: "京都府でいちばん古い木造建築",
      body: "五重塔は、醍醐天皇の冥福を祈るために朱雀天皇が建てはじめ、村上天皇の951年に完成しました。応仁・文明の乱で下醍醐の建物が焼けたときも残りました。寺は京都府でもっとも古い木造の建物と説明しています。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/daigoji-p1.jpg",
        width: 1280,
        height: 979,
        alt: "五重塔を下から見上げたところ。軒の下の組物が見える",
        caption: "五重塔",
        credit: {
          via: "Wikimedia Commons",
          author: "Zairon",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Kyoto_Daigo-ji_Pagode_10.jpg",
        },
      },
    },
    {
      title: "宝物館の作品",
      body: "寺宝は霊宝館で季節ごとに入れかえて公開しています。俵屋宗達の「舞楽図」など、宗達の作品も3点あります。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "3代の天皇が支えた寺",
      body: "醍醐・朱雀・村上の3代の天皇が寺を支えました。山の上の上醍醐が先にととのい、そのあと山のふもとの下醍醐に釈迦堂（926年）や五重塔（951年）が建てられました。",
    },
    {
      title: "醍醐の花見",
      body: "慶長3年（1598年）3月15日、豊臣秀吉が醍醐寺で花見を開きました。桜の馬場の道には、近畿や吉野から移した700本の桜が植えられたと寺は伝えています。秀吉、秀頼、前田利家が詠んだ歌の短冊は、いまも寺に残っています。",
    },
    {
      title: "花見の5か月後",
      body: "秀吉は花見の5か月後の7月に病気になり、8月18日に亡くなりました。死はしばらく伏せられていました。花見は、秀吉の最後の大きな催しになりました。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "874年開創。五重塔は951年完成" },
    {
      key: "文化財",
      score: 5,
      why: "五重塔・薬師堂など国宝の建物と、約15万点の寺宝",
    },
    { key: "歴史の舞台", score: 4, why: "豊臣秀吉の醍醐の花見" },
    { key: "技", score: 5, why: "千年以上立ちつづける五重塔" },
    { key: "影響", score: 4, why: "3代の天皇が支えた寺" },
  ],
  compare: [
    {
      id: "kiyomizudera",
      text: "火事のたびに建て直してきた清水寺と、戦乱をくぐりぬけて平安時代の塔が残った醍醐寺。建物の残り方を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "五重塔の案内板をさがそう。塔ができたのは何年？",
      choices: ["794年", "951年", "1192年", "1598年"],
      answer: 1,
      reveal: "951年。京都府でいちばん古い木造建築です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内で「醍醐の花見」をさがそう。1598年に花見を開いたのは？",
      choices: ["豊臣秀吉", "織田信長", "徳川家康", "足利義満"],
      answer: 0,
      reveal: "豊臣秀吉です。桜の馬場に700本の桜が植えられたと伝わります。",
    },
    {
      id: "m3",
      kind: "read",
      task: "寺のはじまりになった、山の上の湧き水の名前を案内でさがそう。",
      choices: ["醍醐水", "音羽の水", "亀の井", "御香水"],
      answer: 0,
      reveal: "醍醐水です。上醍醐の山上にわいています。",
    },
  ],
  quiz: [
    {
      q: "五重塔ができたのは何年ですか。案内板でさがしてみましょう。",
      a: "951年（天暦5年）",
      why: "京都府でいちばん古い木造の建物とされる。",
    },
    {
      q: "寺のはじまりになった、山の上の湧き水の名前は何ですか。",
      a: "醍醐水",
      why: "いまも飲むことができる。",
    },
    {
      q: "1598年に、この寺で大きな花見を開いたのはだれですか。",
      a: "豊臣秀吉",
      why: "慶長3年3月15日。その年の8月に亡くなった。",
    },
  ],
  sources: [
    {
      label: "醍醐寺 公式サイト「醍醐寺略縁起」",
      url: "https://www.daigoji.or.jp/history/history_engi.html",
    },
    {
      label: "醍醐寺 公式サイト「醍醐寺の寺宝・文化財」",
      url: "https://www.daigoji.or.jp/cultural_asset/",
    },
    {
      label: "醍醐寺 公式サイト「上醍醐」",
      url: "https://www.daigoji.or.jp/grounds/kamidaigo.html",
    },
    {
      label: "醍醐寺 文化財アーカイブス「醍醐の花見 －豊臣秀吉と義演准后」",
      url: "https://www.daigoji.or.jp/archives/special_article/index.html",
    },
  ],
  checkedAt: "2026-12-03",
};
