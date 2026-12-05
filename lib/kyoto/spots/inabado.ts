import type { KyotoSpot } from "../types";

// 因幡堂（平等寺。京都市下京区松原通烏丸東入上ル因幡堂町728）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「平等寺（因幡堂）」と駒札「平等寺（因幡薬師）」、京都観光Navi「平清盛の京を歩く」の平等寺(因幡薬師)、
// るるぶ&more.「かわいい動物のお守りがいただける『因幡堂 平等寺』」、まっぷる「平等寺(因幡堂)」で確かめた（2026-12-05）。
// 本堂の年は、1886年（京都観光Navi）と「明治初年」（駒札）で資料がちがうので、出典名をつけて書く。病気の祈願のことはくわしく書かない。
// 写真は人の写りこみを切りとって使う。料金・時間は書かない。

export const INABADO: KyotoSpot = {
  id: "inabado",
  kind: "tera",
  name: "因幡堂（平等寺）",
  reading: "いなばどう（びょうどうじ）",
  hitokoto:
    "因幡国の国司だった橘行平が、因幡の海から引き上げた薬師如来をまつったのが始まりと伝わる町なかの寺。本尊は「日本三如来」のひとつとされる。",
  data: [
    ["始まり", "1003年（長保5）、橘行平が自分の家に薬師如来をまつる"],
    ["宗派・本尊", "真言宗・薬師如来立像（重要文化財）"],
    ["寺の名前", "1171年（承安元）、高倉天皇が「平等寺」と名づける"],
    ["場所", "京都市下京区松原通烏丸東入上ル因幡堂町728"],
  ],
  image: {
    src: "/media/kyoto/inabado.jpg",
    width: 1040,
    height: 863,
    alt: "ちょうちんがならぶ本堂と、松の木",
    credit: {
      via: "Wikimedia Commons",
      author: "KishujiRapid",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Kyoto_Byoudouji.JPG",
    },
  },
  official: {
    label: "京都観光Navi「平等寺（因幡堂）」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=443",
  },
  points: [
    {
      title: "日本三如来",
      body: "京都観光Naviの駒札とるるぶ&more.によると、本尊の薬師如来は、嵯峨釈迦堂（清凉寺）の釈迦如来、信濃の善光寺の阿弥陀如来とならぶ「日本三如来」のひとつとされます。重要文化財です。",
      kata: ["butsuzo"],
    },
    {
      title: "重要文化財の仏像",
      body: "京都観光Naviによると、本尊のほかにも、1213年（建保元）の釈迦如来立像や、鎌倉時代の如意輪観音坐像など、重要文化財の仏像があります。ふだんは非公開です。",
      kata: ["butsuzo"],
    },
    {
      title: "本堂",
      body: "京都観光Naviでは本堂は1886年（明治19）の再建、駒札では明治のはじめの再建とされています。",
      kata: ["tatemono"],
    },
    {
      title: "動物のお守り",
      body: "るるぶ&more.によると、インコや猫、犬などの動物のお守りがあり、看板猫もいます。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "海から引き上げた薬師さま",
      body: "京都観光Naviの駒札によると、997年（長徳3）、因幡国の国司だった橘行平が、都へ帰るとちゅうに夢のお告げを受け、因幡の海から薬師如来像を引き上げました。像は行平を追って都へ飛んできたという話も伝わります。",
      image: {
        src: "/media/kyoto/inabado-s0.jpg",
        width: 832,
        height: 1280,
        alt: "浜辺に立つ貴族の男性と、従者たちをえがいた古い絵巻",
        caption:
          "因幡堂縁起（鎌倉時代）より、夢のお告げを受けて因幡の浜辺に来た橘行平",
        credit: {
          via: "Wikimedia Commons",
          author: "作者不明（鎌倉時代）",
          license: "パブリックドメイン",
          source:
            "https://commons.wikimedia.org/wiki/File:%E5%A4%A2%E3%81%AE%E3%81%8A%E5%91%8A%E3%81%92%E3%82%92%E5%8F%97%E3%81%91%E3%81%A6%E5%9B%A0%E5%B9%A1%E5%9B%BD%E3%81%AE%E8%B3%80%E7%95%99%E6%B4%A5%E3%81%AE%E6%B5%9C%E8%BE%BA%E3%81%AB%E6%9D%A5%E3%81%9F%E6%A9%98%E8%A1%8C%E5%B9%B3.jpg",
        },
      },
    },
    {
      title: "狂言の舞台",
      body: "京都観光Naviによると、狂言の「因幡堂」と「鬼瓦」は、この寺が舞台です。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "1003年に始まる" },
    { key: "文化財", score: 5, why: "重要文化財の仏像と因幡堂縁起" },
    { key: "歴史の舞台", score: 4, why: "高倉天皇が名づけた寺" },
    { key: "技", score: 4, why: "平安・鎌倉時代の仏像" },
    { key: "影響", score: 4, why: "日本三如来のひとつ、狂言の舞台" },
  ],
  compare: [
    {
      id: "seiryoji",
      text: "清凉寺（嵯峨釈迦堂）の釈迦如来も、日本三如来のひとつです。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "本尊の薬師如来は、どこの海から引き上げられた？",
      choices: ["因幡", "伊勢", "若狭", "土佐"],
      answer: 0,
      reveal: "因幡の海。橘行平が引き上げました。",
    },
    {
      id: "m2",
      kind: "read",
      task: "「平等寺」と名づけたのはだれ？",
      choices: ["高倉天皇", "桓武天皇", "後白河天皇", "後水尾天皇"],
      answer: 0,
      reveal: "高倉天皇。1171年のことです。",
    },
    {
      id: "m3",
      kind: "read",
      task: "この寺が舞台になっている芸能は？",
      choices: ["狂言", "歌舞伎", "人形浄瑠璃", "落語"],
      answer: 0,
      reveal: "狂言。「因幡堂」と「鬼瓦」です。",
    },
  ],
  quiz: [
    {
      q: "日本三如来のほかの2つは、どこの仏さまですか。",
      a: "清凉寺（嵯峨釈迦堂）の釈迦如来と、善光寺の阿弥陀如来",
      why: "京都観光Naviの駒札・るるぶ&more.による。",
    },
    {
      q: "薬師如来を引き上げた橘行平は、どんな役目の人でしたか。",
      a: "因幡国の国司",
      why: "京都観光Naviによる。",
    },
    {
      q: "この寺の始まりの話をえがいた絵巻は、何とよばれますか。",
      a: "因幡堂縁起（重要文化財）",
      why: "いまは東京国立博物館にある（京都観光Navi）。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「平等寺（因幡堂）」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=443",
    },
    {
      label: "京都観光Navi「平等寺（因幡薬師）」（駒札）",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=305",
    },
    {
      label: "京都観光Navi「平清盛の京を歩く」平等寺(因幡薬師)",
      url: "https://ja.kyoto.travel/kiyomori/detail/041.html",
    },
    {
      label:
        "るるぶ&more.「かわいい動物のお守りがいただける『因幡堂 平等寺』」",
      url: "https://rurubu.jp/andmore/article/22349",
    },
    {
      label: "まっぷる「平等寺(因幡堂)」",
      url: "https://www.mapple.net/spot/26013567/",
    },
  ],
  checkedAt: "2026-12-05",
};
