import type { KyotoSpot } from "../types";

// 東福寺。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は東福寺の公式サイト（縁起）、文化遺産オンライン「東福寺三門」、nippon.com の京都案内、GLTJP（東福寺監修）で確認（2026-12-03）。
// 三門の建立年は資料で食いちがう（文化庁は墨書から1405〜1413年ごろ、ほかに「1425年再建」）。文化庁に合わせ、「日本最古」とは書かない。

export const TOFUKUJI: KyotoSpot = {
  id: "tofukuji",
  kind: "tera",
  name: "東福寺",
  reading: "とうふくじ",
  hitokoto:
    "東大寺と興福寺から1字ずつとった名前の禅寺。国宝の三門と、谷をわたる通天橋で知られる。",
  data: [
    ["宗派", "臨済宗東福寺派の大本山。京都五山の1つ"],
    ["はじまり", "1236年に九條道家が建て始め、19年かけて1255年に完成"],
    ["開山", "聖一国師（円爾）"],
    ["三門", "国宝。室町時代の中ごろの建物"],
    ["紅葉", "境内に約2000本"],
    ["場所", "京都市東山区"],
  ],
  image: {
    src: "/media/kyoto/tofukuji.jpg",
    width: 1280,
    height: 850,
    alt: "東福寺の紅葉と、木々の上に見える建物",
    credit: {
      via: "Wikimedia Commons",
      author: "lumoplank",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Tofuku-ji,_Kyoto_-_Tofukuji6592.jpg",
    },
  },
  official: {
    label: "東福寺 公式サイト（拝観の案内はこちら）",
    url: "https://tofukuji.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/tofukuji-t1.jpg",
      width: 1280,
      height: 853,
      alt: "赤とオレンジのもみじが谷をうめている",
      caption: "通天橋から見たもみじ",
      credit: {
        via: "Wikimedia Commons",
        author: "Luka Peternel",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Tofukuji-maple-autumn-2017-Luka-Peternel.jpg",
      },
    },
    {
      src: "/media/kyoto/tofukuji-t2.jpg",
      width: 1280,
      height: 740,
      alt: "正面から見た三門。太い柱がならぶ",
      caption: "三門を正面から",
      credit: {
        via: "Wikimedia Commons",
        author: "Zairon",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kyoto_Tofuku-ji_San-mon_6.jpg",
      },
    },
    {
      src: "/media/kyoto/tofukuji-t3.jpg",
      width: 1280,
      height: 772,
      alt: "下から見上げた本堂の大きな屋根",
      caption: "本堂の屋根",
      credit: {
        via: "Wikimedia Commons",
        author: "Zairon",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kyoto_Tofuku-ji_Hondo_Dach.jpg",
      },
    },
  ],
  points: [
    {
      title: "名前は奈良の2つの大寺から",
      body: "九條道家は、奈良の東大寺と興福寺から「東」と「福」の字をとって、京都でいちばん大きな伽藍を造りました。1236年から19年かけて、1255年に完成しました。",
      kata: ["ricchi", "tatemono"],
    },
    {
      title: "国宝の三門",
      body: "三門は国宝です。解体修理で見つかった墨書から、1405年から1413年ごろに屋根や2階が造られたことがわかっています。禅寺の門なのに、つくりは大仏様に近いと説明されています。2階には十六羅漢像がまつられています。",
      kata: ["tatemono", "butsuzo"],
      image: {
        src: "/media/kyoto/tofukuji-p1.jpg",
        width: 1280,
        height: 853,
        alt: "池のむこうに立つ、2階建ての大きな三門",
        caption: "国宝の三門",
        credit: {
          via: "Wikimedia Commons",
          author: "ttshr1970",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Tofuku-ji,_Sanmon_(Main_Gate)_-1_(November,_2013)_-_panoramio.jpg",
        },
      },
    },
    {
      title: "谷をわたる橋の廊下",
      body: "方丈の北には「洗玉澗」という谷があり、臥雲橋・通天橋・偃月橋の3つの屋根つきの橋がかかります。境内には約2000本のもみじがあり、秋には橋の上から谷の紅葉を見下ろせます。",
      kata: ["niwa", "ricchi"],
      image: {
        src: "/media/kyoto/tofukuji-p2.jpg",
        width: 1280,
        height: 850,
        alt: "赤やオレンジのもみじのむこうに、屋根つきの橋と本堂の屋根が見える",
        caption: "もみじの谷にかかる通天橋",
        credit: {
          via: "Wikimedia Commons",
          author: "lumoplank",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Tofuku-ji,_Kyoto_-_Tofukuji6592.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "宋から来たもみじ",
      body: "境内の「通天もみじ」は、開山の聖一国師が宋（いまの中国）から持ち帰ったと伝えられています。",
    },
    {
      title: "昭和の市松模様の庭",
      body: "本坊の庭は、昭和の作庭家・重森三玲が作ったもので、国の名勝です。北の庭では、苔と四角い敷石が市松模様をつくっています。古い寺の中で、新しいデザインを見くらべられます。",
    },
    {
      title: "火事と再建",
      body: "三門は1319年・1334年・1336年の火事のあとに建て直されました。本堂は1881年の火事で焼け、1934年に再建されました。中にまつられた釈迦像は高さ15メートルあります。",
      image: {
        src: "/media/kyoto/tofukuji-s2.jpg",
        width: 1280,
        height: 810,
        alt: "木々のあいだに立つ、大きな屋根の本堂",
        caption: "1934年に再建された本堂",
        credit: {
          via: "Wikimedia Commons",
          author: "Zairon",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Kyoto_Tofuku-ji_Hondo_1.jpg",
        },
      },
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1236年に建て始めた" },
    { key: "文化財", score: 5, why: "国宝の三門。5000点をこえる文化財を持つ" },
    { key: "歴史の舞台", score: 3, why: "京都五山の1つ。九條道家と聖一国師" },
    {
      key: "技",
      score: 4,
      why: "大仏様に近い三門と、昭和の市松模様の庭",
    },
    { key: "影響", score: 4, why: "臨済宗東福寺派の大本山" },
  ],
  compare: [
    {
      id: "nanzenji",
      text: "南禅寺の三門も高さ22メートルの大きな門です。どちらも臨済宗の大本山。三門の形と、建てた時代のちがいを比べましょう。",
    },
    {
      id: "saihoji",
      text: "西芳寺は苔の庭、東福寺は苔と敷石の市松模様の庭。同じ苔でも、昔の庭と昭和の庭で使い方がちがいます。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "方丈の北の谷にかかる、屋根つきの橋はいくつ？",
      choices: ["1つ", "2つ", "3つ", "4つ"],
      answer: 2,
      reveal: "3つ。臥雲橋・通天橋・偃月橋です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "三門を見つけよう。この門の文化財としての指定は？",
      choices: ["国宝", "重要文化財", "京都府の文化財", "指定なし"],
      answer: 0,
      reveal: "国宝。2階には十六羅漢像がまつられています。",
    },
    {
      id: "m3",
      kind: "read",
      task: "案内を読もう。いまの本堂が再建されたのは何年？",
      choices: ["1255年", "1413年", "1881年", "1934年"],
      answer: 3,
      reveal: "1934年。1881年の火事で焼けたあとに再建されました。",
    },
  ],
  quiz: [
    {
      q: "「東福寺」の名前は、奈良のどの2つの寺からとられましたか。",
      a: "東大寺と興福寺",
      why: "「東」と「福」の字を1字ずつとった。",
    },
    {
      q: "方丈の北の谷にかかる、屋根つきの橋はいくつありますか。",
      a: "3つ（臥雲橋・通天橋・偃月橋）",
      why: "いちばん有名なのが通天橋。",
    },
    {
      q: "本坊の北の庭で、苔と敷石が作っている模様は何ですか。",
      a: "市松模様",
      why: "昭和の作庭家・重森三玲の庭。国の名勝。",
    },
  ],
  sources: [
    { label: "東福寺 公式サイト", url: "https://tofukuji.jp/" },
    {
      label: "文化遺産オンライン「東福寺三門」",
      url: "https://online.bunka.go.jp/db/heritages/detail/174992",
    },
    {
      label:
        "nippon.com「京都・東福寺：色づく渓谷を橋廊から眺める京随一の紅葉名所」",
      url: "https://www.nippon.com/ja/guide-to-japan/gu900065/",
    },
    {
      label: "GLTJP「東福寺」（監修：東福寺）",
      url: "https://www.gltjp.com/ja/directory/item/12284/",
    },
  ],
  checkedAt: "2026-12-03",
};
