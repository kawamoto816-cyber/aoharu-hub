import type { KyotoSpot } from "../types";

// 熊野神社（京都市左京区聖護院山王町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 公式サイトは見つからなかったので、京都市の紹介資料（PDF）と、ニッポン旅マガジン（「熊野神社」「京都三熊野」）で確かめた（2026-12-05）。
// 八ッ橋・節分のお札・「三熊野の最古社」は京都市の資料だけなので、本文に「京都市の資料によると」とつける。
// 聖護院の鎮守になったこと・祭神は旅マガジンだけなので、出典名をつける。料金・時間は書かない。

export const KUMANOJINJA: KyotoSpot = {
  id: "kumanojinja",
  kind: "jinja",
  name: "熊野神社",
  reading: "くまのじんじゃ",
  hitokoto:
    "811年、修験者の日圓が、紀州（和歌山県）の熊野の神をまねいたのが始まりとされる神社。「京都三熊野」の1つで、「権現さん」とよばれる。八ッ橋の発祥の地としても知られる。",
  data: [
    ["始まり", "811年（弘仁2年）、日圓が熊野の神をまねいた"],
    ["京都三熊野", "熊野若王子神社・新熊野神社とならぶ。熊野速玉大社にあたる"],
    ["本殿", "1835年に、下鴨神社の古い本殿をうつしたもの"],
    ["場所", "京都市左京区聖護院山王町"],
  ],
  image: {
    src: "/media/kyoto/kumanojinja.jpg",
    width: 1280,
    height: 850,
    alt: "しめなわのかかった、反りのある屋根の拝殿",
    credit: {
      via: "Wikimedia Commons",
      author: "Asturio Cantabrio",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Kumano_Shrine_Sakyo-ku,_Kyoto_ac.JPG",
    },
  },
  official: {
    label: "京都市「熊野神社」（紹介資料）",
    url: "https://www.city.kyoto.lg.jp/tokei/cmsfiles/contents/0000305/305675/i02kumano.pdf",
  },
  tour: [
    {
      src: "/media/kyoto/kumanojinja-t1.jpg",
      width: 1280,
      height: 960,
      alt: "白い石の鳥居と「熊野神社」の石の碑",
      caption: "入り口の鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "Brakeet",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kyoto_Kumano-jinja_001.jpg",
      },
    },
    {
      src: "/media/kyoto/kumanojinja-t2.jpg",
      width: 1280,
      height: 960,
      alt: "木々の間の石だたみの参道と、朱色の小さな社",
      caption: "境内の参道",
      credit: {
        via: "Wikimedia Commons",
        author: "Brakeet",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kyoto_Kumano-jinja_004.jpg",
      },
    },
  ],
  points: [
    {
      title: "下鴨神社からきた本殿",
      body: "京都市の資料によると、いまの本殿は、1835年（天保6年）の下鴨神社の式年遷宮のとき、下鴨神社の古い本殿をうつしたものです。",
      kata: ["tatemono"],
    },
    {
      title: "八ッ橋のふるさと",
      body: "京都市の資料によると、熊野神社は八ッ橋の発祥の地としても知られ、境内には、八ッ橋の「中興の祖」（おとろえていたものを、ふたたびさかんにした人）の銅像があります。",
      kata: ["kurashi"],
    },
    {
      title: "節分の火の用心のお札",
      body: "京都市の資料によると、節分の日に「火の用心のお札」を受ける風習があり、多くの人でにぎわいます。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "京都三熊野でいちばん古い",
      body: "京都市の資料によると、熊野神社は、新熊野神社・熊野若王子神社とならぶ「京都三熊野」のうち、いちばん古い神社です。熊野の3つの大社のうち、熊野速玉大社にあたります。",
    },
    {
      title: "聖護院の守り神",
      body: "旅マガジンによると、1090年（寛治4年）、白河上皇が聖護院をつくると、熊野神社はその守り神（鎮守社）になりました。",
    },
    {
      title: "焼けて、よみがえる",
      body: "応仁の乱で社殿が焼け、あれはてました。1666年（寛文6年）、聖護院の道寛法親王が、神社をたてなおしました。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "811年に始まったとされる。京都三熊野で最古" },
    { key: "文化財", score: 2, why: "指定文化財は資料で確かめられなかった" },
    { key: "歴史の舞台", score: 4, why: "聖護院の鎮守社" },
    { key: "技", score: 3, why: "下鴨神社からうつした本殿" },
    { key: "影響", score: 4, why: "八ッ橋の発祥の地として知られる" },
  ],
  compare: [
    {
      id: "nyakuoji",
      text: "熊野若王子神社も「京都三熊野」の1つです。2つの神社の始まりの年と、まねいた熊野の神を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "熊野神社は、熊野の3つの大社のうち、どれにあたる？",
      choices: ["熊野速玉大社", "熊野本宮大社", "熊野那智大社", "伊勢神宮"],
      answer: 0,
      reveal: "熊野速玉大社。京都三熊野の1つです。",
    },
    {
      id: "m2",
      kind: "find",
      task: "境内で、銅像をさがそう。何にゆかりのある人の像？",
      choices: ["八ッ橋", "茶の湯", "生け花", "能"],
      answer: 0,
      reveal: "八ッ橋。八ッ橋の「中興の祖」の銅像です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "いまの本殿は、どの神社からうつされた？",
      choices: ["下鴨神社", "八坂神社", "平安神宮", "上賀茂神社"],
      answer: 0,
      reveal: "下鴨神社。1835年にうつされました。",
    },
  ],
  quiz: [
    {
      q: "熊野神社が始まったのは何年とされますか。",
      a: "811年（弘仁2年）",
      why: "日圓が紀州の熊野の神をまねいた。",
    },
    {
      q: "熊野神社は、京都でどんなお菓子の発祥の地として知られますか。",
      a: "八ッ橋",
      why: "京都市の資料による。",
    },
    {
      q: "熊野神社は、どの寺の守り神（鎮守社）になりましたか。",
      a: "聖護院",
      why: "ニッポン旅マガジンによる。",
    },
  ],
  sources: [
    {
      label: "京都市「熊野神社」（紹介資料）",
      url: "https://www.city.kyoto.lg.jp/tokei/cmsfiles/contents/0000305/305675/i02kumano.pdf",
    },
    {
      label: "ニッポン旅マガジン「熊野神社」",
      url: "https://tabi-mag.jp/ky0617/",
    },
    {
      label: "ニッポン旅マガジン「京都三熊野」",
      url: "https://tabi-mag.jp/kumanoshrine-kyoto/",
    },
  ],
  checkedAt: "2026-12-05",
};
