import type { KyotoSpot } from "../types";

// 実光院（京都市左京区大原勝林院町187）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「実光院」、るるぶ&more.「実光院」、じゃらんnet「実光院」（編集部の説明）、
// まっぷる「大原のおすすめ観光スポット」（実光院の項）、とっておきの京都「大原1Dayトリップ」（実光院の項）で確かめた（2026-12-05）。
// 宗派・本尊・始まりの年は資料にないので書かない。不断桜の咲き方は「秋から春まで」（京都観光Naviなど）と「春秋の二度満開」（まっぷる）で書き方がちがうので、出典名をつけて書く。
// 人が写る写真は使わない。料金・時間は書かない。

export const JIKKOIN: KyotoSpot = {
  id: "jikkoin",
  kind: "tera",
  name: "実光院",
  reading: "じっこういん",
  hitokoto:
    "大原の勝林院の子院。声明を修行する僧の住まい（僧坊）として建てられた。2つの庭と、秋から春にかけて花を咲かせる「不断桜」で知られる。",
  data: [
    ["始まり", "勝林院で声明を修行する僧の僧坊として建てられた"],
    ["庭", "契心園（旧普賢院庭園）と旧理覚院庭園"],
    ["名木", "不断桜"],
    ["場所", "京都市左京区大原勝林院町187"],
  ],
  image: {
    src: "/media/kyoto/jikkoin.jpg",
    width: 1250,
    height: 832,
    alt: "池と石組、苔におおわれた庭",
    credit: {
      via: "Wikimedia Commons",
      author: "Commonsの投稿者",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Jikkoin.jpg",
    },
  },
  official: {
    label: "京都観光Navi「実光院」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=311",
  },
  tour: [
    {
      src: "/media/kyoto/jikkoin-t1.jpg",
      width: 1280,
      height: 855,
      alt: "苔と石組、刈りこんだ木のある庭",
      caption: "庭のようす",
      credit: {
        via: "Wikimedia Commons",
        author: "Kumiko Korezumi",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E5%AE%9F%E5%85%89%E9%99%A2002.jpg",
      },
    },
    {
      src: "/media/kyoto/jikkoin-t2.jpg",
      width: 1280,
      height: 960,
      alt: "石灯ろうと、竹の筒から水が落ちる手水鉢",
      caption: "石灯ろうと手水鉢",
      credit: {
        via: "Wikimedia Commons",
        author: "Maechan0360",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E5%AE%9F%E5%85%89%E9%99%A2_02.JPG",
      },
    },
    {
      src: "/media/kyoto/jikkoin-t3.jpg",
      width: 1280,
      height: 960,
      alt: "たたみの上の抹茶とお菓子",
      caption: "客殿でいただく抹茶",
      credit: {
        via: "Wikimedia Commons",
        author: "Maechan0360",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E5%AE%9F%E5%85%89%E9%99%A2_03.JPG",
      },
    },
  ],
  points: [
    {
      title: "不断桜",
      body: "京都観光Naviによると、例年、初秋から翌年の春まで花を咲かせるめずらしい桜です。まっぷるでは「春秋の二度満開になる」と書かれています。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/jikkoin-p0.jpg",
        width: 1280,
        height: 720,
        alt: "枝に咲く白い桜の花",
        caption: "不断桜",
        credit: {
          via: "Wikimedia Commons",
          author: "Susumu331",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E5%AE%9F%E5%85%89%E9%99%A2%E3%81%AE%E8%A6%8B%E4%BA%8B%E3%81%AA%E4%B8%8D%E6%96%AD%E6%A1%9C.jpg",
        },
      },
    },
    {
      title: "2つの庭",
      body: "京都観光Naviによると、客殿の南に「契心園」（旧普賢院庭園）が、西に池のまわりを歩ける「旧理覚院庭園」があります。契心園には滝口の蓬莱石組や築山の五重の石塔があります。",
      kata: ["niwa"],
    },
    {
      title: "声明の楽器",
      body: "まっぷるによると、天台声明を伝え、声明にかかわる楽器が展示されています。",
      kata: ["sakuhin"],
      image: {
        src: "/media/kyoto/jikkoin-p2.jpg",
        width: 1280,
        height: 855,
        alt: "床の間にならぶ、鐘や打楽器",
        caption: "床の間の楽器",
        credit: {
          via: "Wikimedia Commons",
          author: "Kumiko Korezumi",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E5%AE%9F%E5%85%89%E9%99%A2003.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "声明を学ぶ僧の住まい",
      body: "るるぶ&more.によると、実光院は、勝林院で声明を修行する学僧の僧坊として建てられました。",
    },
    {
      title: "四季の草花",
      body: "京都観光Naviによると、庭には福寿草、カタクリ、イカリ草など春の花から、四季おりおりの草花が咲きます。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "勝林院の僧坊として建てられた" },
    { key: "文化財", score: 2, why: "2つの庭" },
    { key: "歴史の舞台", score: 3, why: "声明の修行の場" },
    { key: "技", score: 4, why: "蓬莱石組のある池の庭" },
    { key: "影響", score: 3, why: "不断桜で知られる" },
  ],
  compare: [
    {
      id: "shorinin",
      text: "実光院は勝林院の子院です。",
    },
    {
      id: "hosenin",
      text: "宝泉院も勝林院の子院です（るるぶ&more.「勝林院」）。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "秋から春にかけて花を咲かせる桜の名前は？",
      choices: ["不断桜", "御室桜", "地主桜", "左近の桜"],
      answer: 0,
      reveal: "不断桜です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "実光院は、どの寺の子院？",
      choices: ["勝林院", "三千院", "寂光院", "来迎院"],
      answer: 0,
      reveal: "勝林院です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "客殿の南にある庭の名前は？",
      choices: ["契心園", "獅子吼の庭", "曹源池庭園", "鶴亀の庭"],
      answer: 0,
      reveal: "契心園（旧普賢院庭園）です。",
    },
  ],
  quiz: [
    {
      q: "実光院は、もとは何のために建てられましたか。",
      a: "声明を修行する学僧の住まい（僧坊）",
      why: "るるぶ&more.、とっておきの京都による。",
    },
    {
      q: "契心園の、もとの名前は何ですか。",
      a: "旧普賢院庭園",
      why: "京都観光Naviによる。",
    },
    {
      q: "庭の西北にある茶室の名前は何ですか。",
      a: "理覚庵",
      why: "京都観光Naviによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「実光院」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=311",
    },
    {
      label: "るるぶ&more.「実光院」",
      url: "https://rurubu.jp/andmore/spot/80026236",
    },
    {
      label: "じゃらんnet「実光院」",
      url: "https://www.jalan.net/kankou/spt_26103ag2130010589/",
    },
    {
      label: "まっぷる「大原のおすすめ観光スポット」",
      url: "https://www.mapple.net/article/38168/",
    },
    {
      label: "とっておきの京都「大原1Dayトリップ」",
      url: "https://totteoki.kyoto.travel/14495/",
    },
  ],
  checkedAt: "2026-12-05",
};
