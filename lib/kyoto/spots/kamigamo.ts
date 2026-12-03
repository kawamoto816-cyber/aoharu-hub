import type { KyotoSpot } from "../types";

// 上賀茂神社（賀茂別雷神社）。事実は上賀茂神社の公式サイト（上賀茂神社について・境内案内・御神話）で確認（2026-12-03）。画像は Wikimedia Commons（作者・ライセンスは image.credit）。

export const KAMIGAMO: KyotoSpot = {
  id: "kamigamo",
  kind: "jinja",
  name: "上賀茂神社",
  reading: "かみがもじんじゃ",
  formal: "賀茂別雷神社（かもわけいかづちじんじゃ）",
  hitokoto:
    "雷の神をまつる神社。神が降りたと伝わる北の神山に向かって本殿が建ち、二ノ鳥居の前には山の形の立砂がある。",
  data: [
    ["正式な名前", "賀茂別雷神社"],
    ["祭神", "賀茂別雷大神"],
    ["文化財", "本殿・権殿が国宝（2棟）、重要文化財41棟"],
    ["式年遷宮", "21年ごと（長元9年＝1036年に定まる）。第42回は2015年"],
    ["世界遺産", "古都京都の文化財（1994年登録）"],
    ["場所", "京都市北区"],
  ],
  image: {
    src: "/media/kyoto/kamigamo.jpg",
    width: 1280,
    height: 960,
    alt: "上賀茂神社の境内。白い砂の上に円すい形の立砂（たてずな）が2つ並び、奥に細殿が建つ",
    credit: {
      via: "Wikimedia Commons",
      author: "Immanuelle",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Kamigamo_Shrine-05.jpg",
    },
  },
  official: {
    label: "上賀茂神社 公式サイト（参拝の案内はこちら）",
    url: "https://www.kamigamojinja.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/kamigamo-t1.jpg",
      width: 1280,
      height: 960,
      alt: "松の木の間に立つ朱色の鳥居と、まっすぐのびる参道",
      caption: "一の鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kamigamo-jinja_ichino_torii.jpg",
      },
    },
    {
      src: "/media/kyoto/kamigamo-t2.jpg",
      width: 1280,
      height: 653,
      alt: "檜皮ぶきの建物と、その前の2つの砂の山",
      caption: "細殿と立砂",
      credit: {
        via: "Wikimedia Commons",
        author: "Fg2",
        license: "Public domain",
        source: "https://commons.wikimedia.org/wiki/File:Kamigamo-1576.jpg",
      },
    },
    {
      src: "/media/kyoto/kamigamo-t3.jpg",
      width: 1280,
      height: 853,
      alt: "朱色の2階建ての門と、手前の朱色の橋",
      caption: "朱色の門と橋",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kamo-wakeikazuchi-jinja18n4272.jpg",
      },
    },
  ],
  points: [
    {
      title: "山の形の砂",
      body: "二ノ鳥居の前の立砂は、神山の形を表しています。上に立てた松の葉は、3本と2本で陰と陽の一対になっています。",
      kata: ["niwa", "butsuzo"],
      image: {
        src: "/media/kyoto/kamigamo-p0.jpg",
        width: 1280,
        height: 960,
        alt: "建物の前に、円すいの形に盛った砂の山が2つ並んでいる",
        caption: "細殿の前の立砂",
        credit: {
          via: "Wikimedia Commons",
          author: "KENPEI",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Kamigamo-jinja_hosodono.jpg",
        },
      },
    },
    {
      title: "神山を向く本殿",
      body: "本殿と権殿は文久3年（1863年）に流造で建て直されたもので、どちらも国宝です。本殿は、北北西に約2キロはなれた神山（標高301.5メートル）の方を向いています。山頂の大きな岩が、神が降りた降臨石とされます。",
      kata: ["tatemono", "ricchi"],
    },
    {
      title: "2つの川が出会う境内",
      body: "境内では、御物忌川と御手洗川の2つの流れが出会います。広さは23万坪。ほかの社殿の多くは寛永5年（1628年）に建て直され、重要文化財になっています。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "丹塗矢の神話",
      body: "神社に伝わる神話では、賀茂玉依比売命が瀬見の小川で身を清めていると、赤くぬられた矢（丹塗矢）が流れてきました。持ち帰ると子をさずかり、生まれた子が賀茂別雷大神です。",
    },
    {
      title: "天にのぼった神",
      body: "子が成人すると、祖父の賀茂建角身命が宴を開きました。子は「父は天の神だ」と言って盃を天に投げ、雷とともに天にのぼりました。のちに夢で祭りの方法を教え、神山に降りたことが、まつりのはじまりとされます。",
    },
    {
      title: "下鴨神社とのつながり",
      body: "神話に出てくる母の玉依比売命と祖父の賀茂建角身命は、下鴨神社にまつられている神です（下鴨神社では「玉依媛命」と書きます）。2つの神社は、親子・孫の神でつながっています。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "神話の時代から続くと伝わる" },
    { key: "文化財", score: 5, why: "本殿・権殿が国宝、41棟が重要文化財" },
    { key: "歴史の舞台", score: 4, why: "神が降りたと伝わる神山をまつる" },
    { key: "技", score: 4, why: "21年ごとの式年遷宮で社殿を守る" },
    { key: "影響", score: 4, why: "賀茂の神の神話の舞台" },
  ],
  compare: [
    {
      id: "shimogamo",
      text: "母と祖父の神をまつる下鴨神社と比べましょう。どちらも21年ごとに式年遷宮を行います。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "二ノ鳥居の先で、円すいの形に盛った砂をさがそう。何を表している？",
      choices: ["神山", "富士山", "比叡山", "鴨川"],
      answer: 0,
      reveal: "神山です。神が降りたとされる山。",
    },
    {
      id: "m2",
      kind: "count",
      task: "立砂のてっぺんの松の葉を見よう。2つの立砂で、葉は何本と何本？",
      choices: ["1本と1本", "2本と2本", "3本と2本", "5本と3本"],
      answer: 2,
      reveal: "3本と2本。陰と陽の一対になっています。",
    },
    {
      id: "m3",
      kind: "count",
      task: "境内を流れる川をさがそう。出会う流れはいくつ？",
      choices: ["1つ", "2つ", "3つ", "4つ"],
      answer: 1,
      reveal: "御物忌川と御手洗川の2つです。",
    },
  ],
  quiz: [
    {
      q: "二ノ鳥居の前の、円すいの形の砂は何を表していますか。",
      a: "神山",
      why: "神が降りたと伝わる北の山。",
    },
    {
      q: "神社にまつられている神は何の神ですか。名前からも考えてみましょう。",
      a: "雷の神（賀茂別雷大神）",
      why: "神話では、雷とともに天にのぼった。",
    },
    {
      q: "神話で、玉依比売命のもとに流れてきたものは何ですか。",
      a: "赤くぬられた矢（丹塗矢）",
      why: "瀬見の小川で身を清めていたときに流れてきた。",
    },
  ],
  sources: [
    {
      label: "上賀茂神社 公式サイト「上賀茂神社について」",
      url: "https://www.kamigamojinja.jp/about/",
    },
    {
      label: "上賀茂神社 公式サイト「境内案内」",
      url: "https://www.kamigamojinja.jp/sanpai/keidai/",
    },
    {
      label: "上賀茂神社 公式サイト「御神話」",
      url: "https://www.kamigamojinja.jp/about/shinwa/",
    },
  ],
  checkedAt: "2026-12-03",
};
