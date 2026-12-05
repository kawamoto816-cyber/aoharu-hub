import type { KyotoSpot } from "../types";

// 妙蓮寺（本門法華宗の大本山。京都市上京区寺之内通大宮東入）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「妙蓮寺」（観光スポットと駒札）、まっぷる「妙蓮寺」、じゃらん「妙蓮寺」（編集の説明だけ）、
// るるぶ&more.「除夜の鐘（妙蓮寺）」（寺の説明だけ）で確かめた（2026-12-05）。
// 始まりの年は、1294年（観光スポット・じゃらん・るるぶ）と1295年（駒札）で資料がちがうので、出典名をつけて書く。
// 長谷川等伯一派の障壁画の場所（収蔵庫か、玄関・奥書院か）も資料がちがうので、場所は書かずに出典名をつける。料金・時間は書かない。

export const MYORENJI: KyotoSpot = {
  id: "myorenji",
  kind: "tera",
  name: "妙蓮寺",
  reading: "みょうれんじ",
  hitokoto:
    "西陣にある本門法華宗の大本山。徳川家康が賛をよせたと伝わる「妙蓮寺椿」と、「十六羅漢の石庭」で知られる。",
  data: [
    ["始まり", "1294年（永仁2）、日像上人を開基として創建"],
    ["宗派", "本門法華宗（大本山）"],
    ["今の場所へ", "1587年（天正15）、豊臣秀吉の聚楽第づくりのとき"],
    ["場所", "京都市上京区寺之内通大宮東入"],
  ],
  image: {
    src: "/media/kyoto/myorenji.jpg",
    width: 1280,
    height: 845,
    alt: "石柱にはさまれた瓦屋根の山門と、石だたみの参道",
    credit: {
      via: "Wikimedia Commons",
      author: "Atelier Verde",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Myoren-ji_Temple_140516NI2.JPG",
    },
  },
  official: {
    label: "京都観光Navi「妙蓮寺」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=473",
  },
  tour: [
    {
      src: "/media/kyoto/myorenji-t1.jpg",
      width: 1024,
      height: 768,
      alt: "石だたみの参道の先にある山門と、案内の板",
      caption: "参道と山門",
      credit: {
        via: "Wikimedia Commons",
        author: "Keisuke Mutoh",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Myoren-ji_temple,_Kamigyo,_Kyoto_-_Aug_29,_2010_(1).jpg",
      },
    },
  ],
  points: [
    {
      title: "妙蓮寺椿",
      body: "京都観光Naviによると、境内の椿を愛でて徳川家康が賛をよせたという「妙蓮寺椿」が有名です。朱紅色の一重の花をつけ、「紅妙蓮寺」ともよばれます。早咲きで、11月から次の年の3月末まで咲き続けます。",
      kata: ["niwa"],
    },
    {
      title: "十六羅漢の石庭",
      body: "京都観光Naviとじゃらんの説明によると、眺めて楽しむ石庭で、「十六羅漢の石庭」とよばれます。お釈迦さまを中心にした枯山水で、置いた石を十六羅漢に見立てています。豊臣秀吉からさずかったと伝わる「臥牛石」もあります。",
      kata: ["niwa"],
    },
    {
      title: "本堂",
      body: "京都観光Naviの駒札によると、いまの建物は、天明の大火のあとに建てなおされたものです。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/myorenji-p2.jpg",
        width: 1280,
        height: 847,
        alt: "大きな瓦屋根の本堂の正面",
        caption: "本堂",
        credit: {
          via: "Wikimedia Commons",
          author: "Atelier Verde",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Myoren-ji_Temple_140516NI1.JPG",
        },
      },
    },
    {
      title: "鐘楼",
      body: "るるぶ&more.によると、天明の大火で焼け残った鐘楼は、すそが袴のように広がる「袴腰」の形で、江戸時代を代表する建物とされています。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/myorenji-p3.jpg",
        width: 1280,
        height: 851,
        alt: "すそが広がった形の鐘楼と、奥の本堂",
        caption: "鐘楼（右）と本堂（左）",
        credit: {
          via: "Wikimedia Commons",
          author: "Atelier Verde",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Myoren-ji_Temple_140516NI3.JPG",
        },
      },
    },
  ],
  stories: [
    {
      title: "柳寺から妙蓮寺へ",
      body: "京都観光Naviの駒札によると、1295年（永仁3）、柳屋仲興道妙蓮という人が、西洞院五条の家を寺に改めて「柳寺」とよんだのが始まりです（観光スポットのページやじゃらんでは、創建は1294年）。そのあと場所をうつして妙蓮寺と名を改めました。",
    },
    {
      title: "等伯一派の障壁画",
      body: "京都観光Naviとじゃらんによると、長谷川等伯一派の筆による障壁画（松桜図など）を持っています。まっぷるによると、奥書院には幸野楳渓の「四季の襖絵」もあります。駒札では、本阿弥光悦の筆になる「立正安国論」（重要文化財）も寺宝としてあげられています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "鎌倉時代の終わりに始まる" },
    { key: "文化財", score: 4, why: "等伯一派の障壁画、光悦の立正安国論" },
    { key: "歴史の舞台", score: 4, why: "秀吉の聚楽第づくりで今の場所へ" },
    { key: "技", score: 4, why: "十六羅漢の石庭と袴腰の鐘楼" },
    { key: "影響", score: 3, why: "名木「妙蓮寺椿」" },
  ],
  compare: [
    {
      id: "honpoji",
      text: "本法寺も寺之内のあたりにあり、長谷川等伯ゆかりの寺です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "石庭の置石は、だれに見立てられている？",
      choices: ["十六羅漢", "七福神", "十二支", "四天王"],
      answer: 0,
      reveal: "十六羅漢。だから「十六羅漢の石庭」とよばれます。",
    },
    {
      id: "m2",
      kind: "find",
      task: "鐘楼の下の部分は、どんな形？",
      choices: [
        "すそが広がる袴の形",
        "まっすぐな柱だけ",
        "石の台だけ",
        "丸いつつの形",
      ],
      answer: 0,
      reveal: "袴腰。すそが袴のように広がっています。",
    },
    {
      id: "m3",
      kind: "read",
      task: "妙蓮寺椿の別の名前は？",
      choices: ["紅妙蓮寺", "白妙蓮寺", "黄妙蓮寺", "妙蓮桜"],
      answer: 0,
      reveal: "紅妙蓮寺。朱紅色の一重の花をつけます。",
    },
  ],
  quiz: [
    {
      q: "妙蓮寺を開いた（開基とされる）のはだれですか。",
      a: "日像上人",
      why: "まっぷるによると、日蓮聖人の孫弟子。",
    },
    {
      q: "妙蓮寺が今の場所にうつったのは、だれの何のときですか。",
      a: "豊臣秀吉の聚楽第づくりのとき（1587年）",
      why: "京都観光Naviの駒札による。",
    },
    {
      q: "妙蓮寺椿は、いつごろ咲きますか。",
      a: "11月から次の年の3月末まで",
      why: "早咲きの椿（京都観光Navi）。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「妙蓮寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=473",
    },
    {
      label: "京都観光Navi「妙蓮寺」（駒札）",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=96",
    },
    {
      label: "まっぷる「妙蓮寺」",
      url: "https://www.mapple.net/spot/26002926/",
    },
    {
      label: "じゃらん「妙蓮寺」（編集の説明）",
      url: "https://www.jalan.net/kankou/spt_26102ag2130013068/",
    },
    {
      label: "るるぶ&more.「除夜の鐘（妙蓮寺）」",
      url: "https://rurubu.jp/andmore/spot/20003446",
    },
  ],
  checkedAt: "2026-12-05",
};
