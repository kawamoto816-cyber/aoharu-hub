import type { KyotoSpot } from "../types";

// 泉涌寺（京都市東山区）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は文化庁広報誌「ぶんかる」文化財のトビラ032（2017年、京都国立博物館の特集陳列「皇室の御寺 泉涌寺」の紹介）、るるぶ&more.（スポット・2022年の記事）で確認（2026-12-03）。
// はじまりは「俊芿の開創」（文化庁）と「855年の仙遊寺が前身」（るるぶ）を並べて書く。宗派・公式サイトは今回の資料で確かめられなかった。

export const SENNYUJI: KyotoSpot = {
  id: "sennyuji",
  kind: "tera",
  name: "泉涌寺",
  reading: "せんにゅうじ",
  formal: "御寺（みてら）泉涌寺",
  hitokoto:
    "宋で学んだ俊芿が、宋の寺を手本に開いた寺。皇室の菩提寺として「御寺」とよばれる。",
  data: [
    ["開いた人", "俊芿（1166〜1227年）。鎌倉時代、約800年前"],
    ["前身", "855年に建てられた仙遊寺とされる"],
    ["名前の由来", "境内の一角から清水がわき出たことから"],
    ["御寺", "鎌倉時代から幕末まで、歴代天皇の葬儀を行った皇室の菩提寺"],
    ["仏殿", "1668年に徳川家綱が再興。重要文化財"],
    ["場所", "京都市東山区"],
  ],
  image: {
    src: "/media/kyoto/sennyuji.jpg",
    width: 1280,
    height: 853,
    alt: "泉涌寺のお堂。2重の屋根をもつ建物",
    credit: {
      via: "Wikimedia Commons",
      author: "John Gillespie",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:2015-10-15_Sennyū-ji_Temple,_Kyoto.jpg",
    },
  },
  official: {
    label: "泉涌寺の紹介（文化庁広報誌「ぶんかる」）",
    url: "https://www.bunka.go.jp/prmagazine/rensai/bunkazai/bunkazai_032.html",
  },
  tour: [
    {
      src: "/media/kyoto/sennyuji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "白いへいのあいだに立つ、瓦屋根の大きな門",
      caption: "大門",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
        source: "https://commons.wikimedia.org/wiki/File:Sennyuji_daimon.jpg",
      },
    },
    {
      src: "/media/kyoto/sennyuji-t2.jpg",
      width: 1280,
      height: 961,
      alt: "松と山を背にした、かざりのある屋根の建物",
      caption: "境内の建物",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Sennyuji_(Higashiyama_Kyoto)_Temple_hdsr_S5_21.jpg",
      },
    },
    {
      src: "/media/kyoto/sennyuji-t3.jpg",
      width: 1280,
      height: 961,
      alt: "砂利の広場のおくに立つ、瓦屋根の門",
      caption: "境内の門",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Sennyuji_(Higashiyama_Kyoto)_Temple_hdsr_S5_18.jpg",
      },
    },
  ],
  points: [
    {
      title: "宋で学んだ僧の寺",
      body: "俊芿は1199年に宋（いまの中国）に渡り、12年間、律を中心に禅や天台を学んで帰国しました。泉涌寺は、宋の寺院を手本に建てられました。",
      kata: ["tatemono", "ricchi"],
    },
    {
      title: "下っていく参道",
      body: "京都御所から移したとされる大門（重要文化財）をくぐると、参道を下った先に仏殿があります。仏殿は1668年に徳川家綱が再興したもので、狩野探幽の天井絵があり、運慶作と伝わる三尊仏がまつられています。",
      kata: ["tatemono", "butsuzo"],
      image: {
        src: "/media/kyoto/sennyuji-p1.jpg",
        width: 1280,
        height: 851,
        alt: "二重の屋根をもつ大きな仏殿。おくにもう1つのお堂がつづく",
        caption: "仏殿と、おくの舎利殿",
        credit: {
          via: "Wikimedia Commons",
          author: "Saigen Jiro",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Sen-nyu-ji,_butsuden_and_shariden.JPG",
        },
      },
    },
    {
      title: "楊貴妃観音",
      body: "観音堂の観音菩薩坐像（楊貴妃観音、重要文化財）は、1255年に中国から伝わったとされます。唐の玄宗皇帝が楊貴妃の冥福を祈って造らせたと伝わります。色あざやかな彩色が残っています。",
      kata: ["butsuzo", "sakuhin"],
    },
  ],
  stories: [
    {
      title: "皇室の御寺",
      body: "後鳥羽上皇が俊芿に帰依したことに始まり、1224年に後堀河天皇の願いの寺となりました。四条天皇の葬儀がここで行われてから、皇室との結びつきが強くなったと考えられています。",
    },
    {
      title: "天皇の遺品",
      body: "寺には、歴代天皇が大切にした品や肖像画が多く残っています。俊芿が書いた「附法状」は国宝です。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "855年の仙遊寺が前身とされ、鎌倉時代に開創" },
    {
      key: "文化財",
      score: 5,
      why: "附法状（国宝）、仏殿・大門・楊貴妃観音（重要文化財）",
    },
    { key: "歴史の舞台", score: 5, why: "鎌倉時代から幕末までの皇室の菩提寺" },
    { key: "技", score: 4, why: "宋の様式と、彩色の残る楊貴妃観音" },
    { key: "影響", score: 4, why: "「御寺」とよばれる皇室ゆかりの寺" },
  ],
  compare: [
    {
      id: "tofukuji",
      text: "泉涌寺と東福寺は、どちらも東山区の寺で、開いた僧が宋とかかわりがあります。伽藍のつくりを比べましょう。",
    },
    {
      id: "manpukuji",
      text: "泉涌寺は宋の寺を、萬福寺は明の寺を手本にしました。中国の時代のちがいで、建物がどう変わるかを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "大門をくぐって仏殿へ向かおう。参道はどうなっている？",
      choices: ["下っていく", "上っていく", "平らにつづく", "橋をわたる"],
      answer: 0,
      reveal: "下っていく。参道を下った先に仏殿があります。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。1668年に仏殿を再興した将軍はだれ？",
      choices: ["徳川家康", "徳川家光", "徳川家綱", "徳川綱吉"],
      answer: 2,
      reveal: "徳川家綱。仏殿には狩野探幽の天井絵があります。",
    },
    {
      id: "m3",
      kind: "read",
      task: "「楊貴妃観音」は、どこの国から伝わったとされる？",
      choices: ["インド", "中国", "朝鮮", "ベトナム"],
      answer: 1,
      reveal: "中国。1255年に伝わったとされ、色あざやかな彩色が残っています。",
    },
  ],
  quiz: [
    {
      q: "泉涌寺が「御寺（みてら）」とよばれるのはなぜですか。",
      a: "皇室の菩提寺で、歴代天皇の葬儀を行ったから",
      why: "鎌倉時代から幕末まで。",
    },
    {
      q: "「泉涌寺」という名前は、何から来ていますか。",
      a: "境内から清水がわき出たこと",
      why: "前身は仙遊寺という名前だった。",
    },
    {
      q: "楊貴妃観音は、どこから伝わったとされますか。",
      a: "中国（1255年）",
      why: "唐の玄宗皇帝が楊貴妃のために造らせたと伝わる。",
    },
  ],
  sources: [
    {
      label: "文化庁広報誌「ぶんかる」文化財のトビラ032「皇室の御寺 泉涌寺」",
      url: "https://www.bunka.go.jp/prmagazine/rensai/bunkazai/bunkazai_032.html",
    },
    {
      label: "るるぶ&more.「御寺 泉涌寺」",
      url: "https://rurubu.jp/andmore/spot/80026802/",
    },
    {
      label: "るるぶ&more.「泉涌寺の楊貴妃観音像」の記事（2022年）",
      url: "https://rurubu.jp/andmore/article/15659",
    },
  ],
  checkedAt: "2026-12-03",
};
