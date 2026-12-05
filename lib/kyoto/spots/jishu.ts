import type { KyotoSpot } from "../types";

// 地主神社（京都市東山区清水一丁目317）。
// 事実は、京都観光Navi「地主神社」・「もみじ祭【地主神社】」・「しまい大国祭【地主神社】」、
// きょうと修学旅行ナビ「地主神社」、るるぶ&more.「恋愛成就なら京都の地主神社へ！」で確かめた（2026-12-05）。
// 京都観光Naviによると、2022年8月19日から約5〜6年、社殿修復工事のため拝観休止。現地でさがすミッションは作らない。
// まつる神は「大国主命」（京都観光Navi しまい大国祭）と「大国天」（るるぶ）で言い方がちがうので、出典名をつけて書く。
// 人が写る写真は使わないか、人の部分を切りとる。料金・時間は書かない。

export const JISHU: KyotoSpot = {
  id: "jishu",
  kind: "jinja",
  name: "地主神社",
  reading: "じしゅじんじゃ",
  hitokoto:
    "東山の清水にある、縁結びの神社。2つの「恋占いの石」で知られる。京都観光Naviによると、2022年8月から社殿の修復工事のため拝観を休止している。",
  data: [
    ["始まり", "神代（日本の建国より前）とされる（京都観光Navi）"],
    ["まつる神", "大国主命（京都観光Navi）"],
    ["本殿", "1633年（寛永10）、徳川家光が再建（重要文化財）"],
    ["場所", "京都市東山区清水一丁目317"],
  ],
  image: {
    src: "/media/kyoto/jishu.jpg",
    width: 950,
    height: 620,
    alt: "朱色の社殿と、その後ろの大きな屋根の本殿",
    credit: {
      via: "Wikimedia Commons",
      author: "KENPEI",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Jishu-jinja_honden.jpg",
    },
  },
  official: {
    label: "京都観光Navi「地主神社」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=2006",
  },
  tour: [
    {
      src: "/media/kyoto/jishu-t1.jpg",
      width: 1280,
      height: 960,
      alt: "瓦屋根の門",
      caption: "総門",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source: "https://commons.wikimedia.org/wiki/File:Jishu-jinja_somon.jpg",
      },
    },
  ],
  points: [
    {
      title: "恋占いの石",
      body: "きょうと修学旅行ナビによると、縄文時代から伝わるといわれ、恋がかなうかを占う石として知られています。るるぶ&more.によると、ひとつの石から目を閉じて、10メートルほど先のもうひとつの石まで歩き、たどりつけたら願いがかなうとされます。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/jishu-p0.jpg",
        width: 1280,
        height: 1270,
        alt: "しめなわをまいた石と「恋占いの石」と書かれた札",
        caption: "恋占いの石",
        credit: {
          via: "Wikimedia Commons",
          author: "Mariemon",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source: "https://commons.wikimedia.org/wiki/File:Jisyu6129.jpg",
        },
      },
    },
    {
      title: "家光が再建した本殿",
      body: "京都観光Naviによると、本殿は1633年（寛永10）に徳川家光が再建したもので、本殿・拝殿・総門と境内地が国の重要文化財です。きょうと修学旅行ナビによると、拝殿の天井の龍は狩野元信の作とされます。",
      kata: ["tatemono"],
    },
    {
      title: "地主桜",
      body: "京都観光Naviによると、境内は桜の名所で、謡曲「田村」「熊野」にもうたわれた名桜「地主桜」があります。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "清水寺より古い神社",
      body: "京都観光Naviによると、始まりは神代とされ、清水・八坂のあたりの土地の神として古くから信仰されてきました。平安京ができたあとは、嵯峨天皇・円融天皇・白河天皇がおとずれたと伝わります。",
    },
    {
      title: "大国主命と大国天",
      body: "京都観光Naviのしまい大国祭のページでは、縁結びの神・大国主命を主祭神としています。るるぶ&more.では、七福神のひとり「大国天」と書かれています。",
    },
    {
      title: "もみじ祭としまい大国祭",
      body: "京都観光Naviによると、11月23日のもみじ祭では巫女が神楽を奉納します。12月第1日曜のしまい大国祭では、その年に感謝し、恋占いの石のお祓いなどを行います。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "神代からとされる" },
    { key: "文化財", score: 4, why: "本殿・拝殿・総門が重要文化財" },
    { key: "歴史の舞台", score: 3, why: "天皇がおとずれたと伝わる" },
    { key: "技", score: 3, why: "家光が再建した本殿" },
    { key: "影響", score: 4, why: "縁結びの神社として知られる" },
  ],
  compare: [
    {
      id: "kiyomizudera",
      text: "地主神社の社殿は、清水寺の本堂と同じく徳川家光が再建しました（きょうと修学旅行ナビ）。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "恋占いの石は、いくつある？",
      choices: ["2つ", "1つ", "3つ", "5つ"],
      answer: 0,
      reveal: "2つです。目を閉じて、ひとつの石からもうひとつの石まで歩きます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "本殿を再建した将軍は？",
      choices: ["徳川家光", "徳川家康", "足利義満", "豊臣秀吉"],
      answer: 0,
      reveal: "徳川家光です（1633年）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "謡曲にもうたわれた、境内の名桜の名前は？",
      choices: ["地主桜", "祇園しだれ桜", "御室桜", "醍醐の桜"],
      answer: 0,
      reveal: "地主桜です。",
    },
  ],
  quiz: [
    {
      q: "地主神社の本殿・拝殿・総門は、国の何に指定されていますか。",
      a: "重要文化財",
      why: "京都観光Navi、きょうと修学旅行ナビによる。",
    },
    {
      q: "恋占いの石の、2つの石のあいだはおよそ何メートルですか。",
      a: "10メートルほど",
      why: "るるぶ&more.による。",
    },
    {
      q: "もみじ祭は毎年何月何日ですか。",
      a: "11月23日",
      why: "京都観光Naviによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「地主神社」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=2006",
    },
    {
      label: "京都観光Navi「もみじ祭【地主神社】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=5107",
    },
    {
      label: "京都観光Navi「しまい大国祭【地主神社】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=5115",
    },
    {
      label: "きょうと修学旅行ナビ「地主神社」",
      url: "https://shugakuryoko.kyoto.travel/spot/392/",
    },
    {
      label: "るるぶ&more.「恋愛成就なら京都の地主神社へ！」",
      url: "https://rurubu.jp/andmore/article/10809",
    },
  ],
  checkedAt: "2026-12-05",
};
