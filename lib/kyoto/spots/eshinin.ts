import type { KyotoSpot } from "../types";

// 恵心院（京都府宇治市宇治山田67）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、じゃらんnet「恵心院」（編集部の説明）と、まっぷる「宇治で必ず寄りたい！おすすめの人気寺社仏閣・史跡スポット」（惠心院の項）で確かめた（2026-12-05）。
// 資料が少ないので、2つの資料に書かれていることだけをのせ、どちらかにしかない事実には出典名をつける。クチコミは使わない。
// 物語の悲しい場面（入水）にはふれない。人が写る写真、石像が目立つ写真は使わない。料金・時間は書かない。

export const ESHININ: KyotoSpot = {
  id: "eshinin",
  kind: "tera",
  name: "恵心院",
  reading: "えしんいん",
  hitokoto:
    "宇治にある寺。『往生要集』を書いた恵心僧都源信が再興したと伝わり、春や秋にたくさんの花が咲く「花の寺」として知られる。",
  data: [
    [
      "始まり",
      "古い寺「龍泉寺」と伝わる（じゃらんnet）。開いたのは空海（まっぷる）",
    ],
    ["宗派", "真言宗智山派（まっぷる）"],
    ["本尊", "木造十一面観音立像（宇治市の文化財、まっぷる）"],
    ["場所", "京都府宇治市宇治山田67"],
  ],
  image: {
    src: "/media/kyoto/eshinin.jpg",
    width: 1280,
    height: 960,
    alt: "瓦屋根の本堂と、手前の木々",
    credit: {
      via: "Wikimedia Commons",
      author: "Vitalie Ciubotaru",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Eshin-In-02.jpg",
    },
  },
  official: {
    label: "じゃらんnet「恵心院」",
    url: "https://www.jalan.net/kankou/spt_26204ag2130015093/",
  },
  tour: [
    {
      src: "/media/kyoto/eshinin-t1.jpg",
      width: 1280,
      height: 960,
      alt: "坂道と石段の上にある、瓦屋根の門",
      caption: "門へ続く坂道",
      credit: {
        via: "Wikimedia Commons",
        author: "Vitalie Ciubotaru",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source: "https://commons.wikimedia.org/wiki/File:Eshin-In-01.jpg",
      },
    },
    {
      src: "/media/kyoto/eshinin-t2.jpg",
      width: 1280,
      height: 800,
      alt: "「恵心院」と書かれた額のかかる本堂の正面",
      caption: "本堂の正面",
      credit: {
        via: "Wikimedia Commons",
        author: "Rokusan-uji",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source: "https://commons.wikimedia.org/wiki/File:Eshinin02.jpg",
      },
    },
  ],
  points: [
    {
      title: "一木造りの十一面観音",
      body: "まっぷるによると、本尊は一本の木からほりだした木造十一面観音立像で、平安時代前期の作風を伝え、宇治市の文化財になっています。",
      kata: ["butsuzo"],
    },
    {
      title: "花の寺",
      body: "じゃらんnetによると、春や秋には、境内に植えられたたくさんの花が楽しめる「花の寺」として知られています。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/eshinin-p1.jpg",
        width: 960,
        height: 1280,
        alt: "白い花のむこうに見える本堂の屋根",
        caption: "境内の花",
        credit: {
          via: "Wikimedia Commons",
          author: "Rokusan-uji",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source: "https://commons.wikimedia.org/wiki/File:Eshinin04.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "龍泉寺から恵心院へ",
      body: "じゃらんnetによると、寺の始まりは古い寺「龍泉寺」と伝えられます。のちに『往生要集』を書いた恵心僧都源信が再興し、「恵心院」とよばれるようになりました。",
    },
    {
      title: "物語のモデル",
      body: "じゃらんnetによると、源信は、物語に出てくる「横川の僧都」のモデルともいわれています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "空海が開いたと伝わる" },
    { key: "文化財", score: 3, why: "宇治市の文化財の十一面観音" },
    { key: "歴史の舞台", score: 3, why: "源信が再興" },
    { key: "技", score: 3, why: "一木造りの観音像" },
    { key: "影響", score: 3, why: "「花の寺」として知られる" },
  ],
  compare: [
    {
      id: "byodoin",
      text: "平等院も宇治にある寺です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "恵心院を再興したと伝わる、『往生要集』を書いたお坊さんは？",
      choices: ["源信", "空海", "法然", "親鸞"],
      answer: 0,
      reveal: "恵心僧都源信です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "本堂に「恵心院」と書かれた額はある？",
      choices: ["ある", "ない"],
      answer: 0,
      reveal: "本堂の正面に、寺の名前を書いた額がかかっています。",
    },
    {
      id: "m3",
      kind: "read",
      task: "恵心院は何の寺として知られる？",
      choices: ["花の寺", "鈴虫の寺", "苔の寺", "竹の寺"],
      answer: 0,
      reveal: "「花の寺」です。",
    },
  ],
  quiz: [
    {
      q: "恵心院のもとの名前は何と伝わりますか。",
      a: "龍泉寺",
      why: "じゃらんnetによる。",
    },
    {
      q: "恵心院の本尊は何ですか。",
      a: "木造十一面観音立像",
      why: "まっぷるによる。",
    },
    {
      q: "恵心院の宗派は何ですか。",
      a: "真言宗智山派",
      why: "まっぷるによる。",
    },
  ],
  sources: [
    {
      label: "じゃらんnet「恵心院」",
      url: "https://www.jalan.net/kankou/spt_26204ag2130015093/",
    },
    {
      label:
        "まっぷる「宇治で必ず寄りたい！おすすめの人気寺社仏閣・史跡スポット」",
      url: "https://www.mapple.net/region/a0502010600_g04030300/spot/",
    },
  ],
  checkedAt: "2026-12-05",
};
