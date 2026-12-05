import type { KyotoSpot } from "../types";

// 御髪神社（京都市右京区嵯峨小倉山田淵山町10）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「京都嵯峨 御髪神社」、るるぶ&more.「御髪神社」、
// じゃらんニュース「ご利益がユニークな神社10選！」（御髪神社の項）で確かめた（2026-12-05）。クチコミは使わない。
// 創建の年は資料にないので書かない。町名は「田渕」（京都観光Navi）と「田淵」（るるぶ・じゃらん）がある。番地は「10」と「10-2」（じゃらんnet）があるので、多い方の「10」にする。
// 座標はカテゴリにないので、境内で撮られた写真の撮影位置（photo）を使う。石像の写る写真は使わない。料金・時間は書かない。

export const MIKAMI: KyotoSpot = {
  id: "mikami",
  kind: "jinja",
  name: "御髪神社",
  reading: "みかみじんじゃ",
  hitokoto:
    "嵐山・小倉池のほとりにある、髪の神社。髪結いの仕事を始めたとされる藤原采女亮政之をまつり、理容や美容にたずさわる人たちの信仰があつい。",
  data: [
    ["まつる神", "藤原采女亮政之（髪結業の始祖とされる）"],
    ["ご利益", "理容・美容の仕事、髪にまつわること"],
    ["境内", "髪をおさめる髪塚"],
    ["場所", "京都市右京区嵯峨小倉山田淵山町10"],
  ],
  image: {
    src: "/media/kyoto/mikami.jpg",
    width: 1280,
    height: 960,
    alt: "木の鳥居と、そのおくの小さな社",
    credit: {
      via: "Wikimedia Commons",
      author: "nnh",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Mikami-jinja.jpeg",
    },
  },
  official: {
    label: "京都観光Navi「京都嵯峨 御髪神社」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=614",
  },
  tour: [
    {
      src: "/media/kyoto/mikami-t1.jpg",
      width: 1280,
      height: 960,
      alt: "しめなわと鈴のある社殿",
      caption: "社殿",
      credit: {
        via: "Wikimedia Commons",
        author: "nnh",
        license: "パブリックドメイン",
        source:
          "https://commons.wikimedia.org/wiki/File:Mikami-jinja_haiden.jpeg",
      },
    },
    {
      src: "/media/kyoto/mikami-t2.jpg",
      width: 853,
      height: 1280,
      alt: "「御髪神社」と書かれたのぼりと社殿",
      caption: "奉納ののぼり",
      credit: {
        via: "Wikimedia Commons",
        author: "Kentaro Ohno",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Mikami_Shrine,_Kyoto_-_Aug_31,_2014_(1).jpg",
      },
    },
  ],
  points: [
    {
      title: "髪結いの始祖をまつる",
      body: "京都観光Naviによると、理容・美容（化粧品・洗髪剤・育毛剤・かつらなども）にたずさわる仕事の始祖を祭神とする、日本でただひとつの神社です。",
      kata: ["kurashi"],
    },
    {
      title: "髪塚",
      body: "京都観光Naviによると、境内には髪をおさめてまつる髪塚があります。じゃらんニュースによると、社務所で髪を少し切ってもらってお供えすると、その髪は髪塚におさめられます。",
      kata: ["kurashi"],
    },
    {
      title: "小倉池のほとり",
      body: "京都観光Naviによると、神社は小倉池の前にあります。",
      kata: ["ricchi"],
      image: {
        src: "/media/kyoto/mikami-p2.jpg",
        width: 1280,
        height: 853,
        alt: "木々にかこまれた池と、岸にある神社",
        caption: "小倉池",
        credit: {
          via: "Wikimedia Commons",
          author: "Kentaro Ohno",
          license: "CC BY 2.0",
          licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Mikami_Shrine,_Kyoto_-_Aug_31,_2014_(3).jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "宝物をなくした父と、髪結いを始めた息子",
      body: "京都観光Naviによると、亀山天皇のころ、宮中の宝物係だった藤原基晴が宝物をなくした責任をとって諸国をめぐり、下関に住みました。その三男の政之が、くらしのために髪結いの仕事を始めたのが、髪結業の始まりとされています。",
    },
    {
      title: "亀山天皇の御陵の近くに",
      body: "京都観光Naviによると、神社は、基晴たちが仕えた亀山天皇の御陵に近いこの地に建てられました。",
    },
    {
      title: "くしとはさみのお守り",
      body: "じゃらんニュースによると、透明なお守りの中にくしとはさみが入った「福髪守」があります。理容師・美容師の国家試験の合格をいのる人もいます（京都観光Navi）。",
    },
  ],
  values: [
    { key: "古さ", score: 2, why: "創建の年は資料にない" },
    { key: "文化財", score: 2, why: "髪をおさめる髪塚" },
    { key: "歴史の舞台", score: 3, why: "亀山天皇の御陵の近く" },
    { key: "技", score: 3, why: "髪結いの始祖をまつる" },
    { key: "影響", score: 4, why: "理容・美容の仕事の人たちの信仰" },
  ],
  compare: [
    {
      id: "tenryuji",
      text: "天龍寺も、同じ右京区の嵯峨にあります。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "御髪神社は、何にかかわる神社？",
      choices: ["髪", "歯", "目", "足"],
      answer: 0,
      reveal: "髪です。髪結いの始祖をまつっています。",
    },
    {
      id: "m2",
      kind: "find",
      task: "神社の前にある池は？",
      choices: ["小倉池", "広沢池", "大沢池", "宝が池"],
      answer: 0,
      reveal: "小倉池です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "境内にある、髪をおさめる場所は？",
      choices: ["髪塚", "筆塚", "針塚", "扇塚"],
      answer: 0,
      reveal: "髪塚です。",
    },
  ],
  quiz: [
    {
      q: "御髪神社にまつられているのはだれですか。",
      a: "藤原采女亮政之",
      why: "髪結業の始祖とされる（京都観光Navi）。",
    },
    {
      q: "政之の父・藤原基晴は、宮中で何の係でしたか。",
      a: "宝物係",
      why: "京都観光Naviによる。",
    },
    {
      q: "御髪神社の近くにあるのは、どの天皇の御陵ですか。",
      a: "亀山天皇",
      why: "京都観光Naviによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「京都嵯峨 御髪神社」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=614",
    },
    {
      label: "るるぶ&more.「御髪神社」",
      url: "https://rurubu.jp/andmore/spot/80027255",
    },
    {
      label: "じゃらんニュース「ご利益がユニークな神社10選！」",
      url: "https://www.jalan.net/news/article/57041/",
    },
  ],
  checkedAt: "2026-12-05",
};
