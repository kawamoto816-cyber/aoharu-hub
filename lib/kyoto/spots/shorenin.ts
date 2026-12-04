import type { KyotoSpot } from "../types";

// 青蓮院（京都市東山区粟田口）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実はニッポン旅マガジン、るるぶ&more.（紅葉）、GOOD LUCK TRIP（青蓮院門跡・将軍塚青龍殿）で確認（2026-12-03）。公式サイトの URL は GOOD LUCK TRIP の掲載による。
// 起源は資料で書き方がちがうので「比叡山の青蓮坊」までにする。庭の作者は「伝わる」で書く。楠の天然記念物はるるぶだけなので「とされる」。
// 親鸞の得度は資料にないので書かない。口コミの記述は使わない。

export const SHORENIN: KyotoSpot = {
  id: "shorenin",
  kind: "tera",
  name: "青蓮院",
  reading: "しょうれんいん",
  formal: "青蓮院門跡（粟田御所）",
  hitokoto:
    "代々、皇族などが門主をつとめた天台宗の門跡寺院。江戸時代には仮の御所にもなり、「粟田御所」ともよばれる。",
  data: [
    ["宗派", "天台宗"],
    ["寺格", "門跡寺院。京都五ケ室門跡のひとつ"],
    ["はじまり", "平安時代の末、比叡山の僧の住まい「青蓮坊」から"],
    ["仮御所", "1788年（天明8年）、御所が焼けたとき後桜町上皇の仮御所に"],
    ["国宝", "青不動（不動明王二童子像）。日本三不動のひとつ"],
    ["場所", "京都市東山区粟田口"],
  ],
  image: {
    src: "/media/kyoto/shorenin.jpg",
    width: 1280,
    height: 853,
    alt: "青蓮院の庭と、木々に囲まれた建物",
    credit: {
      via: "Wikimedia Commons",
      author: "KimonBerlin",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Shoren-in_(2640541531).jpg",
    },
  },
  official: {
    label: "青蓮院門跡 公式サイト（拝観の案内はこちら）",
    url: "https://www.shorenin.com/",
  },
  tour: [
    {
      src: "/media/kyoto/shorenin-t1.jpg",
      width: 1280,
      height: 960,
      alt: "苔の庭のおくに立つ、大きな屋根の建物",
      caption: "庭から見た建物",
      credit: {
        via: "Wikimedia Commons",
        author: "Christophe95",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source: "https://commons.wikimedia.org/wiki/File:Sh%C5%8Dren-in.jpg",
      },
    },
    {
      src: "/media/kyoto/shorenin-t2.jpg",
      width: 1280,
      height: 960,
      alt: "新緑のもみじの下をぬける、庭の小道",
      caption: "新緑の小道",
      credit: {
        via: "Wikimedia Commons",
        author: "Daderot",
        license: "Public domain",
        source:
          "https://commons.wikimedia.org/wiki/File:Sh%C5%8Dren-in,_Kyoto_-_IMG_5040.JPG",
      },
    },
    {
      src: "/media/kyoto/shorenin-t3.jpg",
      width: 1280,
      height: 960,
      alt: "太い木の根と、竹林、わたり廊下",
      caption: "木の根と竹林",
      credit: {
        via: "Wikimedia Commons",
        author: "Sjaak Kempe",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:20131014_13_Kyoto_-_Higashiyama_-_Shoren-in_Temple_(10512545485).jpg",
      },
    },
  ],
  points: [
    {
      title: "池をめぐる2つの庭",
      body: "龍心池を中心とする池泉回遊式の庭は、室町時代の絵師・相阿弥の作と伝わります。北側の「霧島の庭」は小堀遠州の作とされ、名前はキリシマツツジから来ています。歩いてめぐることができます。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/shorenin-p0.jpg",
        width: 1280,
        height: 960,
        alt: "木々のあいだから見下ろした、池と建物の屋根。遠くに町が見える",
        caption: "上から見た池と建物",
        credit: {
          via: "Wikimedia Commons",
          author: "Christophe95",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Sh%C5%8Dren-in_overview.jpg",
        },
      },
    },
    {
      title: "門前の大きな楠",
      body: "門の前には大きな楠があり、天然記念物に指定されているとされます。青蓮院の目じるしです。",
      kata: ["ricchi"],
    },
    {
      title: "山の上の青不動",
      body: "国宝の青不動は、日本三不動のひとつです（ほかは高野山の赤不動、三井寺の黄不動）。本物は、2014年に華頂山の山頂（飛地境内の将軍塚）に建てられた青龍殿の奥殿に安置され、参拝する人は精密な複製を見ます。",
      kata: ["butsuzo", "sakuhin"],
      image: {
        src: "/media/kyoto/shorenin-p2.jpg",
        width: 1280,
        height: 960,
        alt: "石でかこまれ、草におおわれた丸い塚",
        caption: "将軍塚",
        credit: {
          via: "Wikimedia Commons",
          author: "tanohei",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E5%B0%86%E8%BB%8D%E5%A1%9A.JPG",
        },
      },
    },
  ],
  stories: [
    {
      title: "比叡山の僧の住まいから",
      body: "青蓮院は、平安時代の末に比叡山の僧の住まいだった「青蓮坊」に始まります。鳥羽法皇がいまの場所に殿舎を造営したのが、門跡寺院としての始まりと伝わります。",
    },
    {
      title: "仮の御所",
      body: "1788年の天明の大火で御所が焼けたとき、青蓮院は後桜町上皇の仮御所になりました。そのため「粟田御所」ともよばれます。",
    },
    {
      title: "法然と親鸞",
      body: "青蓮院は法然と親鸞を守ったことから、浄土宗・浄土真宗の聖地ともなっています。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "平安時代の末に始まる" },
    {
      key: "文化財",
      score: 5,
      why: "青不動が国宝",
    },
    { key: "歴史の舞台", score: 5, why: "天明の大火のときの仮御所" },
    { key: "技", score: 4, why: "相阿弥・小堀遠州と伝わる2つの庭" },
    { key: "影響", score: 4, why: "法然・親鸞を守った門跡寺院" },
  ],
  compare: [
    {
      id: "manshuin",
      text: "曼殊院も青蓮院も、天台宗の五ケ室門跡のひとつ。門跡寺院の庭を比べましょう。",
    },
    {
      id: "sanzenin",
      text: "三千院と青蓮院は、どちらも天台宗の三門跡のひとつ。町の中と大原の山里、場所のちがいを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "門の前で、目じるしになる大きな木を見つけよう。何の木？",
      choices: ["楠", "松", "杉", "桜"],
      answer: 0,
      reveal: "楠。天然記念物に指定されているとされます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。青蓮院が「粟田御所」とよばれるのはなぜ？",
      choices: [
        "仮の御所になったから",
        "天皇が生まれたから",
        "御所の木を移したから",
        "御所の北にあるから",
      ],
      answer: 0,
      reveal:
        "1788年の天明の大火で御所が焼けたとき、後桜町上皇の仮御所になったからです。",
    },
    {
      id: "m3",
      kind: "read",
      task: "日本三不動のうち、青蓮院の不動は何色？",
      choices: ["赤", "黄", "青", "白"],
      answer: 2,
      reveal: "青。ほかは高野山の赤不動、三井寺の黄不動です。",
    },
  ],
  quiz: [
    {
      q: "青蓮院が「粟田御所」ともよばれるのはなぜですか。",
      a: "御所が焼けたとき、仮の御所になったから",
      why: "1788年、後桜町上皇の仮御所になった。",
    },
    {
      q: "日本三不動のうち、青蓮院にあるのは何色の不動ですか。",
      a: "青（青不動）",
      why: "高野山の赤不動、三井寺の黄不動とあわせて日本三不動。",
    },
    {
      q: "「霧島の庭」の名前は、何から来ていますか。",
      a: "キリシマツツジ",
      why: "5月の大型連休のころに咲く。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「青蓮院」",
      url: "https://tabi-mag.jp/ky0305/",
    },
    {
      label: "るるぶ&more.「青蓮院」紅葉",
      url: "https://rurubu.jp/andmore/spot/80026807/koyo",
    },
    {
      label: "GOOD LUCK TRIP「青蓮院門跡」",
      url: "https://www.gltjp.com/ja/directory/item/17022/",
    },
    {
      label: "GOOD LUCK TRIP「将軍塚青龍殿」",
      url: "https://www.gltjp.com/ja/directory/item/15400/",
    },
  ],
  checkedAt: "2026-12-03",
};
