import type { KyotoSpot } from "../types";

// 東本願寺（真宗本廟）。世界遺産「古都京都の文化財」の17か所には入っていない（西本願寺は入っている）。
// 事実は東本願寺 公式サイト（東本願寺の歴史）、文化遺産オンライン（御影堂・阿弥陀堂）、観光庁 多言語解説文「真宗本廟（東本願寺）／御影堂」で確認（2026-12-03）。
// 御影堂の大きさは資料で数字がちがう（文化庁：桁行63.6m×梁間45.5m、観光庁：正面76m×側面58m）。文化庁の数字を使う。

export const HIGASHIHONGANJI: KyotoSpot = {
  id: "higashihonganji",
  kind: "tera",
  name: "東本願寺",
  reading: "ひがしほんがんじ",
  formal: "真宗本廟（しんしゅうほんびょう）",
  hitokoto:
    "本願寺が東西に分かれてできた、真宗大谷派の本山。親鸞をまつる御影堂は、日本でいちばん広い伝統的な木造建築。",
  data: [
    ["宗派", "真宗大谷派の本山"],
    ["はじまり", "1602年、徳川家康が教如に烏丸六条・七条の土地を寄進"],
    ["御影堂", "1895年に再建。親鸞の木像をまつる。重要文化財（2019年）"],
    ["焼けた回数", "江戸時代に4度"],
    ["場所", "京都市下京区"],
  ],
  image: {
    src: "/media/kyoto/higashihonganji.jpg",
    width: 1280,
    height: 853,
    alt: "東本願寺の境内と、瓦屋根の大きなお堂",
    credit: {
      via: "Wikimedia Commons",
      author: "Smiley.toerist",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Higashi_Hongan-ji_temple_2024_02.jpg",
    },
  },
  official: {
    label: "東本願寺 公式サイト（参拝の案内はこちら）",
    url: "https://www.higashihonganji.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/higashihonganji-t1.jpg",
      width: 1280,
      height: 853,
      alt: "広い境内に立つ、二重の屋根の大きなお堂と1本の木",
      caption: "境内の大きなお堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Smiley.toerist",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Higashi_Hongan-ji_temple_2024_02.jpg",
      },
    },
    {
      src: "/media/kyoto/higashihonganji-t2.jpg",
      width: 1280,
      height: 956,
      alt: "下から見上げた門の軒。白くぬられた木の組み物がならぶ",
      caption: "御影堂門の軒下の木組み",
      credit: {
        via: "Wikimedia Commons",
        author: "Zairon",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kyoto_Higashi_Hongan-ji_Tor_zur_Gr%C3%BCnderhalle_21.jpg",
      },
    },
    {
      src: "/media/kyoto/higashihonganji-t3.jpg",
      width: 1280,
      height: 915,
      alt: "丸みのある屋根をもつ門と、白いへい",
      caption: "阿弥陀堂門",
      credit: {
        via: "Wikimedia Commons",
        author: "Zairon",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kyoto_Higashi_Hongan-ji_Tor_zur_Amidahalle_2.jpg",
      },
    },
  ],
  points: [
    {
      title: "日本一広い木造のお堂",
      body: "御影堂は、桁行63.6メートル、梁間45.5メートル。文化庁は「わが国最大の平面規模をもつ伝統木造建築」と説明しています。3000人が集まれる広さです。",
      kata: ["tatemono"],
    },
    {
      title: "2つのお堂がならぶ",
      body: "親鸞の像をまつる御影堂と、阿弥陀堂が、廊下でつながってならびます（両堂形式）。烏丸通に面した御影堂門は、日本最大級の2階建ての門です。",
      kata: ["tatemono", "butsuzo"],
      image: {
        src: "/media/kyoto/higashihonganji-p1.jpg",
        width: 1280,
        height: 939,
        alt: "2階建ての大きな門。屋根が何重にも重なる",
        caption: "御影堂門",
        credit: {
          via: "Wikimedia Commons",
          author: "Zairon",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Kyoto_Higashi_Hongan-ji_Tor_zur_Gr%C3%BCnderhalle_17.jpg",
        },
      },
    },
    {
      title: "烏丸通に面した本山",
      body: "東本願寺は、烏丸通に面しています。家康が寄進した烏丸六条・七条の土地に、1602年から寺が続いています。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "本願寺が2つになった",
      body: "本願寺の顕如の長男・教如は、父と対立したのち、秀吉の命で隠退し、弟の准如があとをつぎました（いまの西本願寺）。1602年、徳川家康が教如に土地を寄進し、1603年に阿弥陀堂、1604年に御影堂が建てられて、新しい本願寺ができました。",
    },
    {
      title: "4度焼けて、4度建て直した",
      body: "江戸時代、東本願寺は1788年・1823年・1858年の火事と、1864年の禁門の変の戦火で、4度焼けました。いまの御影堂と阿弥陀堂は、1895年に完成したものです。",
    },
    {
      title: "毎朝開く厨子",
      body: "御影堂には、親鸞が自分で彫ったと伝えられる木像がまつられ、その厨子は親鸞の子孫が毎朝開けています。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "1602年創立。いまの両堂は1895年" },
    {
      key: "文化財",
      score: 4,
      why: "御影堂・阿弥陀堂・御影堂門などが重要文化財",
    },
    {
      key: "歴史の舞台",
      score: 4,
      why: "本願寺の東西の分かれ。禁門の変で焼けた",
    },
    { key: "技", score: 5, why: "日本最大の平面規模の伝統木造建築" },
    { key: "影響", score: 5, why: "真宗大谷派の本山" },
  ],
  compare: [
    {
      id: "nishihonganji",
      text: "西本願寺は、もとは同じ本願寺。西は世界遺産で国宝の建物が多く、東は明治に建て直した大きな両堂。2つの本山のちがいを比べましょう。",
    },
    {
      id: "chionin",
      text: "知恩院の御影堂は法然を、東本願寺の御影堂は親鸞をまつります。師と弟子のお堂の大きさを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "御影堂と阿弥陀堂は、何でつながっている？",
      choices: ["橋", "廊下", "石段", "つながっていない"],
      answer: 1,
      reveal: "廊下。2つのお堂がならぶ形を両堂形式といいます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。御影堂にまつられているのはだれの像？",
      choices: ["法然", "親鸞", "蓮如", "徳川家康"],
      answer: 1,
      reveal: "親鸞。自分で彫ったと伝えられる木像です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "いまの御影堂と阿弥陀堂が完成したのは何年？",
      choices: ["1602年", "1788年", "1864年", "1895年"],
      answer: 3,
      reveal: "1895年。江戸時代に4度焼け、そのたびに建て直されました。",
    },
  ],
  quiz: [
    {
      q: "1602年に東本願寺の土地を寄進したのはだれですか。",
      a: "徳川家康",
      why: "教如に、烏丸六条・七条の土地を寄進した。",
    },
    {
      q: "御影堂にまつられているのはだれの像ですか。",
      a: "親鸞",
      why: "親鸞が自分で彫ったと伝えられる木像。",
    },
    {
      q: "いまの御影堂と阿弥陀堂が完成したのは何年ですか。",
      a: "1895年（明治28年）",
      why: "1864年の禁門の変で焼けたあとに建て直した。",
    },
  ],
  sources: [
    {
      label: "東本願寺 公式サイト「東本願寺の歴史」",
      url: "https://www.higashihonganji.or.jp/about/history/",
    },
    {
      label: "文化遺産オンライン「真宗本廟東本願寺 御影堂」",
      url: "https://online.bunka.go.jp/db/heritages/detail/411105",
    },
    {
      label: "文化遺産オンライン「真宗本廟東本願寺 阿弥陀堂」",
      url: "https://online.bunka.go.jp/db/heritages/detail/440716",
    },
    {
      label: "観光庁 多言語解説文データベース「真宗本廟（東本願寺）／御影堂」",
      url: "https://www.mlit.go.jp/tagengo-db/R3-00081.html",
    },
  ],
  checkedAt: "2026-12-03",
};
