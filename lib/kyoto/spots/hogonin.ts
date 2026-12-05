import type { KyotoSpot } from "../types";

// 宝厳院（天龍寺の塔頭。京都市右京区嵯峨天龍寺芒ノ馬場町36）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「宝厳院」・京都観光Navi紅葉情報「宝厳院」・京都観光Navi「秋の特別拝観【宝厳院】」、
// ニッポン旅マガジン「宝厳院」、るるぶ&more.「春・秋のみ特別公開される嵐山の宝厳院へ！」、まっぷる「宝厳院」で確かめた（2026-12-05）。
// 作庭者（策彦周良）はニッポン旅マガジンとるるぶ、本尊（十一面観音）はるるぶだけなので、出典名をつけて書く。
// 本堂のふすま絵は現代の作品なので写真はのせない。人が写る写真は使わない。料金・時間は書かない。

export const HOGONIN: KyotoSpot = {
  id: "hogonin",
  kind: "tera",
  name: "宝厳院",
  reading: "ほうごんいん",
  hitokoto:
    "嵐山にある天龍寺の塔頭。嵐山を借景にした回遊式の庭「獅子吼の庭」で知られ、ふだんは非公開で、春と秋の特別公開のときに拝観できる。",
  data: [
    ["始まり", "1461年（寛正2）、聖仲永光を開山にむかえて創建（京都観光Navi）"],
    ["宗派", "臨済宗（天龍寺の塔頭）"],
    ["今の場所へ", "2002年（平成14）"],
    ["場所", "京都市右京区嵯峨天龍寺芒ノ馬場町36"],
  ],
  image: {
    src: "/media/kyoto/hogonin.jpg",
    width: 1280,
    height: 853,
    alt: "赤やだいだい色の紅葉にかこまれた、かやぶき屋根",
    credit: {
      via: "Wikimedia Commons",
      author: "lumoplank",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Arashiyama,_Part_III-_Hogon-in_-_Arashiyama7516.jpg",
    },
  },
  official: {
    label: "京都観光Navi「宝厳院」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=600",
  },
  tour: [
    {
      src: "/media/kyoto/hogonin-t1.jpg",
      width: 1280,
      height: 853,
      alt: "かやぶき屋根の建物と、石だたみの小道",
      caption: "かやぶき屋根の建物",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Hogon-in_Kyoto_Japan01s3.jpg",
      },
    },
    {
      src: "/media/kyoto/hogonin-t2.jpg",
      width: 1280,
      height: 853,
      alt: "木々のあいだに広がる一面の苔",
      caption: "苔の庭",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Hogon-in_Kyoto_Japan07bs.jpg",
      },
    },
    {
      src: "/media/kyoto/hogonin-t3.jpg",
      width: 1280,
      height: 851,
      alt: "竹や柴でつくられた長い垣根と、砂利の道",
      caption: "柴の垣根",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Hogon-in_Kyoto_Japan03bs.jpg",
      },
    },
  ],
  points: [
    {
      title: "獅子吼の庭",
      body: "京都観光Naviによると、嵐山を借景にした回遊式の庭で、名所案内『都林泉名勝図会』にものっています。ニッポン旅マガジンとるるぶ&more.では、室町時代の禅僧・策彦周良がつくった庭とされています。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/hogonin-p0.jpg",
        width: 1280,
        height: 853,
        alt: "苔のあいだを流れる小川と、岩のある庭",
        caption: "獅子吼の庭",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source:
            "https://commons.wikimedia.org/wiki/File:Hogon-in_Kyoto_Japan02s3.jpg",
        },
      },
    },
    {
      title: "獅子岩",
      body: "ニッポン旅マガジンやるるぶ&more.によると、庭には獅子の顔のような形の「獅子岩」があります。京都観光Naviでは「巨岩」と書かれています。苔むした岩と紅葉の取りあわせも見どころです。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/hogonin-p1.jpg",
        width: 1280,
        height: 851,
        alt: "苔におおわれた大きな岩と、木の柵のある小道",
        caption: "庭の大きな岩",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source:
            "https://commons.wikimedia.org/wiki/File:Hogon-in_Kyoto_Japan05s3.jpg",
        },
      },
    },
    {
      title: "本堂のふすま絵",
      body: "京都観光Naviによると、本堂には、画家の田村能里子による障壁画「風河燦燦三三自在」があります。るるぶ&more.によると、ふすま絵は58枚です。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "細川頼之と移ってきた寺",
      body: "ニッポン旅マガジンなどでは、室町幕府の管領・細川頼之が創建したとされます。京都観光Naviによると、もとは上京区にあり、細川頼之の昭堂を寺にしたといわれます。応仁の乱の戦火にあうなどしたあと、豊臣秀吉の恩顧で再建されました。1972年（昭和47）からは天龍寺の塔頭・弘源寺の境内にあり、2002年（平成14）に今の場所に移って再興されました。",
    },
    {
      title: "十一面観音と三十三体の観音",
      body: "るるぶ&more.によると、本尊は十一面観音菩薩で、三十三体の観世音菩薩もまつられています。",
    },
    {
      title: "約300本のカエデ",
      body: "るるぶ&more.によると、庭には約300本のカエデがあります。京都観光Naviの紅葉情報では、例年の見ごろは11月中旬〜下旬です。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "室町時代に始まる" },
    { key: "文化財", score: 3, why: "名所案内にのった庭" },
    { key: "歴史の舞台", score: 3, why: "室町幕府の管領・細川頼之ゆかり" },
    { key: "技", score: 4, why: "嵐山を借景にした回遊式の庭" },
    { key: "影響", score: 4, why: "嵐山の紅葉の名所" },
  ],
  compare: [
    {
      id: "tenryuji",
      text: "宝厳院は、天龍寺の塔頭（境内や周りにある小さな寺）のひとつです。",
    },
    {
      id: "jojakkoji",
      text: "常寂光寺も嵐山・嵯峨野の紅葉の名所です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "宝厳院の庭の名前は？",
      choices: ["獅子吼の庭", "曹源池庭園", "方丈庭園", "鶴亀の庭"],
      answer: 0,
      reveal: "獅子吼の庭です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "庭の借景になっている山は？",
      choices: ["嵐山", "比叡山", "大文字山", "愛宕山"],
      answer: 0,
      reveal: "嵐山です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "宝厳院が今の場所に移ったのは何年？",
      choices: ["2002年", "1461年", "1972年", "1895年"],
      answer: 0,
      reveal: "2002年（平成14）です。",
    },
  ],
  quiz: [
    {
      q: "宝厳院の開山はだれですか。",
      a: "聖仲永光",
      why: "1461年（寛正2）に開山にむかえた（京都観光Navi）。",
    },
    {
      q: "獅子吼の庭がのった名所案内は何ですか。",
      a: "『都林泉名勝図会』",
      why: "京都観光Navi、るるぶ&more.による。",
    },
    {
      q: "宝厳院は、どの寺の塔頭ですか。",
      a: "天龍寺",
      why: "京都観光Naviによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「宝厳院」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=600",
    },
    {
      label: "京都観光Navi 紅葉情報「宝厳院」",
      url: "https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1230",
    },
    {
      label: "京都観光Navi「秋の特別拝観【宝厳院】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=3699",
    },
    {
      label: "ニッポン旅マガジン「宝厳院」",
      url: "https://tabi-mag.jp/ky0556/",
    },
    {
      label: "るるぶ&more.「春・秋のみ特別公開される嵐山の宝厳院へ！」",
      url: "https://rurubu.jp/andmore/article/14787",
    },
    {
      label: "まっぷる「宝厳院」",
      url: "https://www.mapple.net/spot/26011019/",
    },
  ],
  checkedAt: "2026-12-05",
};
