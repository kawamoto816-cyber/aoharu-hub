import type { KyotoSpot } from "../types";

// 高山寺。事実は観光庁の地域観光資源の多言語解説文データベース（高山寺・石水院・茶園）と、アート鑑賞の技法の作品ページ（鳥獣人物戯画など）で確認（2026-12-03）。画像は Wikimedia Commons（作者・ライセンスは image.credit）。
// 「日本最古の茶園」は解説文の一部の言語版にしかないので書かない。

export const KOZANJI: KyotoSpot = {
  id: "kozanji",
  kind: "tera",
  name: "高山寺",
  reading: "こうさんじ",
  hitokoto:
    "鎌倉時代の僧・明恵上人が開いた山の寺。鳥獣人物戯画など、明恵のまわりで生まれた宝物が伝わる。",
  data: [
    [
      "はじまり",
      "1206年、天皇の命で明恵上人（1173〜1232）が寺を開き、仏教を本格的に復興",
    ],
    ["それ以前", "8世紀にはこの地に寺があり、12世紀にはすたれていた"],
    ["名前", "『華厳経』の一節からとられた。正式な読みは「こうさんじ」"],
    ["世界遺産", "古都京都の文化財（1994年登録）"],
    ["場所", "京都市右京区（栂尾）"],
  ],
  image: {
    src: "/media/kyoto/kozanji.jpg",
    width: 1280,
    height: 852,
    alt: "緑の木々にかこまれた、苔むした石垣のそばの門と白い砂利の道",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source:
        "https://commons.wikimedia.org/wiki/File:Sekisuiin_Kozanji_Kyoto_Kyoto01s5s4592.jpg",
    },
  },
  official: {
    label: "観光庁 多言語解説文データベース「高山寺」",
    url: "https://www.mlit.go.jp/tagengo-db/en/R1-00411.html",
  },
  points: [
    {
      title: "明恵のころから残るただ1つの建物",
      body: "石水院は、明恵の時代から寺に残るただ1つの建物です。もとはお経を納める建物でしたが、1228年の洪水で失われ、宮中にあった住まいの建物を移して建て直されました。いまの場所には1889年に移されました。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/kozanji-p0.jpg",
        width: 1280,
        height: 960,
        alt: "木々に囲まれた、低い屋根の建物",
        caption: "石水院",
        credit: {
          via: "Wikimedia Commons",
          author: "Yanajin33",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:K%C3%B4zan-ji_Buddhist_Temple_-_Sekisui-in_-_Shoin.jpg",
        },
      },
    },
    {
      title: "戦火をこえた宝物",
      body: "16世紀の火事でも、多くの絵・仏像・文書が守られて伝わりました。鳥獣人物戯画（4巻）、華厳宗祖師絵伝、明恵上人樹上坐禅像など、明恵のまわりで生まれた国宝があります。",
      kata: ["sakuhin"],
    },
    {
      title: "山の中の茶畑",
      body: "栄西が中国から持ち帰った茶の種を明恵にゆずり、明恵が寺の近くで育てたと伝えられます。いまも小さな茶畑があり、5月に少しだけ摘まれます。",
      kata: ["kurashi", "niwa"],
      image: {
        src: "/media/kyoto/kozanji-p2.jpg",
        width: 1280,
        height: 960,
        alt: "山の斜面にある、柵で囲まれた小さな茶畑",
        caption: "茶園",
        credit: {
          via: "Wikimedia Commons",
          author: "Yanajin33",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:K%C3%B4zan-ji_Buddhist_Temple_-_Tea_garden.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "眠気ざましの茶",
      body: "茶は、長い座禅のあいだ僧が眠らないように飲まれたといいます。毎年11月8日には、宇治の茶の生産者が、その年の新茶を持って寺を訪れます。",
    },
    {
      title: "木の上で座禅する明恵",
      body: "明恵上人樹上坐禅像は、山の松の木の上で座禅する明恵をえがいた掛軸で、国宝です。自然の中で修行した明恵の姿が伝わります。",
    },
    {
      title: "兎と蛙の絵巻",
      body: "鳥獣人物戯画は、兎や蛙が人間のように遊ぶ姿を墨の線だけでえがいた4巻の絵巻です。だれが描いたかは、はっきりしていません。",
    },
  ],
  values: [
    {
      key: "古さ",
      score: 4,
      why: "1206年に明恵が開く（それ以前から寺があった）",
    },
    { key: "文化財", score: 5, why: "鳥獣人物戯画など国宝の絵画" },
    { key: "歴史の舞台", score: 3, why: "明恵上人の修行の場" },
    { key: "技", score: 4, why: "墨の線だけで描いた絵巻" },
    {
      key: "影響",
      score: 5,
      why: "兎や蛙を人のようにえがいた絵巻が、今も広く知られる",
    },
  ],
  compare: [
    {
      id: "byodoin",
      text: "どちらも、アート鑑賞の技法の作品ページで国宝を見られる寺です。平安時代の仏像と、鎌倉時代の絵巻・肖像を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "明恵の時代から寺に残る、ただ1つの建物をさがそう。名前は？",
      choices: ["石水院", "金堂", "開山堂", "茶室"],
      answer: 0,
      reveal: "石水院です。もとはお経を納める建物でした。",
    },
    {
      id: "m2",
      kind: "read",
      task: "茶園の案内を読もう。明恵に茶の種をゆずったと伝えられるのは？",
      choices: ["栄西", "最澄", "空海", "千利休"],
      answer: 0,
      reveal: "栄西です。中国から持ち帰った種と伝えられます。",
    },
    {
      id: "m3",
      kind: "find",
      task: "鳥獣人物戯画の絵（複製や案内）をさがそう。人間のように遊んでいる動物は？",
      choices: ["兎と蛙", "犬と猫", "鶴と亀", "牛と馬"],
      answer: 0,
      reveal: "兎や蛙です。墨の線だけでえがかれた4巻の絵巻。",
    },
  ],
  quiz: [
    {
      q: "明恵の時代から寺に残っている、ただ1つの建物は何ですか。",
      a: "石水院",
      why: "1228年の洪水のあと、宮中の住まいの建物を移して建て直された。",
    },
    {
      q: "明恵に茶の種をゆずったのはだれですか。",
      a: "栄西",
      why: "中国から持ち帰った種を明恵にゆずったと伝えられる。",
    },
    {
      q: "寺の名前は、何というお経の一節からとられましたか。",
      a: "華厳経",
      why: "読みは「こうさんじ」。",
    },
  ],
  related: [
    { label: "作品ページ：鳥獣人物戯画", href: "/learn/art/works/chojugiga" },
    {
      label: "作品ページ：華厳宗祖師絵伝（華厳縁起）",
      href: "/learn/art/works/kegon",
    },
    { label: "作品ページ：明恵上人樹上坐禅像", href: "/learn/art/works/myoe" },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「Kosanji Temple」",
      url: "https://www.mlit.go.jp/tagengo-db/en/R1-00411.html",
    },
    {
      label: "観光庁 多言語解説文データベース「Sekisuiin」",
      url: "https://www.mlit.go.jp/tagengo-db/en/R1-00412.html",
    },
    {
      label: "観光庁 多言語解説文データベース「Tea Garden」",
      url: "https://www.mlit.go.jp/tagengo-db/en/R1-00430.html",
    },
  ],
  checkedAt: "2026-12-03",
};
