import type { KyotoSpot } from "../types";

// 西芳寺（苔寺）。事実は観光庁の地域観光資源の多言語解説文データベース（西芳寺の庭園・苔について）で確認（2026-12-03）。拝観の方法は公式の案内へ。画像は Wikimedia Commons（作者・ライセンスは image.credit）。
// 解説文の英語版と日本語版で「最古の石庭」がどちらの段かが食いちがうので、「最古」の話は書かない。

export const SAIHOJI: KyotoSpot = {
  id: "saihoji",
  kind: "tera",
  name: "苔寺",
  reading: "こけでら",
  formal: "西芳寺（さいほうじ）",
  hitokoto:
    "120種類をこえる苔が庭をおおう寺。夢窓疎石が整えた庭は、上と下の2段に分かれている。",
  data: [
    ["正式な名前", "西芳寺（「苔寺」は通称）"],
    ["庭", "1339年に夢窓疎石が設計。史跡・特別名勝"],
    ["苔", "120種類をこえる"],
    ["世界遺産", "古都京都の文化財（1994年登録）"],
    ["場所", "京都市西京区"],
  ],
  image: {
    src: "/media/kyoto/saihoji.jpg",
    width: 1280,
    height: 983,
    alt: "地面一面をおおう緑の苔と木々。奥に屋根のついた門と土塀",
    credit: {
      via: "Wikimedia Commons",
      author: "Michael Coghlan from Adelaide, Australia",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Moss_Carpet_(53434323828).jpg",
    },
  },
  official: {
    label:
      "観光庁 多言語解説文データベース「西芳寺の庭園」（拝観の方法は寺の公式の案内で確かめてください）",
    url: "https://www.mlit.go.jp/tagengo-db/en/R1-00438.html",
  },
  points: [
    {
      title: "上と下の2つの庭",
      body: "庭は2段に分かれています。下の段は黄金池を中心に歩いて回る池泉回遊式の庭、上の段は石で景色を表す枯山水の庭です。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/saihoji-p0.jpg",
        width: 1280,
        height: 960,
        alt: "池のほとりの苔におおわれた地面と、まっすぐ立つ木々",
        caption: "池と苔の庭",
        credit: {
          via: "Wikimedia Commons",
          author: "Yanajin33",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Saih%C3%B4-ji_Temple_-_Garden2.jpg",
        },
      },
    },
    {
      title: "苔は、はじめからではない",
      body: "苔は、はじめから庭をおおっていたわけではありません。とくに江戸時代に寺があれていたあいだに、少しずつ広がったとされます。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/saihoji-p1.jpg",
        width: 1280,
        height: 850,
        alt: "木もれ日がさす、一面の苔",
        caption: "庭をおおう苔",
        credit: {
          via: "Wikimedia Commons",
          author: "Bryan Ledgard",
          license: "CC BY 2.0",
          licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Saihoji_Temple_moss_gardens,_Kyoto_(6289621641).jpg",
        },
      },
    },
    {
      title: "島が高くなった理由（1つの説）",
      body: "夢窓疎石が庭を直したころ、黄金池の島は水面とほぼ同じ高さだったと寺の記録にあります。洪水のたびに池をさらった泥を島に積み、そこに苔が生えた、という説があります。",
      kata: ["niwa", "ricchi"],
    },
  ],
  stories: [
    {
      title: "「苔寺」は通称",
      body: "正式な名前は西芳寺です。120種類をこえる苔が庭をおおっていることから、「苔寺」とよばれるようになりました。",
    },
    {
      title: "同じ人が作った庭",
      body: "西芳寺の庭を設計した夢窓疎石は、天龍寺の曹源池庭園も作りました。同じ人の庭を2つ見くらべられます。",
    },
    {
      title: "楼閣のお手本の1つ",
      body: "銀閣寺は、自分の観音殿（銀閣）を、鹿苑寺の舎利殿（金閣）と西芳寺の瑠璃殿につづく楼閣と説明しています。西芳寺にかつてあった瑠璃殿は、楼閣の流れの中に名前が残っています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1339年に夢窓疎石が庭を設計" },
    { key: "文化財", score: 5, why: "庭が史跡・特別名勝" },
    { key: "歴史の舞台", score: 3, why: "夢窓疎石が整えた寺" },
    { key: "技", score: 5, why: "池泉回遊式と枯山水の2段の庭" },
    {
      key: "影響",
      score: 4,
      why: "銀閣寺が楼閣の流れに名前をあげる瑠璃殿があった",
    },
  ],
  compare: [
    {
      id: "tenryuji",
      text: "同じ夢窓疎石の天龍寺の庭と比べましょう。",
    },
    {
      id: "ginkakuji",
      text: "銀閣寺は、西芳寺の瑠璃殿につづく楼閣として観音殿を説明しています。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "庭の案内で、下の段の庭の中心にある池の名前を確かめよう。",
      choices: ["黄金池", "鏡湖池", "曹源池", "阿字池"],
      answer: 0,
      reveal: "黄金池です。歩いて回る池泉回遊式の庭の中心。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。庭をおおう苔は、何種類ぐらい？",
      choices: ["約10種類", "約50種類", "120種類をこえる", "1000種類をこえる"],
      answer: 2,
      reveal: "120種類をこえます。「苔寺」とよばれる理由です。",
    },
    {
      id: "m3",
      kind: "find",
      task: "上の段の庭を見よう。どんな庭？",
      choices: ["石で景色を表す枯山水", "花の庭", "砂浜の庭", "田んぼの庭"],
      answer: 0,
      reveal: "枯山水です。下の段の池の庭と見くらべられます。",
    },
  ],
  quiz: [
    {
      q: "下の段の庭の中心にある池の名前は何ですか。",
      a: "黄金池",
      why: "池のまわりを歩いて回る池泉回遊式の庭。",
    },
    {
      q: "庭をおおう苔は、何種類ぐらいありますか。",
      a: "120種類をこえる",
      why: "このことから「苔寺」とよばれる。",
    },
    {
      q: "上の段の庭は、どんな庭ですか。",
      a: "枯山水（石で景色を表す庭）",
      why: "下の段の池泉回遊式の庭と、つくりがちがう。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「Saihoji's Gardens」",
      url: "https://www.mlit.go.jp/tagengo-db/en/R1-00438.html",
    },
    {
      label: "観光庁 多言語解説文データベース「苔について」",
      url: "https://www.mlit.go.jp/tagengo-db/R1-00439.html",
    },
    {
      label: "相国寺 公式サイト「銀閣寺 境内案内」（瑠璃殿の記述）",
      url: "https://www.shokoku-ji.jp/ginkakuji/guide/",
    },
  ],
  checkedAt: "2026-12-03",
};
