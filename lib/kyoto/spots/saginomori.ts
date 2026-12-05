import type { KyotoSpot } from "../types";

// 鷺森神社（京都市左京区修学院宮ノ脇町16）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「鷺森神社」・京都観光Navi「エリア別観光情報 一乗寺・修学院」、ニッポン旅マガジン「鷺森神社」、
// まっぷる「修学院・白川通りで必ず寄りたい！おすすめの人気神社スポット」（鷺森神社の項）で確かめた（2026-12-05）。クチコミは使わない。
// 移る前の場所は「修学院離宮地」（京都観光Navi）と「赤山禅院の近く→修学院離宮のある山中」（ニッポン旅マガジン）で書き方がちがうので、出典名をつけて書く。
// 人が写る写真は使わない。料金・時間は書かない。

export const SAGINOMORI: KyotoSpot = {
  id: "saginomori",
  kind: "jinja",
  name: "鷺森神社",
  reading: "さぎのもりじんじゃ",
  hitokoto:
    "修学院にある、修学院・山端の土地の神（産土神）をまつる神社。参道はカエデの並木で、かくれた紅葉の名所として知られる。",
  data: [
    ["始まり", "平安時代の貞観年間（859〜877）と伝わる"],
    ["まつる神", "スサノオノミコト"],
    ["今の場所へ", "1689年（元禄2）（京都観光Navi）"],
    ["場所", "京都市左京区修学院宮ノ脇町16"],
  ],
  image: {
    src: "/media/kyoto/saginomori.jpg",
    width: 1280,
    height: 960,
    alt: "石段の上にある、そりかえった屋根の拝殿",
    credit: {
      via: "Wikimedia Commons",
      author: "shiro524",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Haiden,_Saginomori_Jinja_20150219152420.jpg",
    },
  },
  official: {
    label: "京都観光Navi「鷺森神社」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=303",
  },
  tour: [
    {
      src: "/media/kyoto/saginomori-t1.jpg",
      width: 1280,
      height: 960,
      alt: "四方が開いた、屋根のある舞台",
      caption: "舞殿",
      credit: {
        via: "Wikimedia Commons",
        author: "shiro524",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Maidono,_Saginomori_Jinja_20150219152342.jpg",
      },
    },
    {
      src: "/media/kyoto/saginomori-t2.jpg",
      width: 1280,
      height: 1044,
      alt: "しめなわと鈴のある拝殿の正面",
      caption: "拝殿",
      credit: {
        via: "Wikimedia Commons",
        author: "mariemon",
        license: "CC BY 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
        source: "https://commons.wikimedia.org/wiki/File:Saginomoki7318.jpg",
      },
    },
    {
      src: "/media/kyoto/saginomori-t3.jpg",
      width: 960,
      height: 1280,
      alt: "朱色の柵にかこまれた大きな杉の木",
      caption: "境内の杉",
      credit: {
        via: "Wikimedia Commons",
        author: "shiro524",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Sugi,_Saginomori_Jinja_20150219152404.jpg",
      },
    },
  ],
  points: [
    {
      title: "カエデの参道",
      body: "ニッポン旅マガジンによると、鳥居から本殿へ続く参道の両側はカエデの並木で、空をおおうような紅葉が見られます。まっぷるによると、200mにおよぶ西参道は、かくれた紅葉の名所です。",
      kata: ["ricchi"],
    },
    {
      title: "八重垣の石",
      body: "京都観光Naviによると、境内の「八重垣」の石にふれると、夫婦円満や良い縁にめぐまれるといわれます。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/saginomori-p1.jpg",
        width: 960,
        height: 1280,
        alt: "しめなわをまいた大きな石と、「八重垣」の立札",
        caption: "八重垣の石",
        credit: {
          via: "Wikimedia Commons",
          author: "mariemon",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source: "https://commons.wikimedia.org/wiki/File:Saginomori7321.jpg",
        },
      },
    },
    {
      title: "さんよれ祭",
      body: "京都観光Naviによると、5月5日の「さんよれ祭」では、着物に紅たすき、菅笠すがたの少年たちが、神輿といっしょに町をねり歩きます。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "鷺が集まった森",
      body: "ニッポン旅マガジンによると、神の使いである鷺がこの森にたくさん集まっていたことが、名前の由来と伝えられています。",
    },
    {
      title: "修学院離宮ができて移った",
      body: "京都観光Naviによると、もとは修学院離宮の地にまつられていて、1689年（元禄2）に今の場所に移りました。ニッポン旅マガジンでは、もとは赤山禅院の近くにあり、応仁の乱のあと修学院離宮のある山中に移り、離宮ができたため元禄年間に今の場所に移ったと書かれています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "平安時代の貞観年間と伝わる" },
    {
      key: "文化財",
      score: 2,
      why: "昭和に再建された社殿（ニッポン旅マガジン）",
    },
    { key: "歴史の舞台", score: 3, why: "修学院離宮とのつながり" },
    { key: "技", score: 3, why: "カエデの並木の参道" },
    { key: "影響", score: 3, why: "修学院・山端の産土神" },
  ],
  compare: [
    {
      id: "sekizanzenin",
      text: "京都観光Naviによると、鷺森神社は赤山禅院とともに紅葉の名所に数えられます。さんよれ祭の行列も赤山禅院から出発します。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "参道の両側にならんでいる木は？",
      choices: ["カエデ", "マツ", "スギ", "イチョウ"],
      answer: 0,
      reveal: "カエデの並木です。秋には紅葉します。",
    },
    {
      id: "m2",
      kind: "find",
      task: "ふれると良い縁にめぐまれるといわれる石の名前は？",
      choices: ["八重垣", "恋占いの石", "撫で石", "力石"],
      answer: 0,
      reveal: "八重垣です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "鷺森神社の名前の由来になった鳥は？",
      choices: ["鷺", "鶴", "鳶", "烏"],
      answer: 0,
      reveal: "鷺です。神の使いの鷺がこの森に集まっていたと伝わります。",
    },
  ],
  quiz: [
    {
      q: "鷺森神社にまつられている神はだれですか。",
      a: "スサノオノミコト",
      why: "京都観光Navi、まっぷるによる。",
    },
    {
      q: "鷺森神社が今の場所に移ったのは何年ですか。",
      a: "1689年（元禄2）",
      why: "京都観光Naviによる。",
    },
    {
      q: "さんよれ祭は何月何日ですか。",
      a: "5月5日",
      why: "京都観光Naviによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「鷺森神社」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=303",
    },
    {
      label: "京都観光Navi「エリア別観光情報 一乗寺・修学院」",
      url: "https://ja.kyoto.travel/area/area15.php",
    },
    {
      label: "ニッポン旅マガジン「鷺森神社」",
      url: "https://tabi-mag.jp/ky0042/",
    },
    {
      label:
        "まっぷる「修学院・白川通りで必ず寄りたい！おすすめの人気神社スポット」",
      url: "https://www.mapple.net/region/a0502010403_g04030302/spot/",
    },
  ],
  checkedAt: "2026-12-05",
};
