import type { KyotoSpot } from "../types";

// 即成院（泉涌寺の塔頭。京都市東山区泉涌寺山内町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、るるぶ&more.「即成院」、京都観光Navi「二十五菩薩お練り供養【即成院】」（2026年）、地球の歩き方（2021年）で確かめた（2026-12-05）。
// 宗派・創建の年・泉涌寺にうつった時期は読んだ資料にないので書かない。創建者（橘俊綱）は地球の歩き方だけなので出典名をつける。
// 那須与一の話は、扇の的を射たことだけにし、戦いの場面は書かない。料金・時間は書かない。

export const SOKUJOIN: KyotoSpot = {
  id: "sokujoin",
  kind: "tera",
  name: "即成院",
  reading: "そくじょういん",
  hitokoto:
    "泉涌寺の塔頭（境内の小さな寺）。本尊の阿弥陀如来と二十五菩薩の像は国の重要文化財で、極楽浄土をそのまま形にしたように見えることから「現世の極楽浄土」とよばれる。",
  data: [
    ["本尊", "阿弥陀如来（重要文化財）"],
    ["二十五菩薩", "重要文化財。そろった立体の像としては日本でただ1つ"],
    ["行事", "10月の第3日曜 二十五菩薩お練り供養"],
    ["場所", "京都市東山区泉涌寺山内町"],
  ],
  image: {
    src: "/media/kyoto/sokujoin.jpg",
    width: 1280,
    height: 960,
    alt: "瓦屋根の横に長い本堂",
    credit: {
      via: "Wikimedia Commons",
      author: "KENPEI",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Sokujyoin_hondo.jpg",
    },
  },
  official: {
    label: "るるぶ&more.「即成院」",
    url: "https://rurubu.jp/andmore/spot/80026799",
  },
  tour: [
    {
      src: "/media/kyoto/sokujoin-t1.jpg",
      width: 1280,
      height: 960,
      alt: "屋根の上に鳥のかざりがある門",
      caption: "山門",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
        source: "https://commons.wikimedia.org/wiki/File:Sokujyoin1.jpg",
      },
    },
  ],
  points: [
    {
      title: "阿弥陀如来と二十五菩薩",
      body: "本尊の阿弥陀如来と、まわりにならぶ二十五菩薩の坐像は、国の重要文化財です。るるぶ&more.によると、二十五菩薩がそろった立体の仏像としては日本でただ1つです。地球の歩き方によると、その半分は、寺がひらかれたころから一度も修理をしていないそうです。",
      kata: ["butsuzo"],
    },
    {
      title: "二十五菩薩お練り供養",
      body: "毎年10月の第3日曜に、金色の面と衣装をつけた二十五菩薩が、境内をゆっくり練り歩きます。京都観光Naviによると、本堂を極楽浄土、地蔵堂を現世に見立てています。2025年に京都市の無形民俗文化財になりました。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/sokujoin-p1.jpg",
        width: 1280,
        height: 960,
        alt: "赤いちょうちんがならぶお堂",
        caption: "地蔵堂",
        credit: {
          via: "Wikimedia Commons",
          author: "KENPEI",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Sokujyoin_jizodo.jpg",
        },
      },
    },
    {
      title: "扇に願いをこめて",
      body: "地球の歩き方によると、那須与一が屋島で扇の的を射ぬいたことにあやかり、扇に願いを書いて納める人が多くいます。納めた扇は、毎年5月の大護摩法要でたきあげられます。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "那須与一の信仰",
      body: "地球の歩き方によると、源平の時代の武士・那須与一は、即成院の仏さまを信仰していました。屋島で扇の的を射ぬいたあと、出家してこの寺でなくなったと伝わり、るるぶ&more.によると、境内には与一のものとされる墓があります。",
    },
    {
      title: "藤原道長の孫がつくった寺",
      body: "地球の歩き方によると、即成院をつくったのは、藤原頼通の子で、藤原道長の孫にあたる橘俊綱とされています。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "平安時代に始まる" },
    { key: "文化財", score: 5, why: "阿弥陀如来と二十五菩薩は重要文化財" },
    { key: "歴史の舞台", score: 3, why: "那須与一の信仰" },
    { key: "技", score: 5, why: "平安時代の仏像がそろってのこる" },
    { key: "影響", score: 4, why: "お練り供養は京都市の無形民俗文化財" },
  ],
  compare: [
    {
      id: "imakumanokannon",
      text: "今熊野観音寺も、泉涌寺の境内にある寺です。2つの寺の仏さまとご利益を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "本尊のまわりの菩薩は、全部で何体？",
      choices: ["25体", "12体", "33体", "8体"],
      answer: 0,
      reveal: "25体。二十五菩薩です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "お練り供養で、本堂は何に見立てられている？",
      choices: ["極楽浄土", "地獄", "海", "山"],
      answer: 0,
      reveal: "極楽浄土。地蔵堂は現世に見立てます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "扇の的を射ぬいたことで知られ、この寺を信仰した人はだれ？",
      choices: ["那須与一", "源義経", "平清盛", "弁慶"],
      answer: 0,
      reveal: "那須与一。境内に墓とされるものがあります。",
    },
  ],
  quiz: [
    {
      q: "即成院が「現世の極楽浄土」とよばれるのはなぜですか。",
      a: "阿弥陀如来と二十五菩薩の像が、極楽浄土を形にしたように見えるから",
      why: "地球の歩き方による。",
    },
    {
      q: "二十五菩薩お練り供養は、いつ行われますか。",
      a: "毎年10月の第3日曜",
      why: "2025年に京都市の無形民俗文化財になった。",
    },
    {
      q: "即成院で、願いを書いて納めるものは何ですか。",
      a: "扇",
      why: "那須与一が扇の的を射ぬいたことにあやかる。",
    },
  ],
  sources: [
    {
      label: "るるぶ&more.「即成院」",
      url: "https://rurubu.jp/andmore/spot/80026799",
    },
    {
      label: "京都観光Navi「二十五菩薩お練り供養【即成院】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=3681",
    },
    {
      label: "地球の歩き方「即成院」（2021年）",
      url: "https://www.arukikata.co.jp/webmagazine/235884/",
    },
  ],
  checkedAt: "2026-12-05",
};
