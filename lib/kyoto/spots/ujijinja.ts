import type { KyotoSpot } from "../types";

// 宇治神社（京都府宇治市宇治山田1）。菟道稚郎子命をまつり、「見返り兎」で知られる神社。
// 事実は、宇治市「奈良時代以前 宇治らしさを紐解く」、宇治観光ボランティアガイドクラブ「コース2」、
// 京都府「木造狛犬吽形（宇治神社）」、るるぶ&more（紹介文だけ）で確かめた（2026-12-06）。クチコミは使わない。
// 菟道稚郎子が亡くなった伝承は書かない。坐像が重要文化財というのは、るるぶだけなので出典名をつけて書く。
// 料金・時間は書かない。写真は、このとき Commons の画像の権利を確かめられなかったので、のせない（あとで足す）。

export const UJIJINJA: KyotoSpot = {
  id: "ujijinja",
  kind: "jinja",
  name: "宇治神社",
  reading: "うじじんじゃ",
  hitokoto:
    "宇治市にある神社。菟道稚郎子命をまつり、鎌倉時代の本殿は重要文化財。道案内をしたというウサギの「見返り兎」で知られる。",
  data: [
    ["まつる神", "菟道稚郎子命（うじのわきいらつこのみこと）"],
    ["本殿", "鎌倉時代。重要文化財"],
    ["場所", "京都府宇治市宇治山田1"],
  ],
  image: {
    src: "/media/kyoto/ujijinja.jpg",
    width: 1280,
    height: 960,
    alt: "宇治神社の本殿",
    credit: {
      via: "Wikimedia Commons",
      author: "Saigen Jiro",
      license: "Public domain",
      source: "https://commons.wikimedia.org/wiki/File:%E5%AE%87%E6%B2%BB%E7%A5%9E%E7%A4%BE_%E6%9C%AC%E6%AE%BF.jpg",
    },
  },
  official: {
    label: "宇治市「奈良時代以前 宇治らしさを紐解く」",
    url: "https://www.city.uji.kyoto.jp/murasakisp/history/period1.html",
  },
  points: [
    {
      title: "見返り兎",
      body: "宇治市とガイドクラブによると、菟道稚郎子が道にまよったとき、ウサギがふり返りながら道案内をしたと伝えられます。この「見返り兎」のお守りやおみくじが人気です。",
      kata: ["kurashi"],
    },
    {
      title: "鎌倉時代の本殿",
      body: "ガイドクラブとるるぶ&moreによると、本殿は鎌倉時代に建てられ、重要文化財になっています。",
      kata: ["tatemono"],
    },
    {
      title: "宇治上神社ともとは一つ",
      body: "ガイドクラブによると、宇治上神社と宇治神社はもともと一つの神社で、平安時代のはじめの記録には「宇治神社二座」とあります。「上社・下社」などともよばれました。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "鎌倉時代の狛犬",
      body: "京都府によると、本殿の外陣にあった木の狛犬（吽形）は鎌倉時代前期の作で、宇治市の指定文化財です。今は宇治市歴史資料館にあずけられています。",
    },
    {
      title: "等身大の坐像",
      body: "るるぶ&moreによると、本殿には、ほぼ等身大の菟道稚郎子命の坐像（重要文化財）がまつられています。",
    },
    {
      title: "ウサギ探し",
      body: "ガイドクラブによると、「ウサギ探し」も行われています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "鎌倉時代の本殿" },
    { key: "文化財", score: 4, why: "重要文化財の本殿" },
    { key: "歴史の舞台", score: 3, why: "菟道稚郎子の言い伝え" },
    { key: "技", score: 3, why: "鎌倉時代の狛犬・本殿" },
    { key: "影響", score: 3, why: "見返り兎の信仰" },
  ],
  compare: [
    {
      id: "ujigami",
      text: "宇治上神社は、もともと宇治神社と一つの神社でした。2つの神社の本殿をくらべてみましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "境内で見つかる、道案内をしたと伝わる動物は？",
      choices: ["ウサギ", "シカ", "キツネ", "カラス"],
      answer: 0,
      reveal: "ウサギです。「見返り兎」とよばれます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "宇治神社にまつられているのは？",
      choices: ["菟道稚郎子命", "菅原道真", "天照大神", "豊臣秀吉"],
      answer: 0,
      reveal: "菟道稚郎子命です（宇治市・るるぶ&more）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "宇治神社と、もともと一つだった神社は？",
      choices: ["宇治上神社", "八坂神社", "平安神宮", "伏見稲荷大社"],
      answer: 0,
      reveal: "宇治上神社です（ガイドクラブ）。",
    },
  ],
  quiz: [
    {
      q: "宇治神社の本殿は何時代に建てられましたか。",
      a: "鎌倉時代",
      why: "ガイドクラブ、るるぶ&moreによる。",
    },
    {
      q: "「見返り兎」は、だれの道案内をしたと伝わりますか。",
      a: "菟道稚郎子",
      why: "宇治市、ガイドクラブによる。",
    },
    {
      q: "宇治神社の木の狛犬（吽形）は、今どこにありますか。",
      a: "宇治市歴史資料館",
      why: "京都府による。",
    },
  ],
  sources: [
    {
      label: "宇治市「奈良時代以前 宇治らしさを紐解く」",
      url: "https://www.city.uji.kyoto.jp/murasakisp/history/period1.html",
    },
    {
      label: "宇治観光ボランティアガイドクラブ「コース2」",
      url: "https://www.kyoto-uji-kankou.or.jp/guide/course02.html",
    },
    {
      label: "京都府「木造狛犬吽形（宇治神社 宇治市）」",
      url: "https://www.pref.kyoto.jp/mishitei-bunkazai/1267790872794.html",
    },
    {
      label: "るるぶ&more「宇治神社」",
      url: "https://rurubu.jp/andmore/spot/80027483",
    },
  ],
  checkedAt: "2026-12-06",
};
