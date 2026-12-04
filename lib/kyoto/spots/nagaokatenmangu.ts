import type { KyotoSpot } from "../types";

// 長岡天満宮（京都府長岡京市天神）。世界遺産「古都京都の文化財」の17か所には入っていない。京都市の外（長岡京市）。
// 事実は、観光庁の多言語解説文データベース「長岡天満宮」（日本語・英語）と、ニッポン旅マガジンで確かめた（2026-12-04）。
// 公式サイトの URL は確かめられなかったので、official は観光庁の多言語解説文。
// 道真といっしょに過ごした相手は、観光庁が「友人」、旅マガジンが在原業平。旅マガジンの書き方だとわかるように書く。
// 三人の家来の話、「見返り天神」の名、道真の所領だったことは旅マガジンだけ。そのことがわかる書き方にする。
// キリシマツツジの「樹齢170年以上」は観光庁の「と言われている」のまま。天然記念物の指定、池のほとりの料亭の名前、八条ヶ池をつくった人は、読めた資料にないので書かない。
// 本殿を設計した人（伊東忠太）は旅マガジンだけにあり、どの時点の設計かがはっきりしないので書かない。拝観料・時間は書かない。

export const NAGAOKATENMANGU: KyotoSpot = {
  id: "nagaokatenmangu",
  kind: "jinja",
  name: "長岡天満宮",
  reading: "ながおかてんまんぐう",
  hitokoto:
    "菅原道真が、大宰府へ向かうとき名残をおしんだと伝わる地の神社。池の中をまっすぐ通る参道と、春に真っ赤にさくキリシマツツジで知られる。",
  data: [
    ["まつる神", "菅原道真（学問の神さま「天神さま」）"],
    ["八条ヶ池", "1638年（寛永15年）、田畑に水を引くためにつくられた池"],
    ["本殿", "1941年（昭和16年）、平安神宮からうつされた。京都府の有形文化財"],
    ["花", "キリシマツツジ（4月下旬）、梅（3月はじめごろ）"],
    ["場所", "京都府長岡京市天神。阪急「長岡天神」駅から歩いて約5分"],
  ],
  image: {
    src: "/media/kyoto/nagaokatenmangu.jpg",
    width: 1280,
    height: 960,
    alt: "広い池のほとりに真っ赤なツツジが咲き、奥に木々と小さなお堂",
    credit: {
      via: "Wikimedia Commons",
      author: "hajime",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E9%95%B7%E5%B2%A1%E5%A4%A9%E6%BA%80%E5%AE%AE_-_panoramio.jpg",
    },
  },
  official: {
    label: "観光庁 多言語解説文データベース「長岡天満宮」",
    url: "https://www.mlit.go.jp/tagengo-db/en/R5-00176.html",
  },
  points: [
    {
      title: "池の中を通る参道",
      body: "一の鳥居から本殿へ向かう参道は、八条ヶ池のまん中の堤（中堤）の上をまっすぐ通ります。八条ヶ池は1638年に、田畑に水を引くためにつくられました。旅マガジンによると、まわりは約1キロで、石の太鼓橋は加賀の前田家がおさめたものです。",
      kata: ["ricchi", "niwa"],
      image: {
        src: "/media/kyoto/nagaokatenmangu-p0.jpg",
        width: 1280,
        height: 960,
        alt: "木の柵の向こうに広がる池と、岸の桜の木",
        caption: "八条ヶ池",
        credit: {
          via: "Wikimedia Commons",
          author: "Toshiyuki IMAI",
          license: "CC BY-SA 2.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E9%95%B7%E5%B2%A1%E5%A4%A9%E6%BA%80%E5%AE%AE%E5%85%AB%E6%9D%A1%E3%83%B6%E6%B1%A0_Feb_1,_2014.jpg",
        },
      },
    },
    {
      title: "真っ赤なキリシマツツジ",
      body: "4月下旬、参道の両側でキリシマツツジが真っ赤にさきます。観光庁の解説によると、高さ2.5メートルになるものもあり、樹齢は170年をこえると言われています。",
      kata: ["niwa", "kurashi"],
      image: {
        src: "/media/kyoto/nagaokatenmangu-p1.jpg",
        width: 1280,
        height: 960,
        alt: "まっすぐな参道の両側をうめる真っ赤なツツジと、献灯のちょうちん",
        caption: "キリシマツツジの参道（つつじまつり）",
        credit: {
          via: "Wikimedia Commons",
          author: "Taekotukide",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E9%95%B7%E5%B2%A1%E5%A4%A9%E6%BA%80%E5%AE%AE%E3%81%A4%E3%81%A4%E3%81%98%E7%A5%AD%E3%82%8A%EF%BC%92.JPG",
        },
      },
    },
    {
      title: "平安神宮から来た本殿",
      body: "朱色の本殿は、1941年に京都市の平安神宮からうつされたもので、京都府の有形文化財です。本殿の前には、道真が好んだとされる梅の木と、天神さまのお使いとされる牛の石像があります。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/nagaokatenmangu-p2.jpg",
        width: 1280,
        height: 818,
        alt: "朱色の柱と黒い屋根の社殿と、手前の石だたみ",
        caption: "社殿",
        credit: {
          via: "Wikimedia Commons",
          author: "PlusMinus",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source: "https://commons.wikimedia.org/wiki/File:NagaokaTenmangu.jpg",
        },
      },
    },
    {
      title: "300本の梅",
      body: "本殿の左の道をすすんだ先に、約300本の梅の林があります。3月はじめごろにさき、ベンチにすわってながめられます。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "名残をおしんだ道真",
      body: "観光庁の解説によると、菅原道真は大宰府へ流されるとちゅう、友人とすごしたことのあるこの地に立ち寄り、「わが魂、長くこの地にとどまるべし」と名残をおしんだと伝わります。旅マガジンは、在原業平らと詩歌や音楽を楽しんだ地と紹介し、都をふりかえったことから「見返り天神」ともよばれるとしています。",
    },
    {
      title: "家来たちがまつった",
      body: "旅マガジンによると、道真が大宰府で亡くなったあと、大宰府までついていった3人の家来が、道真が自分できざんだ木像をこの地にまつったのが始まりとされます。",
    },
    {
      title: "受験生の神さま",
      body: "道真は学問の神さま「天神さま」としてまつられ、試験の前には、多くの受験生がおまいりに来ます。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "道真ゆかりの地。八条ヶ池は1638年" },
    { key: "文化財", score: 3, why: "本殿は京都府の有形文化財" },
    { key: "歴史の舞台", score: 4, why: "菅原道真が名残をおしんだと伝わる地" },
    { key: "技", score: 3, why: "池の中を通る参道と太鼓橋" },
    { key: "影響", score: 4, why: "樹齢170年以上と言われるキリシマツツジ" },
  ],
  compare: [
    {
      id: "kitanotenmangu",
      text: "北野天満宮も長岡天満宮も、菅原道真をまつる神社です。それぞれの道真ゆかりの話を比べましょう。",
    },
    {
      id: "heianjingu",
      text: "長岡天満宮の本殿は、平安神宮からうつされたものです。2つの社殿の色や形を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "参道を歩こう。参道は何の上を通っている？",
      choices: ["池の中の堤", "山の尾根", "川の橋", "トンネル"],
      answer: 0,
      reveal: "八条ヶ池のまん中の堤（中堤）の上を通っています。",
    },
    {
      id: "m2",
      kind: "find",
      task: "本殿の近くの石像を見つけよう。何の動物？",
      choices: ["牛", "鹿", "いのしし", "キツネ"],
      answer: 0,
      reveal: "天神さまのお使いとされる牛の石像です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "説明の札を読もう。本殿は、どこからうつされた？",
      choices: ["平安神宮", "北野天満宮", "京都御所", "二条城"],
      answer: 0,
      reveal: "1941年に平安神宮からうつされました。",
    },
  ],
  quiz: [
    {
      q: "長岡天満宮にまつられているのはだれですか。",
      a: "菅原道真",
      why: "学問の神さま「天神さま」。",
    },
    {
      q: "長岡天満宮の参道が通る池の名前は何ですか。",
      a: "八条ヶ池",
      why: "1638年に、田畑に水を引くためにつくられた。",
    },
    {
      q: "4月下旬に参道の両側で真っ赤にさく花は何ですか。",
      a: "キリシマツツジ",
      why: "樹齢170年をこえると言われる木もある。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「長岡天満宮」",
      url: "https://www.mlit.go.jp/tagengo-db/en/R5-00176.html",
    },
    {
      label: "ニッポン旅マガジン「長岡天満宮」",
      url: "https://tabi-mag.jp/ky0344/",
    },
  ],
  checkedAt: "2026-12-04",
};
