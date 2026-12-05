import type { KyotoSpot } from "../types";

// 日向大神宮（京のお伊勢さん。京都市山科区日ノ岡一切経谷町29）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「日向大神宮」、ニッポン旅マガジン「日向大神宮」、るるぶ&more.「日向大神宮」、じゃらん「日向大神宮」（編集の説明だけ）、
// とっておきの京都「日向大神宮『京のお伊勢さん』の紅葉」、まっぷる「京都でお参りしたい神社 7選」（日向大神宮の項）で確かめた（2026-12-05）。
// 始まりの年は資料によって「487年ごろ」「5世紀末」「5世紀後半」とちがうので、出典名をつけて書く。料金・時間は書かない。

export const HIMUKAI: KyotoSpot = {
  id: "himukai",
  kind: "jinja",
  name: "日向大神宮",
  reading: "ひむかいだいじんぐう",
  hitokoto:
    "蹴上の山の中腹にある神社。伊勢神宮と同じ天照大御神をまつり、同じ神明造の社殿であることから「京のお伊勢さん」とよばれる。人がくぐりぬけられる「天の岩戸」がある。",
  data: [
    ["始まり", "顕宗天皇の時代（5世紀）と伝わる"],
    ["まつる神", "内宮に天照大御神、外宮に邇邇芸命"],
    ["社殿の造り", "神明造（伊勢神宮と同じ）"],
    ["場所", "京都市山科区日ノ岡一切経谷町29"],
  ],
  image: {
    src: "/media/kyoto/himukai.jpg",
    width: 1229,
    height: 922,
    alt: "「日向大神宮」ときざまれた石柱と、石の鳥居、灯ろう",
    credit: {
      via: "Wikimedia Commons",
      author: "Kumano3",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Himukai_torii.jpg",
    },
  },
  official: {
    label: "京都観光Navi「日向大神宮」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=2485",
  },
  tour: [
    {
      src: "/media/kyoto/himukai-t1.jpg",
      width: 1280,
      height: 960,
      alt: "森の中に建つ、四方が開いた建物",
      caption: "拝殿",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Himukai-daijingu_haiden.jpg",
      },
    },
    {
      src: "/media/kyoto/himukai-t2.jpg",
      width: 1280,
      height: 853,
      alt: "朱色の鳥居と、さき始めた桜",
      caption: "春の境内",
      credit: {
        via: "Wikimedia Commons",
        author: "KimonBerlin",
        license: "CC BY-SA 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Himukai_Daijingu_(3530075382).jpg",
      },
    },
  ],
  points: [
    {
      title: "京のお伊勢さん",
      body: "とっておきの京都とまっぷるによると、内宮に天照大御神をまつり、伊勢神宮と同じ神明造の社殿であることから「京のお伊勢さん」とよばれます。外宮と内宮があるのも伊勢神宮と同じです。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/himukai-p0.jpg",
        width: 1280,
        height: 960,
        alt: "木の鳥居と、その奥の木造の建物",
        caption: "内宮",
        credit: {
          via: "Wikimedia Commons",
          author: "KENPEI",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Himukai-daijingu_naiku1.jpg",
        },
      },
    },
    {
      title: "天の岩戸",
      body: "京都観光Naviとニッポン旅マガジンによると、境内には、人がひとり通りぬけられる穴のあいた岩「天の岩戸」があります。京都観光Naviによると、くぐると罪やけがれが清められるといわれます。",
      kata: ["ricchi"],
      image: {
        src: "/media/kyoto/himukai-p1.jpg",
        width: 1280,
        height: 960,
        alt: "大きな岩にあいた、黒い穴",
        caption: "天の岩戸",
        credit: {
          via: "Wikimedia Commons",
          author: "Motokoka",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source: "https://commons.wikimedia.org/wiki/File:Amanoiwato.jpg",
        },
      },
    },
    {
      title: "影向岩",
      body: "京都観光Naviによると、内宮の前の左手、天の岩戸へ向かう道の入口あたりに「影向岩」があります。",
      kata: ["ricchi"],
    },
    {
      title: "紅葉と勾玉池",
      body: "とっておきの京都によると、手水舎のまわりは紅葉が多く、石段や勾玉池にかかる橋からの眺めがよいところです。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "日向の高千穂から",
      body: "京都観光Naviととっておきの京都によると、顕宗天皇の時代に、筑紫の日向の高千穂の峰の神蹟をうつして開かれたと伝わります。その年を、ニッポン旅マガジンは487年ごろ、るるぶ&more.は5世紀後半としています。",
    },
    {
      title: "家康が社殿をなおす",
      body: "京都観光Naviとニッポン旅マガジンによると、応仁の乱で社殿などを失いましたが、1614年（慶長19）に徳川家康が社領を寄進し、社殿をなおしました。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "5世紀に始まると伝わる" },
    { key: "文化財", score: 3, why: "伊勢神宮と同じ神明造の社殿" },
    { key: "歴史の舞台", score: 4, why: "天智天皇や徳川家康ゆかり" },
    { key: "技", score: 3, why: "神明造" },
    { key: "影響", score: 4, why: "京のお伊勢さん" },
  ],
  compare: [
    {
      id: "heianjingu",
      text: "平安神宮も、蹴上から歩いて行ける岡崎の神社です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "天の岩戸は、どんな形？",
      choices: [
        "人が通りぬけられる穴のあいた岩",
        "大きな木のうろ",
        "石でできた門",
        "池の中の島",
      ],
      answer: 0,
      reveal: "穴のあいた岩。人がひとり通りぬけられます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "内宮にまつられている神さまは？",
      choices: ["天照大御神", "素戔嗚尊", "大国主命", "ゑびす神"],
      answer: 0,
      reveal: "天照大御神。伊勢神宮と同じ神さまです。",
    },
    {
      id: "m3",
      kind: "read",
      task: "日向大神宮の社殿の造りは？",
      choices: ["神明造", "権現造", "流造", "八坂造"],
      answer: 0,
      reveal: "神明造。伊勢神宮と同じ造りです。",
    },
  ],
  quiz: [
    {
      q: "日向大神宮は、何とよばれていますか。",
      a: "京のお伊勢さん",
      why: "伊勢神宮と同じ神をまつり、同じ神明造だから（とっておきの京都）。",
    },
    {
      q: "社殿をなおした江戸時代の人物はだれですか。",
      a: "徳川家康（1614年）",
      why: "京都観光Navi・ニッポン旅マガジンによる。",
    },
    {
      q: "神域の山を「日御山」と名づけたのはだれですか。",
      a: "天智天皇",
      why: "神田も寄進した（京都観光Navi）。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「日向大神宮」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=2485",
    },
    {
      label: "ニッポン旅マガジン「日向大神宮」",
      url: "https://tabi-mag.jp/ky0405/",
    },
    {
      label: "るるぶ&more.「日向大神宮」",
      url: "https://rurubu.jp/andmore/spot/80027351",
    },
    {
      label: "じゃらん「日向大神宮」（編集の説明）",
      url: "https://www.jalan.net/kankou/spt_guide000000184439/",
    },
    {
      label: "とっておきの京都「日向大神宮『京のお伊勢さん』の紅葉」",
      url: "https://totteoki.kyoto.travel/54156/",
    },
    {
      label: "まっぷる「京都でお参りしたい神社 7選」",
      url: "https://www.mapple.net/original/294253/",
    },
  ],
  checkedAt: "2026-12-05",
};
