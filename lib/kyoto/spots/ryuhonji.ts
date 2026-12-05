import type { KyotoSpot } from "../types";

// 立本寺（北野の鬼子母神さま。京都市上京区七本松通仁和寺街道上る一番町107）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「本山・立本寺」とまっぷる「立本寺」で確かめた（2026-12-05）。
// 境内墓地の墓は名前だけにして、くわしく書かない。鐘楼の写真は子どもが写っているので使わない。料金・時間は書かない。

export const RYUHONJI: KyotoSpot = {
  id: "ryuhonji",
  kind: "tera",
  name: "立本寺",
  reading: "りゅうほんじ",
  hitokoto:
    "日像上人が京都で最初に開いた道場から始まる日蓮宗の本山。「北野の鬼子母神さま」とよばれる。本堂や鬼子母神堂など5つの建物が京都市の文化財。",
  data: [
    ["始まり", "1321年（元亨元）、日像が四条大宮に開いた妙顕寺龍華院"],
    ["宗派", "日蓮宗（本山）"],
    ["今の場所へ", "宝永の大火（1708年）で焼けたあと"],
    ["場所", "京都市上京区七本松通仁和寺街道上る一番町107"],
  ],
  image: {
    src: "/media/kyoto/ryuhonji.jpg",
    width: 1280,
    height: 827,
    alt: "大きな瓦屋根の本堂と、木々",
    credit: {
      via: "Wikimedia Commons",
      author: "Atelier Verde",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Ryu-hon-ji_Temple140516NI1.JPG",
    },
  },
  official: {
    label: "京都観光Navi「本山・立本寺」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=670",
  },
  points: [
    {
      title: "京都市の文化財の建物",
      body: "京都観光Naviによると、本堂・刹堂（鬼子母神堂）・客殿（園林堂）・鐘楼・山門（総門）は、京都市の有形文化財です。客殿の「園林堂」は、後水尾天皇からさずかったものです。",
      kata: ["tatemono"],
    },
    {
      title: "北野の鬼子母神さま",
      body: "京都観光Naviによると、立本寺は「北野の鬼子母神さま」とよばれます。刹堂（鬼子母神堂）には子安鬼子母神がまつられ、毎月8日に開帳されます。",
      kata: ["butsuzo"],
      image: {
        src: "/media/kyoto/ryuhonji-p1.jpg",
        width: 1280,
        height: 851,
        alt: "木々の向こうに見える、二重の屋根の刹堂",
        caption: "刹堂（鬼子母神堂）",
        credit: {
          via: "Wikimedia Commons",
          author: "Atelier Verde",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Ryu-hon-ji_Temple140516NI2.JPG",
        },
      },
    },
    {
      title: "宝塔曼荼羅",
      body: "京都観光Naviによると、京都国立博物館にあずけている法華経宝塔曼荼羅の完全なレプリカを、客殿でいつも展示しています。",
      kata: ["sakuhin"],
      image: {
        src: "/media/kyoto/ryuhonji-p2.jpg",
        width: 678,
        height: 1280,
        alt: "紺色の地に金色の細かい文字で、塔の形をえがいた絵",
        caption:
          "法華経宝塔曼荼羅（鎌倉時代。原本は京都国立博物館にあずけてある）",
        credit: {
          via: "Wikimedia Commons",
          author: "作者不明（鎌倉時代）",
          license: "パブリックドメイン",
          source:
            "https://commons.wikimedia.org/wiki/File:Jeweled_Pagoda_Mandala_(Ryuhonji).jpg",
        },
      },
    },
    {
      title: "名勝の庭",
      body: "京都観光Naviによると、境内の西から南に広がる庭は1850年（嘉永3）ごろにつくられたもので、京都市の名勝です。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "何度も場所をかえて",
      body: "京都観光Naviによると、1413年（応永20）に比叡山の衆徒にこわされましたが、立本寺として再興されました。そのあと何度か場所をかえ、宝永の大火（1708年）で焼けたあと、いまの場所にうつりました。",
    },
    {
      title: "20の塔頭",
      body: "京都観光Naviによると、明治維新の前には20におよぶ塔頭（小さな寺）がありましたが、いまは4か寺です。",
    },
    {
      title: "幽霊子育て飴の伝説",
      body: "京都観光Naviによると、日審上人にまつわる「幽霊子育て飴」の伝説や、日蓮上人の座像の「兜の御影」の伝説が伝わります。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1321年の道場に始まる" },
    { key: "文化財", score: 4, why: "京都市の文化財の建物5つと名勝の庭" },
    { key: "歴史の舞台", score: 4, why: "日像が京都で最初に開いた道場から" },
    { key: "技", score: 3, why: "江戸時代の庭と建物" },
    { key: "影響", score: 3, why: "北野の鬼子母神さま" },
  ],
  compare: [
    {
      id: "myorenji",
      text: "妙蓮寺も、日像上人を開基とする西陣の寺です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "立本寺は、何とよばれている？",
      choices: [
        "北野の鬼子母神さま",
        "北野の天神さん",
        "西陣のお不動さん",
        "千本のえんまさん",
      ],
      answer: 0,
      reveal: "北野の鬼子母神さま。刹堂に子安鬼子母神がまつられています。",
    },
    {
      id: "m2",
      kind: "read",
      task: "客殿の「園林堂」は、だれからさずかった？",
      choices: ["後水尾天皇", "豊臣秀吉", "徳川家康", "足利義満"],
      answer: 0,
      reveal: "後水尾天皇からさずかりました。",
    },
    {
      id: "m3",
      kind: "read",
      task: "京都市の有形文化財になっている建物はいくつ？",
      choices: ["5つ", "1つ", "3つ", "7つ"],
      answer: 0,
      reveal: "5つ。本堂・刹堂・客殿・鐘楼・山門です。",
    },
  ],
  quiz: [
    {
      q: "立本寺の始まりの道場を開いたのはだれですか。",
      a: "日像",
      why: "1321年、四条大宮に開いた妙顕寺龍華院（京都観光Navi）。",
    },
    {
      q: "立本寺がいまの場所にうつったのは、何のあとですか。",
      a: "宝永の大火（1708年）",
      why: "京都観光Naviによる。",
    },
    {
      q: "境内の庭がつくられたのは、いつごろですか。",
      a: "1850年（嘉永3）ごろ",
      why: "京都市の名勝（京都観光Navi）。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「本山・立本寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=670",
    },
    {
      label: "まっぷる「立本寺」",
      url: "https://www.mapple.net/spot/26010542/",
    },
  ],
  checkedAt: "2026-12-05",
};
