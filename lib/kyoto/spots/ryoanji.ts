import type { KyotoSpot } from "../types";

// 龍安寺。事実は京都市観光協会（京都観光Navi）と奈良文化財研究所の日本庭園辞典で確認（2026-12-03）。画像は Wikimedia Commons（作者・ライセンスは image.credit）。
// 石庭の年代は「1499年とされる」説と「江戸時代初めに今の形」とする見方の両方を書く。

export const RYOANJI: KyotoSpot = {
  id: "ryoanji",
  kind: "tera",
  name: "龍安寺",
  reading: "りょうあんじ",
  hitokoto:
    "白い砂に15の石を置いた方丈の庭で知られる禅寺。石と砂だけで景色を表す枯山水の代表。",
  data: [
    [
      "はじまり",
      "1450年、細川勝元が徳大寺家の別荘をゆずり受けて禅寺にした（開山は義天和尚）",
    ],
    ["宗派", "臨済宗妙心寺派"],
    [
      "石庭",
      "方丈の南の庭。白砂に15の石を5つのまとまりで置いた枯山水。約250平方メートル",
    ],
    ["文化財", "方丈庭園が史跡・特別名勝"],
    ["世界遺産", "古都京都の文化財（1994年12月登録）"],
    ["場所", "京都市右京区"],
  ],
  image: {
    src: "/media/kyoto/ryoanji.jpg",
    width: 1280,
    height: 926,
    alt: "白い砂の上に、苔にかこまれた石がいくつか置かれた石庭。奥に土塀と紅葉",
    credit: {
      via: "Wikimedia Commons",
      author: "lumoplank",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Ninna-ji_and_Ryoan-ji,_Kyoto_-_Ryoanji7753.jpg",
    },
  },
  official: {
    label: "京都観光Navi（京都市観光協会）「龍安寺」（拝観の案内は寺の公式で）",
    url: "https://ja.kyoto.travel/tourism/single01.php?tourism_id=482",
  },
  tour: [
    {
      src: "/media/kyoto/ryoanji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石だたみの参道の先に立つ瓦屋根の門と、寺の名を刻んだ石柱",
      caption: "参道の山門",
      credit: {
        via: "Wikimedia Commons",
        author: "そらみみ",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Gate_on_Sando_of_Ryoanji_Temple.JPG",
      },
    },
    {
      src: "/media/kyoto/ryoanji-t2.jpg",
      width: 1280,
      height: 692,
      alt: "山を背にした大きな池。岸に桜が咲いている",
      caption: "鏡容池",
      credit: {
        via: "Wikimedia Commons",
        author: "DXR",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kyoyochi_Pond,_Ryoan-ji,_Kyoto,_South_view_20190416_1.jpg",
      },
    },
    {
      src: "/media/kyoto/ryoanji-t3.jpg",
      width: 1280,
      height: 853,
      alt: "縁側のはしから見た石庭。土塀の向こうに木々が見える",
      caption: "石庭（ななめから）",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:250201_Ryoan-ji_Kyoto_Japan06s3.jpg",
      },
    },
    {
      src: "/media/kyoto/ryoanji-t4.jpg",
      width: 1280,
      height: 853,
      alt: "紅葉の木を背にした石庭",
      caption: "秋の石庭",
      credit: {
        via: "Wikimedia Commons",
        author: "Raita Futo from Tokyo, Japan",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Ry%C5%8Dan-ji_temple_(51472684161).jpg",
      },
    },
  ],
  points: [
    {
      title: "15の石、5つのまとまり",
      body: "方丈の南の庭は、三方を土塀に囲まれた約250平方メートルの平らな庭に、白い砂をしき、15の石を5つのまとまりで置いた枯山水です。「虎の子渡しの庭」ともよばれます。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/ryoanji-p0.jpg",
        width: 1280,
        height: 854,
        alt: "土塀に囲まれた白い砂の庭に、苔に囲まれた石がいくつかのまとまりで置かれている",
        caption: "方丈の南の石庭",
        credit: {
          via: "Wikimedia Commons",
          author: "Stephane D'Alu",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:RyoanJi-Dry_garden.jpg",
        },
      },
    },
    {
      title: "いつできたのか",
      body: "庭は1499年に作られたといわれますが、江戸時代のはじめに今の形になったという見方もあります。年代がはっきりしないことも、この庭の特徴です。",
      kata: ["niwa", "tatemono"],
    },
    {
      title: "東の庭の垣根と椿",
      body: "方丈の東の庭には「龍安寺垣」とよばれる垣根や、豊臣秀吉がほめたと伝えられる侘助椿があります。石庭のほかにも見どころがあります。",
      kata: ["niwa", "kurashi"],
    },
  ],
  stories: [
    {
      title: "別荘から禅寺へ",
      body: "1450年、細川勝元が徳大寺家の別荘をゆずり受け、義天和尚を開山にむかえて禅寺にしました。宗派は臨済宗妙心寺派です。",
    },
    {
      title: "虎の子渡し",
      body: "京都市観光協会の紹介では、この庭は「虎の子渡しの庭」ともよばれています。名前をヒントに、石の並びが何に見えるかを考えてみましょう。",
    },
    {
      title: "世界遺産のなかの小さな庭",
      body: "1994年12月、「古都京都の文化財」の1つとして世界遺産になりました。石庭は約250平方メートルの、決して広くはない庭です。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1450年に禅寺になる" },
    { key: "文化財", score: 4, why: "方丈庭園が史跡・特別名勝" },
    { key: "歴史の舞台", score: 3, why: "細川勝元が開いた寺" },
    { key: "技", score: 5, why: "石と砂だけで景色を表す枯山水" },
    { key: "影響", score: 5, why: "枯山水の代表的な庭として紹介される" },
  ],
  compare: [
    {
      id: "saihoji",
      text: "苔寺の上の段も枯山水です。石の置き方と、まわりの景色を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "石庭の石を数えよう。座る場所を変えて確かめて。全部でいくつ？",
      choices: ["7", "10", "15", "33"],
      answer: 2,
      reveal: "15の石です。",
    },
    {
      id: "m2",
      kind: "count",
      task: "石は、いくつかのまとまりに分かれている。まとまりはいくつ？",
      choices: ["3つ", "5つ", "7つ", "9つ"],
      answer: 1,
      reveal: "5つのまとまりです。",
    },
    {
      id: "m3",
      kind: "find",
      task: "方丈の東の庭で、垣根をさがそう。この垣根の名前は？",
      choices: ["龍安寺垣", "銀閣寺垣", "建仁寺垣", "光悦垣"],
      answer: 0,
      reveal: "龍安寺垣です。近くに侘助椿もあります。",
    },
  ],
  quiz: [
    {
      q: "石庭の石はいくつありますか。座る場所を変えて数えてみましょう。",
      a: "15",
      why: "5つのまとまりに分けて置かれている。",
    },
    {
      q: "この庭のように、水を使わずに石と砂で景色を表す庭を何といいますか。",
      a: "枯山水",
      why: "庭の型「何でできているか」の問い。",
    },
    {
      q: "この庭の別のよび名は何ですか。",
      a: "虎の子渡しの庭",
      why: "京都市観光協会の紹介にあるよび名。",
    },
  ],
  related: [
    { label: "京都観光の技法：④庭の型", href: "/learn/kyoto/kata/niwa" },
  ],
  sources: [
    {
      label: "京都観光Navi（京都市観光協会）「龍安寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?tourism_id=482",
    },
    {
      label:
        "奈良文化財研究所 日本庭園辞典「Garden at Ryōanji Abbot's Quarters」",
      url: "https://www.nabunken.go.jp/org/bunka/jgd/pages/GardenAtRyoanji_Abbots.html",
    },
  ],
  checkedAt: "2026-12-03",
};
