import type { KyotoSpot } from "../types";

// 京都ゑびす神社（恵美須神社。京都市東山区大和大路通四条下ル小松町125）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「恵美須神社」・「十日ゑびす大祭（初ゑびす）【京都ゑびす神社】」・「二十日ゑびす大祭【京都ゑびす神社】」、
// ニッポン旅マガジン（tabi-mag）「京都ゑびす神社」・「日本三大えびすとは!?」（京都の項）、るるぶ&more.「恵美須神社」で確かめた（2026-12-05）。
// まつる神の名の書き方は資料によってちがう（八代言代主大神／八代事代主大神）ので、出典名をつけて書く。
// ゑびすさまの像などは新しい作品かもしれないので写真に使わない。座標が確かめられないので geo.ts には入れない。料金・時間は書かない。

export const EBISU: KyotoSpot = {
  id: "ebisu",
  kind: "jinja",
  name: "京都ゑびす神社",
  reading: "きょうとえびすじんじゃ",
  hitokoto:
    "建仁寺を開いた栄西が、寺の守り神として建てた神社。七福神のゑびす神をまつり、「日本三大ゑびす」のひとつとよばれる。1月の十日ゑびすと10月の二十日ゑびすで知られる。",
  data: [
    ["始まり", "1202年（建仁2）、栄西が建仁寺の鎮守として創建"],
    ["正式な名前", "恵美須神社"],
    ["まつる神", "ゑびす神（七福神のひとつ）"],
    ["場所", "京都市東山区大和大路通四条下ル小松町125"],
  ],
  image: {
    src: "/media/kyoto/ebisu.jpg",
    width: 1280,
    height: 853,
    alt: "石の鳥居と、そのおくの拝殿",
    credit: {
      via: "Wikimedia Commons",
      author: "Daderot",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Ebisu-jinja_-_Kyoto,_Japan_-_DSC07338.jpg",
    },
  },
  official: {
    label: "京都観光Navi「恵美須神社」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=495",
  },
  tour: [
    {
      src: "/media/kyoto/ebisu-t1.jpg",
      width: 1280,
      height: 853,
      alt: "屋根が大きく反った、四方が開いた建物",
      caption: "境内の建物",
      credit: {
        via: "Wikimedia Commons",
        author: "Daderot",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Ebisu-jinja_-_Kyoto,_Japan_-_DSC07340.jpg",
      },
    },
    {
      src: "/media/kyoto/ebisu-t2.jpg",
      width: 1280,
      height: 853,
      alt: "軒下に積まれた、たくさんの酒だる",
      caption: "奉納された酒だる",
      credit: {
        via: "Wikimedia Commons",
        author: "Daderot",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Ebisu-jinja_-_Kyoto,_Japan_-_DSC07344.jpg",
      },
    },
    {
      src: "/media/kyoto/ebisu-t3.jpg",
      width: 1280,
      height: 853,
      alt: "ちょうちんが下がる、境内の小さなお社",
      caption: "境内の小さなお社",
      credit: {
        via: "Wikimedia Commons",
        author: "Daderot",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Ebisu-jinja_-_Kyoto,_Japan_-_DSC07334.jpg",
      },
    },
  ],
  points: [
    {
      title: "十日ゑびす",
      body: "京都観光Naviによると、毎年1月8日から12日まで「十日ゑびす大祭（初ゑびす）」が行われ、吉兆笹が授けられます。神楽殿では、夜通し神楽が奉納されます。",
      kata: ["kurashi"],
    },
    {
      title: "二十日ゑびす",
      body: "京都観光Naviによると、10月19日・20日には「二十日ゑびす大祭」があります。十日ゑびすはゑびす大神を海に送る日、二十日ゑびすは海から迎える日とされています。",
      kata: ["kurashi"],
    },
    {
      title: "鳥居の福箕",
      body: "ニッポン旅マガジンによると、二の鳥居にはえびすさまの福箕がかざられていて、投げ入れたお賽銭が入ると願いがかなうといわれます。",
      kata: ["tatemono"],
    },
    {
      title: "肩をトントン",
      body: "ニッポン旅マガジンによると、拝殿の横には「優しくトントンと叩いてください」という表示があり、ゑびす神の肩をやさしくたたいてお参りするしきたりがあります。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "海で栄西を救ったゑびす神",
      body: "京都観光Naviとニッポン旅マガジンによると、栄西が宋（いまの中国）から帰る船で嵐にあったとき、海の上にあらわれたゑびす神に救われました。ニッポン旅マガジンによると、そこから「旅ゑびす」ともよばれ、交通安全の神としても信仰されています。",
    },
    {
      title: "日本三大ゑびす",
      body: "京都観光Naviによると、西宮神社、今宮神社（大阪）とともに「日本三大ゑびす」とよばれます。",
    },
    {
      title: "都七福神めぐり",
      body: "ニッポン旅マガジンによると、室町時代に京の都で始まったとされる「都七福神めぐり」で、ゑびす神の札所になっています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1202年、栄西が創建" },
    { key: "文化財", score: 2, why: "建仁寺の鎮守社" },
    { key: "歴史の舞台", score: 4, why: "栄西と建仁寺ゆかり" },
    { key: "技", score: 2, why: "鳥居の福箕" },
    { key: "影響", score: 5, why: "日本三大ゑびすのひとつとよばれる" },
  ],
  compare: [
    {
      id: "kenninji",
      text: "建仁寺は、栄西が開いた寺です。京都ゑびす神社は、その守り神として建てられました。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "二の鳥居にかざられているのは？",
      choices: ["福箕", "大きな鈴", "しめ縄だけ", "鏡"],
      answer: 0,
      reveal: "福箕。お賽銭が入ると願いがかなうといわれます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "京都ゑびす神社を建てたのはだれ？",
      choices: ["栄西", "空海", "最澄", "法然"],
      answer: 0,
      reveal: "栄西。建仁寺の守り神として建てました。",
    },
    {
      id: "m3",
      kind: "read",
      task: "十日ゑびすが行われるのは何月？",
      choices: ["1月", "4月", "7月", "10月"],
      answer: 0,
      reveal: "1月。8日から12日までです。",
    },
  ],
  quiz: [
    {
      q: "京都ゑびす神社は、どの寺の守り神として建てられましたか。",
      a: "建仁寺",
      why: "1202年、栄西が創建（京都観光Navi）。",
    },
    {
      q: "二十日ゑびすは、ゑびす大神をどうする日とされていますか。",
      a: "海から迎える日",
      why: "十日ゑびすは海に送る日（京都観光Navi）。",
    },
    {
      q: "ゑびす神に救われた栄西の話から、何とよばれるようになりましたか。",
      a: "旅ゑびす",
      why: "交通安全の神としても信仰される（ニッポン旅マガジン）。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「恵美須神社」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=495",
    },
    {
      label: "京都観光Navi「十日ゑびす大祭（初ゑびす）【京都ゑびす神社】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=3869",
    },
    {
      label: "京都観光Navi「二十日ゑびす大祭【京都ゑびす神社】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=4975",
    },
    {
      label: "ニッポン旅マガジン「京都ゑびす神社」",
      url: "https://tabi-mag.jp/ky0559/",
    },
    {
      label: "ニッポン旅マガジン「日本三大えびすとは!?」",
      url: "https://tabi-mag.jp/ebisu-big3/",
    },
    {
      label: "るるぶ&more.「恵美須神社」",
      url: "https://rurubu.jp/andmore/spot/80026856",
    },
  ],
  checkedAt: "2026-12-05",
};
