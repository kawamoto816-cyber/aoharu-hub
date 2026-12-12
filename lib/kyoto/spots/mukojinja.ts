import type { KyotoSpot } from "../types";

// 向日神社（京都府向日市向日町北山）。室町時代の本殿（重要文化財）が残る神社。
// 事実は、向日市「向日神社」「向日神社本殿」、京都府「京都の自然200選 向日神社」「向日モデルコース」で確かめた（2026-12-06）。クチコミは使わない。
// まつる神の名前は読んだ資料にないので書かない。「明治神宮のモデル」は京都府の1ページだけなので、出典名をつけて書く。
// 写真は、このときパソコン側から Commons の画像を取れず、権利を確かめられなかったので、のせない（あとで足す）。料金・時間は書かない。

export const MUKOJINJA: KyotoSpot = {
  id: "mukojinja",
  kind: "jinja",
  name: "向日神社",
  reading: "むこうじんじゃ",
  hitokoto:
    "向日市の丘の上にある神社。718年に始まったといわれ、1422年に建てられた室町時代の本殿が、国の重要文化財になっている。",
  data: [
    ["始まり", "718年（養老2年）といわれる"],
    ["本殿", "1422年（応永29年）上棟。国の重要文化財"],
    ["場所", "京都府向日市向日町北山"],
  ],
  image: {
    src: "/media/kyoto/mukojinja.jpg",
    width: 1280,
    height: 848,
    alt: "向日神社の境内。大きな木と社殿",
    credit: {
      via: "Wikimedia Commons",
      author: "Nankou Oronain（Panoramio）",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:%E5%90%91%E6%97%A5%E7%A5%9E%E7%A4%BE_%E5%90%91%E6%97%A5%E5%B8%82%E5%90%91%E6%97%A5%E7%94%BA%E5%8C%97%E5%B1%B1_2013.12.23_-_panoramio.jpg",
    },
  },
  official: {
    label: "向日市「向日神社」",
    url: "https://www.city.muko.kyoto.jp/site/rekishi/1061.html",
  },
  points: [
    {
      title: "室町時代の本殿",
      body: "向日市によると、本殿は1418年（応永25年）に工事が始まり、1422年に棟上げされました。正面の柱の間が3つある「三間社流造」で、屋根は檜皮葺です。1902年に国宝建造物に指定され、1950年からは重要文化財です。",
      kata: ["tatemono"],
    },
    {
      title: "お寺のようなまど",
      body: "向日市によると、本殿の両わきの柱の間には、ふつうはお寺の建物で見られる「連子窓」がついています。まんなかの入口には板の扉があります。",
      kata: ["tatemono"],
    },
    {
      title: "朝日に向かう丘",
      body: "京都府によると、西ノ丘の丘陵の南のはしの高い所にあり、朝日に向かう姿が「向日」の名前のもとといわれます。本殿の北には、カシの古木が緑のトンネルをつくる勝山緑地があります。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "七つの村の守り神",
      body: "向日市によると、物集女や寺戸など七つの郷が、いっしょにまつる守り神としてきました。",
    },
    {
      title: "明治神宮のモデル",
      body: "京都府の「京都の自然200選」の案内では、本殿は明治神宮のモデルになったと紹介されています。",
    },
    {
      title: "古い日本書紀",
      body: "京都府によると、神社が持つ「紙本墨書日本書紀神代紀下巻」も、国の重要文化財です。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "718年の始まりといわれる" },
    { key: "文化財", score: 4, why: "重要文化財の本殿と日本書紀" },
    { key: "歴史の舞台", score: 3, why: "七つの郷の守り神" },
    { key: "技", score: 4, why: "室町時代の三間社流造" },
    { key: "影響", score: 3, why: "明治神宮のモデルと紹介される" },
  ],
  compare: [
    {
      id: "otokunidera",
      text: "乙訓寺は、長岡京市にある古い寺です。2つの場所の古さをくらべてみましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "本殿の屋根は、何でふかれている？",
      choices: ["檜皮（ひのきの皮）", "瓦", "茅", "銅板"],
      answer: 0,
      reveal: "檜皮葺です（向日市）。",
    },
    {
      id: "m2",
      kind: "read",
      task: "本殿が棟上げされたのは、何時代？",
      choices: ["室町時代", "平安時代", "江戸時代", "明治時代"],
      answer: 0,
      reveal: "室町時代の1422年です（向日市）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "「向日」という名前のもとといわれるのは？",
      choices: ["朝日に向かう姿", "川の流れ", "大きな木", "山の名前"],
      answer: 0,
      reveal: "朝日に向かう姿です（京都府）。",
    },
  ],
  quiz: [
    {
      q: "向日神社の本殿の工事が始まったのは何年ですか。",
      a: "1418年（応永25年）",
      why: "向日市、京都府による。",
    },
    {
      q: "向日神社の本殿が国宝建造物に指定されたのは何年ですか。",
      a: "1902年（明治35年）",
      why: "向日市による。",
    },
    {
      q: "本殿の北にある、カシの古木の緑地の名前は何ですか。",
      a: "勝山緑地",
      why: "京都府による。",
    },
  ],
  sources: [
    {
      label: "向日市「向日神社」",
      url: "https://www.city.muko.kyoto.jp/site/rekishi/1061.html",
    },
    {
      label: "向日市「向日神社本殿」",
      url: "https://www.city.muko.kyoto.jp/site/rekishi/1036.html",
    },
    {
      label: "京都府「京都の自然200選 向日神社」",
      url: "https://www.pref.kyoto.jp/select200/historical31.html",
    },
    {
      label: "京都府「向日モデルコース」",
      url: "https://www.pref.kyoto.jp/kyotoyamashiro/model_muko.html",
    },
  ],
  checkedAt: "2026-12-06",
};
