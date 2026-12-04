import type { KyotoSpot } from "../types";

// 妙心寺。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は妙心寺 公式サイト、るるぶ&more.（スポット・記事）、ANA「Japan Travel Planner」妙心寺で確認（2026-12-03）。
// 全国の寺の数は資料で分かれる（約3300／3400）ので「3000をこえる」とする。浴室が使われた最後の年は資料の書き方が食いちがうので書かない。

export const MYOSHINJI: KyotoSpot = {
  id: "myoshinji",
  kind: "tera",
  name: "妙心寺",
  reading: "みょうしんじ",
  hitokoto:
    "花園法皇の離宮が禅寺になった、臨済宗最大の派の大本山。46の塔頭が並び、法堂の天井から「八方睨みの龍」が見下ろす。",
  data: [
    ["宗派", "臨済宗妙心寺派の大本山。全国に3000をこえる寺がある"],
    ["はじまり", "1337年（建武4年）、花園法皇が離宮を禅寺に改めた"],
    ["開山", "関山慧玄"],
    ["塔頭", "46"],
    ["国宝", "日本最古の銘をもつ梵鐘"],
    ["場所", "京都市右京区花園"],
  ],
  image: {
    src: "/media/kyoto/myoshinji.jpg",
    width: 1280,
    height: 853,
    alt: "妙心寺の仏殿。2重の屋根をもつ大きなお堂と松",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Myōshin-ji_Butsuden.jpg",
    },
  },
  official: {
    label: "妙心寺 公式サイト（拝観の案内はこちら）",
    url: "https://www.myoshinji.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/myoshinji-t1.jpg",
      width: 1280,
      height: 853,
      alt: "二重の屋根をもつ仏殿と、手前の大きな松",
      caption: "仏殿",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:My%C5%8Dshin-ji_Butsuden.jpg",
      },
    },
    {
      src: "/media/kyoto/myoshinji-t2.jpg",
      width: 1280,
      height: 853,
      alt: "上が丸くとがった形の、木の格子の窓",
      caption: "仏殿と法堂の窓の形",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:My%C5%8Dshin-ji_ouverture.jpg",
      },
    },
    {
      src: "/media/kyoto/myoshinji-t3.jpg",
      width: 1280,
      height: 851,
      alt: "夜の法堂。五色の幕がかかり、中から明かりがもれる",
      caption: "夜の法堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Tomomarusan",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Myoshinji-temple_Hoden001.JPG",
      },
    },
  ],
  points: [
    {
      title: "八方睨みの龍",
      body: "法堂の天井の「雲龍図」は狩野探幽が約8年かけて描き、1656年に完成しました。直径約12メートルの円の中の龍は、どこから見ても目が合うことから「八方睨みの龍」とよばれます。",
      kata: ["sakuhin"],
    },
    {
      title: "一直線の伽藍と46の塔頭",
      body: "勅使門・三門・仏殿・法堂が南から一直線にならび、三門・仏殿・法堂は重要文化財です。そのまわりに46の塔頭が並び、境内は東西約500メートル、南北約600メートルあります。",
      kata: ["tatemono", "ricchi"],
      image: {
        src: "/media/kyoto/myoshinji-p1.jpg",
        width: 1280,
        height: 853,
        alt: "黒っぽい大きなお堂が手前からおくへならび、遠くに朱色の門が見える",
        caption: "一直線にならぶお堂。おくに朱色の三門",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source:
            "https://commons.wikimedia.org/wiki/File:Myoshinji03n2040.jpg",
        },
      },
    },
    {
      title: "日本最古の銘の鐘",
      body: "法堂の梵鐘は、文武天皇2年の銘をもつ日本最古の鐘で、国宝です。音色から「黄鐘調の鐘」ともよばれます。いまは撞けませんが、録音を堂内で聴くことができます。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "明智風呂",
      body: "浴室（重要文化財）は「明智風呂」とよばれ、明智光秀の叔父・密宗和尚が光秀の菩提をとむらうために建てたとされます。いまの建物は1656年に建て直されたものです。仏殿には光秀の位牌もまつられています。",
    },
    {
      title: "焼けても立ち直った寺",
      body: "妙心寺は、応永の乱で寺の土地を取り上げられ、応仁の乱で焼けましたが、そのたびに立ち直りました。",
    },
    {
      title: "塔頭の庭",
      body: "塔頭の退蔵院には、狩野元信の作と伝わる「元信の庭」と、1963年に造られた「余香苑」があり、国宝の水墨画「瓢鮎図」を持っています。東林院は樹齢300年の沙羅双樹で知られます。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1337年に開かれた" },
    {
      key: "文化財",
      score: 5,
      why: "国宝の梵鐘。三門・仏殿・法堂・浴室が重要文化財",
    },
    {
      key: "歴史の舞台",
      score: 4,
      why: "花園法皇の離宮。明智光秀ゆかりの浴室",
    },
    { key: "技", score: 5, why: "探幽の八方睨みの龍" },
    { key: "影響", score: 5, why: "臨済宗最大の派の大本山" },
  ],
  compare: [
    {
      id: "daitokuji",
      text: "大徳寺の法堂にも探幽の雲龍図があり、こちらは「鳴龍」。妙心寺の開山・関山慧玄は、大徳寺の開山・宗峰妙超の弟子です。2つの寺の龍を比べましょう。",
    },
    {
      id: "nanzenji",
      text: "南禅寺は亀山法皇の離宮から、妙心寺は花園法皇の離宮から寺になりました。上皇・法皇と禅寺のつながりを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "法堂の天井の龍を、場所を変えながら見上げよう。どうなる？",
      choices: [
        "どこから見ても目が合う",
        "見る場所で色が変わる",
        "鳴き声のような音がする",
        "龍が2匹に見える",
      ],
      answer: 0,
      reveal:
        "どこから見ても目が合う。「八方睨みの龍」とよばれ、狩野探幽が描きました。",
    },
    {
      id: "m2",
      kind: "find",
      task: "浴室を見つけよう。この建物のもう1つの名前は？",
      choices: ["明智風呂", "太閤風呂", "利休風呂", "信長風呂"],
      answer: 0,
      reveal: "明智風呂。明智光秀の菩提をとむらうために建てたとされます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "境内の地図を見よう。塔頭はいくつある？",
      choices: ["12", "22", "46", "108"],
      answer: 2,
      reveal: "46。境内は東西約500メートル、南北約600メートルあります。",
    },
  ],
  quiz: [
    {
      q: "法堂の天井の龍が「八方睨みの龍」とよばれるのはなぜですか。",
      a: "どこから見ても目が合うから",
      why: "狩野探幽が約8年かけて描いた。",
    },
    {
      q: "妙心寺の塔頭は、いくつありますか。",
      a: "46",
      why: "勅使門・三門・仏殿・法堂のまわりに並ぶ。",
    },
    {
      q: "「明智風呂」とよばれる建物は何ですか。",
      a: "浴室",
      why: "明智光秀の菩提をとむらうために建てられたとされる。重要文化財。",
    },
  ],
  sources: [
    { label: "妙心寺 公式サイト", url: "https://www.myoshinji.or.jp/" },
    {
      label: "るるぶ&more.「妙心寺」（スポット）",
      url: "https://rurubu.jp/andmore/spot/80027197",
    },
    {
      label: "るるぶ&more.「妙心寺」（記事）",
      url: "https://rurubu.jp/andmore/article/21818",
    },
    {
      label: "ANA Japan Travel Planner「妙心寺」",
      url: "https://www.ana.co.jp/ja/jp/japan-travel-planner/kyoto/0000019.html",
    },
  ],
  checkedAt: "2026-12-03",
};
