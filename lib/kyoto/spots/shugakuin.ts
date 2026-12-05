import type { KyotoSpot } from "../types";

// 修学院離宮（京都市左京区修学院藪添）。宮内庁が管理する。
// 事実は、宮内庁「修学院離宮［施設案内］」・宮内庁「京都御所と離宮の栞 其の二」（上離宮、2012年発行）、
// 京都観光Navi「修学院離宮」、るるぶ&more.「修学院離宮」で確かめた（2026-12-05）。クチコミは使わない。
// 造営の年は「1656年から1659年頃」（宮内庁）と「万治2年（1659）」（るるぶ）で書き方がちがうので、宮内庁の書き方を使い、出典名をつけて書く。
// 参観は申込制（るるぶ・宮内庁の栞）。くわしい方法は宮内庁のサイトを見るように書く。料金・時間は書かない。

export const SHUGAKUIN: KyotoSpot = {
  id: "shugakuin",
  kind: "rikyu",
  name: "修学院離宮",
  reading: "しゅがくいんりきゅう",
  hitokoto:
    "比叡山のふもとにある、後水尾上皇がつくった山荘。高さのちがう3つの台地に上・中・下の離宮があり、田んぼの中の松並木の道でつながっている。宮内庁が管理していて、参観は申込制。",
  data: [
    [
      "始まり",
      "江戸時代のはじめ、1656年から1659年ごろ、後水尾上皇がつくった（宮内庁）",
    ],
    ["つくり", "上離宮・中離宮・下離宮の3つ"],
    ["管理", "宮内庁"],
    ["場所", "京都市左京区修学院藪添"],
  ],
  image: {
    src: "/media/kyoto/shugakuin.jpg",
    width: 1280,
    height: 960,
    alt: "木々にかこまれた大きな池と、その向こうの山なみ",
    credit: {
      via: "Wikimedia Commons",
      author: "Daderot",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Shugaku-in_Imperial_Villa_-_Upper_Garden_pond.JPG",
    },
  },
  official: {
    label: "宮内庁「修学院離宮［施設案内］」",
    url: "https://sankan.kunaicho.go.jp/multilingual/shugakuin/index.html",
  },
  tour: [
    {
      src: "/media/kyoto/shugakuin-t1.jpg",
      width: 1280,
      height: 960,
      alt: "木々の下の石段の道と、小さな流れ",
      caption: "下離宮の庭",
      credit: {
        via: "Wikimedia Commons",
        author: "Daderot",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Shugaku-in_Imperial_Villa_-_Lower_Garden_a.JPG",
      },
    },
    {
      src: "/media/kyoto/shugakuin-t2.jpg",
      width: 960,
      height: 1280,
      alt: "苔と石と木々の庭",
      caption: "中離宮の庭",
      credit: {
        via: "Wikimedia Commons",
        author: "Daderot",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Shugaku-in_Imperial_Villa_-_Middle_Garden.JPG",
      },
    },
    {
      src: "/media/kyoto/shugakuin-t3.jpg",
      width: 1280,
      height: 949,
      alt: "池のまわりの庭と、山の上の小さな建物の古い写真",
      caption: "1926年の修学院離宮（オートクローム写真）",
      credit: {
        via: "Wikimedia Commons",
        author: "Dumas Roger",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Villa_imp%C3%A9riale_Shugaku-in_rikyu_-_l%27%C3%A9tang_Yokuryu_et_le_pavillon_Rinun-tei_-_A54997XS.jpg",
      },
    },
  ],
  points: [
    {
      title: "田んぼと松並木の道",
      body: "宮内庁によると、離宮の中には田んぼがあり、それを横切る松並木の道が、3つの離宮をつないでいます。",
      kata: ["ricchi"],
      image: {
        src: "/media/kyoto/shugakuin-p0.jpg",
        width: 1280,
        height: 960,
        alt: "黄色くなりはじめた稲の田んぼと、そのわきの松の木",
        caption: "田んぼと松並木",
        credit: {
          via: "Wikimedia Commons",
          author: "Daderot",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Shugaku-in_Imperial_Villa_-_allee.JPG",
        },
      },
    },
    {
      title: "浴龍池と隣雲亭",
      body: "宮内庁や京都観光Naviによると、上離宮には大きな池「浴龍池」があり、高いところに立つ隣雲亭からは、池や町、山々を見わたせます。宮内庁の栞によると、今の隣雲亭は文政7年（1824）に建てなおされたものです。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/shugakuin-p1.jpg",
        width: 1280,
        height: 853,
        alt: "池の上にかかる、屋根のある橋と、まわりの緑",
        caption: "上離宮の千歳橋",
        credit: {
          via: "Wikimedia Commons",
          author: "SRP1998",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Shugakuin_Imperial_Villa_Upper_Garden_Chitose_Bashi.jpg",
        },
      },
    },
    {
      title: "中離宮の霞棚",
      body: "宮内庁やるるぶ&more.によると、中離宮の客殿には「霞棚」という違い棚があります。るるぶ&more.では「天下の三棚」のひとつとされています。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "まわりの景色を借りる庭",
      body: "宮内庁によると、まわりの山などの景色を庭の一部のように取りこむ「借景」という方法が使われています。",
    },
    {
      title: "一二三石",
      body: "宮内庁の栞によると、建物の深い軒下のたたきには、賀茂川の黒い石や鞍馬山の赤い石を、1個・2個・3個の組にして決まった形でうめこんであり、「一二三石」とよばれています。",
    },
    {
      title: "季節の花と紅葉",
      body: "宮内庁によると、春には桜やシャクナゲ、ツツジなどの花がさき、秋には山なみが色づきます。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "江戸時代のはじめにつくられた" },
    { key: "文化財", score: 4, why: "宮内庁が守る離宮" },
    { key: "歴史の舞台", score: 4, why: "後水尾上皇の山荘" },
    { key: "技", score: 5, why: "借景や、3つの台地を使った庭" },
    { key: "影響", score: 4, why: "田んぼと松並木で3つの離宮をつなぐ形" },
  ],
  compare: [
    {
      id: "entsuji",
      text: "円通寺も後水尾上皇ゆかりの地です。旅マガジンは、円通寺の場所では大きな池の庭をつくれなかったので、上皇は修学院離宮をつくったと書いています（くわしくは円通寺のページ）。",
    },
    {
      id: "manshuin",
      text: "曼殊院は、1656年に修学院離宮に近いいまの場所に移りました（くわしくは曼殊院のページ）。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "3つの離宮をつなぐ道の両がわに、ならんで植えられている木は？",
      choices: ["松", "桜", "竹", "いちょう"],
      answer: 0,
      reveal: "松です。田んぼの中を松並木の道が通っています。",
    },
    {
      id: "m2",
      kind: "read",
      task: "修学院離宮をつくったのはだれ？",
      choices: ["後水尾上皇", "足利義満", "豊臣秀吉", "徳川家康"],
      answer: 0,
      reveal: "後水尾上皇です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "上離宮にある大きな池の名前は？",
      choices: ["浴龍池", "鏡容池", "曹源池", "大沢池"],
      answer: 0,
      reveal: "浴龍池です。",
    },
  ],
  quiz: [
    {
      q: "修学院離宮を管理しているのは、どこですか。",
      a: "宮内庁",
      why: "宮内庁、京都観光Navi、るるぶ&more.による。",
    },
    {
      q: "修学院離宮は、いくつの離宮に分かれていますか。",
      a: "3つ（上離宮・中離宮・下離宮）",
      why: "宮内庁、京都観光Navi、るるぶ&more.による。",
    },
    {
      q: "中離宮の客殿にある違い棚の名前は何ですか。",
      a: "霞棚",
      why: "宮内庁、るるぶ&more.による。",
    },
  ],
  sources: [
    {
      label: "宮内庁「修学院離宮［施設案内］」",
      url: "https://sankan.kunaicho.go.jp/multilingual/shugakuin/index.html",
    },
    {
      label: "宮内庁「京都御所と離宮の栞 其の二」（修学院離宮 上離宮）",
      url: "https://www.kunaicho.go.jp/event/kyotogosho/pdf/32kamirikyu.pdf",
    },
    {
      label: "京都観光Navi「修学院離宮」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=8&tourism_id=332",
    },
    {
      label: "るるぶ&more.「修学院離宮」",
      url: "https://rurubu.jp/andmore/spot/80026233",
    },
  ],
  checkedAt: "2026-12-05",
};
