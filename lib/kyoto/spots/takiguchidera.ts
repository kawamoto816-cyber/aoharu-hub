import type { KyotoSpot } from "../types";

// 滝口寺（京都市右京区嵯峨亀山町10-4）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「滝口寺」・京都観光Navi「平清盛の京を歩く」（滝口寺）、きょうと修学旅行ナビ「滝口寺」、
// るるぶ&more.「滝口寺」、じゃらんnet「滝口寺」（編集部の説明）で確かめた（2026-12-05）。クチコミは使わない。
// 再興の時期は「近年」（京都観光Navi）と「昭和になって」（るるぶ）で書き方がちがうので、出典名をつけて書く。
// 物語の悲しい結末（身投げなど）は書かない。座標が確かめられないので geo.ts には入れない。料金・時間は書かない。

export const TAKIGUCHIDERA: KyotoSpot = {
  id: "takiguchidera",
  kind: "tera",
  name: "滝口寺",
  reading: "たきぐちでら",
  hitokoto:
    "嵯峨野にある寺。『平家物語』の、滝口入道（斎藤時頼）と横笛の恋の物語ゆかりの地で、本堂には2人の木像がまつられている。",
  data: [
    [
      "始まり",
      "法然の弟子・念仏房良鎮が開いた往生院の子院「三宝寺」のあと（京都観光Navi）",
    ],
    ["宗派", "浄土宗（京都観光Navi）"],
    ["本堂", "滝口入道と横笛の木像をまつる"],
    ["場所", "京都市右京区嵯峨亀山町10-4"],
  ],
  image: {
    src: "/media/kyoto/takiguchidera.jpg",
    width: 1280,
    height: 960,
    alt: "木々にかこまれた、かやぶき屋根の本堂",
    credit: {
      via: "Wikimedia Commons",
      author: "Dr BUER",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E6%BB%9D%E5%8F%A3%E5%AF%BA.JPG",
    },
  },
  official: {
    label: "京都観光Navi「滝口寺」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=414",
  },
  points: [
    {
      title: "滝口入道と横笛の木像",
      body: "京都観光Naviなどによると、本堂には、『平家物語』の滝口入道と横笛の木像がならべてまつられています。",
      kata: ["butsuzo"],
    },
    {
      title: "横笛の歌石",
      body: "京都観光Navi「平清盛の京を歩く」によると、参道のとちゅうに、横笛が歌を書きのこしたといわれる歌石があります。",
      kata: ["sakuhin"],
    },
    {
      title: "小松堂",
      body: "京都観光Navi「平清盛の京を歩く」とじゃらんnetによると、境内には平重盛をまつった小松堂があります。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "滝口入道と横笛",
      body: "きょうと修学旅行ナビによると、御所の「滝口」の武士・斎藤時頼は、建礼門院に仕える横笛に恋をしましたが、父に反対され、嵯峨の往生院で出家しました。たずねてきた横笛に、入道は会いませんでした。",
    },
    {
      title: "三宝寺から滝口寺へ",
      body: "京都観光Navi「平清盛の京を歩く」によると、『平家物語』では三宝寺という名前で、のちに滝口寺とよばれるようになりました。京都観光Naviでは「近年再興された」、るるぶ&more.では「昭和になって再建された」と書かれています。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "平安時代の物語ゆかりの地" },
    { key: "文化財", score: 2, why: "物語の2人の木像" },
    { key: "歴史の舞台", score: 4, why: "『平家物語』の舞台" },
    { key: "技", score: 2, why: "物語を伝える歌石" },
    { key: "影響", score: 3, why: "物語ゆかりの寺として知られる" },
  ],
  compare: [
    {
      id: "gioji",
      text: "祇王寺も『平家物語』ゆかりの寺で、じゃらんnetでは滝口寺は「祇王寺そば」とされています。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "本堂にまつられている木像は、だれとだれ？",
      choices: [
        "滝口入道と横笛",
        "平清盛と祇王",
        "源義経と静御前",
        "光源氏と紫の上",
      ],
      answer: 0,
      reveal: "滝口入道と横笛です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "滝口寺ゆかりの物語が出てくる古典は？",
      choices: ["平家物語", "源氏物語", "竹取物語", "枕草子"],
      answer: 0,
      reveal: "『平家物語』です。",
    },
    {
      id: "m3",
      kind: "find",
      task: "平重盛をまつるお堂の名前は？",
      choices: ["小松堂", "大仏殿", "観音堂", "地蔵堂"],
      answer: 0,
      reveal: "小松堂です。",
    },
  ],
  quiz: [
    {
      q: "滝口入道の、出家する前の名前は何ですか。",
      a: "斎藤時頼",
      why: "京都観光Navi、きょうと修学旅行ナビによる。",
    },
    {
      q: "横笛が仕えていたのはだれですか。",
      a: "建礼門院",
      why: "京都観光Navi、きょうと修学旅行ナビによる。",
    },
    {
      q: "滝口寺は、もとは何という寺の子院でしたか。",
      a: "往生院",
      why: "京都観光Naviによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「滝口寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=414",
    },
    {
      label: "京都観光Navi「平清盛の京を歩く」滝口寺",
      url: "https://ja.kyoto.travel/kiyomori/detail/044.html",
    },
    {
      label: "きょうと修学旅行ナビ「滝口寺」",
      url: "https://shugakuryoko.kyoto.travel/spot/403/",
    },
    {
      label: "るるぶ&more.「滝口寺」",
      url: "https://rurubu.jp/andmore/spot/80027219",
    },
    {
      label: "じゃらんnet「滝口寺」",
      url: "https://www.jalan.net/kankou/spt_guide000000150101/",
    },
  ],
  checkedAt: "2026-12-05",
};
