import type { KyotoSpot } from "../types";

// 梅宮大社（京都市右京区梅津）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実はニッポン旅マガジン、るるぶ&more.（スポット・梅産祭）、nippon.com（2019年の梅の記事）で確認（2026-12-03）。
// 公式サイトの URL は確かめられなかったので、official は nippon.com の記事。移した年は資料にないので書かない。
// 梅の本数は資料で分かれる（約350本／約35種450本）ので両方書く。祭神の読みは資料で分かれるので書かない。建物の文化財は旅マガジンだけなので「とされる」。

export const UMENOMIYA: KyotoSpot = {
  id: "umenomiya",
  kind: "jinja",
  name: "梅宮大社",
  reading: "うめのみやたいしゃ",
  hitokoto:
    "橘氏の氏神をまつる神社。お酒の神、子授け・安産の神として信仰され、神苑には数百本の梅が咲く。",
  data: [
    [
      "はじまり",
      "橘氏の氏神。平安時代初期に橘嘉智子（檀林皇后）がいまの地に移したとされる",
    ],
    ["まつる神", "酒解神・酒解子神など"],
    ["信仰", "お酒の神、子授け・安産の神"],
    ["神苑", "梅は約350本とも、約35種450本ともいわれる"],
    ["梅産祭", "3月第1日曜。梅で造った梅ジュースがふるまわれる"],
    ["場所", "京都市右京区梅津"],
  ],
  image: {
    src: "/media/kyoto/umenomiya.jpg",
    width: 1280,
    height: 851,
    alt: "梅宮大社の境内に立つ社殿",
    credit: {
      via: "Wikimedia Commons",
      author: "Saigen Jiro",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Umenomiya-taisha_shaden.JPG",
    },
  },
  official: {
    label: "梅宮大社の紹介（nippon.com「京都に春を告げる梅の名所巡り」）",
    url: "https://www.nippon.com/ja/guide-to-japan/gu900084/",
  },
  points: [
    {
      title: "楼門の上の酒樽",
      body: "梅宮大社は酒造の神として信仰され、楼門の上や境内に、酒造りの人びとが名酒を願って奉納した酒樽が並びます。",
      kata: ["tatemono", "kurashi"],
      image: {
        src: "/media/kyoto/umenomiya-p0.jpg",
        width: 1280,
        height: 960,
        alt: "2階建ての楼門。上の階に酒樽がずらりとならぶ",
        caption: "楼門の上にならぶ酒樽",
        credit: {
          via: "Wikimedia Commons",
          author: "KENPEI",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Umenomiya_Taisha_romon.jpg",
        },
      },
    },
    {
      title: "またげ石",
      body: "本殿のそばには「またげ石」があり、夫婦でまたぐと子どもを授かるといわれます。子授けの祈祷を受けると、白い砂を入れたお守り「産砂守（うぶすなまもり）」がさずけられます。",
      kata: ["kurashi"],
    },
    {
      title: "季節の花の神苑",
      body: "神苑は北・東・西に分かれます。西と北の神苑を中心に梅が咲き、例年2月中旬から3月中旬が見ごろです。東神苑はカキツバタと花菖蒲で知られます。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "檀林皇后の祈り",
      body: "嵯峨天皇の皇后・橘嘉智子（檀林皇后）は、子どもを望んでこの神社で祈り、のちの仁明天皇を授かったと伝わります。この話から、子授け・安産の神として信仰されています。",
    },
    {
      title: "「梅」と「産め」",
      body: "境内には、「梅」と「産め」をかけた子宝・安産の絵馬があります。梅の見ごろの3月第1日曜には「梅産祭（うめうめまつり）」が行われます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "平安時代初期にいまの地に移されたとされる" },
    {
      key: "文化財",
      score: 3,
      why: "本殿・楼門など5棟が京都府の文化財とされる",
    },
    { key: "歴史の舞台", score: 3, why: "橘氏と檀林皇后ゆかり" },
    { key: "技", score: 3, why: "3つの神苑" },
    { key: "影響", score: 4, why: "酒造と子授け・安産の信仰" },
  ],
  compare: [
    {
      id: "matsunoo",
      text: "松尾大社も梅宮大社も、お酒の神として信仰される神社。酒樽の並び方を比べましょう。",
    },
    {
      id: "kitanotenmangu",
      text: "北野天満宮も梅宮大社も、梅の名所。梅がそれぞれの神社にとってどんな意味をもつか比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "楼門を見上げよう。上の階にならんでいるものは？",
      choices: ["酒樽", "提灯", "絵馬", "鈴"],
      answer: 0,
      reveal: "酒樽。酒造りの人びとが名酒を願って奉納したものです。",
    },
    {
      id: "m2",
      kind: "find",
      task: "本殿のそばで「またげ石」を見つけよう。どうすると子どもを授かるといわれる？",
      choices: ["夫婦でまたぐ", "3回なでる", "水をかける", "まわりを回る"],
      answer: 0,
      reveal: "夫婦でまたぐ。子授け・安産の神として信仰されています。",
    },
    {
      id: "m3",
      kind: "count",
      task: "神苑はいくつに分かれている？",
      choices: ["2つ", "3つ", "4つ", "5つ"],
      answer: 1,
      reveal: "3つ。北・東・西に分かれ、西と北の神苑を中心に梅が咲きます。",
    },
  ],
  quiz: [
    {
      q: "子どもを望んで梅宮大社に祈り、仁明天皇を授かったと伝わる皇后はだれですか。",
      a: "橘嘉智子（檀林皇后）",
      why: "嵯峨天皇の皇后。",
    },
    {
      q: "夫婦でまたぐと子どもを授かるといわれる、本殿のそばの石を何といいますか。",
      a: "またげ石",
      why: "梅宮大社は子授け・安産の神として信仰される。",
    },
    {
      q: "梅宮大社が信仰されている、飲みものの神様は何の神ですか。",
      a: "お酒（酒造）の神",
      why: "楼門の上に酒樽が並ぶ。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「梅宮大社」",
      url: "https://tabi-mag.jp/ky0024/",
    },
    {
      label: "るるぶ&more.「梅宮大社」",
      url: "https://rurubu.jp/andmore/spot/80027207/",
    },
    {
      label: "nippon.com「京都に春を告げる梅の名所巡り」（2019年）",
      url: "https://www.nippon.com/ja/guide-to-japan/gu900084/",
    },
    {
      label: "るるぶ&more.「梅産祭」",
      url: "https://rurubu.jp/andmore/spot/20004122",
    },
  ],
  checkedAt: "2026-12-03",
};
