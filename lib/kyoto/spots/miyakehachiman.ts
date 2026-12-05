import type { KyotoSpot } from "../types";

// 三宅八幡宮（京都市左京区上高野三宅町22）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「三宅八幡宮」・京都観光Naviの駒札「三宅八幡神社」・京都観光Navi「秋期大祭【三宅八幡宮】」、
// きょうと修学旅行ナビ「三宅八幡宮」、るるぶ&more.「三宅八幡宮」で確かめた（2026-12-05）。クチコミは使わない。
// 奉納絵馬の文化財の指定は「国の重要有形民俗文化財（153枚のうち124枚）」（京都観光Navi）と「京都市有形民俗文化財（大絵馬）」（修学旅行ナビ）で書き方がちがうので、出典名をつけて書く。
// 狛鳩などの石像が目立つ写真、人が写る写真は使わない。料金・時間は書かない。

export const MIYAKEHACHIMAN: KyotoSpot = {
  id: "miyakehachiman",
  kind: "jinja",
  name: "三宅八幡宮",
  reading: "みやけはちまんぐう",
  hitokoto:
    "上高野にある、子どもの守り神として知られる神社。「虫八幡」ともよばれ、八幡神の使いの鳩にちなんで、鳥居の前には狛犬ではなく「狛鳩」がいる。",
  data: [
    ["始まり", "推古天皇の時代、小野妹子が宇佐八幡をまつったと伝わる"],
    ["まつる神", "応神天皇"],
    ["文化財", "奉納絵馬（国の重要有形民俗文化財、京都観光Navi）"],
    ["場所", "京都市左京区上高野三宅町22"],
  ],
  image: {
    src: "/media/kyoto/miyakehachiman.jpg",
    width: 1280,
    height: 935,
    alt: "社殿の前の砂利の上を歩く鳩",
    credit: {
      via: "Wikimedia Commons",
      author: "Aruitaro",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Miyake_hachimangu_keidai.jpg",
    },
  },
  official: {
    label: "京都観光Navi「三宅八幡宮」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=469",
  },
  tour: [
    {
      src: "/media/kyoto/miyakehachiman-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石の鳥居と、桜の咲く長い参道",
      caption: "参道",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Miyake_Hachiman-gu_sando3.jpg",
      },
    },
    {
      src: "/media/kyoto/miyakehachiman-t2.jpg",
      width: 1280,
      height: 960,
      alt: "桜の下の、そりかえった屋根の社殿",
      caption: "本殿",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Miyake_Hachiman-gu_honden.jpg",
      },
    },
    {
      src: "/media/kyoto/miyakehachiman-t3.jpg",
      width: 1280,
      height: 960,
      alt: "石灯ろうのあいだの拝殿",
      caption: "拝殿",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Miyake_Hachiman-gu_haiden.jpg",
      },
    },
  ],
  points: [
    {
      title: "狛鳩",
      body: "京都観光Naviによると、八幡神の使いが鳩であることにちなみ、境内には狛犬ではなく「狛鳩」があります。絵馬やお守りにも鳩があしらわれています。",
      kata: ["kurashi"],
    },
    {
      title: "奉納絵馬",
      body: "京都観光Naviによると、絵馬堂と拝殿には、江戸時代の終わりから明治にかけて奉納された絵馬がたくさんあり、153枚のうち124枚が2009年（平成21）に国の重要有形民俗文化財に指定されました。きょうと修学旅行ナビでは、お礼参りの行列をえがいた大絵馬が京都市有形民俗文化財とされています。",
      kata: ["sakuhin"],
    },
    {
      title: "子どもの守り神",
      body: "京都観光Naviの駒札によると、俗に「虫八幡」とよばれ、江戸時代の終わりごろから、子どもの疳の虫よけの神として信仰を集めてきました。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "小野妹子の祈り",
      body: "京都観光Naviの駒札によると、推古天皇の時代、遣隋使の小野妹子が筑紫で病にかかり、宇佐八幡に祈ったところ回復しました。帰国後、この地に宇佐八幡をまつったのが始まりと伝えられます。",
    },
    {
      title: "秋の大祭",
      body: "京都観光Naviによると、例祭は9月15日です。秋期大祭は「三宅八幡放生会」ともよばれます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "推古天皇の時代に始まると伝わる" },
    { key: "文化財", score: 4, why: "国の重要有形民俗文化財の絵馬" },
    { key: "歴史の舞台", score: 3, why: "小野妹子ゆかり" },
    { key: "技", score: 3, why: "子どもの行列をえがいた絵馬" },
    { key: "影響", score: 3, why: "子どもの守り神" },
  ],
  compare: [
    {
      id: "iwashimizu",
      text: "石清水八幡宮も、八幡神をまつる神社です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "鳥居の前にいる「狛〇」は何の鳥？",
      choices: ["鳩", "鶏", "鳶", "鷺"],
      answer: 0,
      reveal: "鳩です。八幡神の使いが鳩だからです。",
    },
    {
      id: "m2",
      kind: "read",
      task: "三宅八幡宮をこの地にまつったと伝わるのは？",
      choices: ["小野妹子", "聖徳太子", "空海", "菅原道真"],
      answer: 0,
      reveal: "遣隋使の小野妹子です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "三宅八幡宮のもうひとつのよび名は？",
      choices: ["虫八幡", "鳩八幡", "花八幡", "森八幡"],
      answer: 0,
      reveal: "「虫八幡」です。",
    },
  ],
  quiz: [
    {
      q: "三宅八幡宮にまつられている神はだれですか。",
      a: "応神天皇",
      why: "京都観光Navi、京都観光Naviの駒札による。",
    },
    {
      q: "奉納絵馬が国の重要有形民俗文化財に指定されたのは何年ですか。",
      a: "2009年（平成21）",
      why: "京都観光Naviによる。",
    },
    {
      q: "例祭は何月何日ですか。",
      a: "9月15日",
      why: "京都観光Naviによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「三宅八幡宮」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=469",
    },
    {
      label: "京都観光Navi「三宅八幡神社」（駒札）",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=149",
    },
    {
      label: "京都観光Navi「秋期大祭【三宅八幡宮】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=5159",
    },
    {
      label: "きょうと修学旅行ナビ「三宅八幡宮」",
      url: "https://shugakuryoko.kyoto.travel/spot/441/",
    },
    {
      label: "るるぶ&more.「三宅八幡宮」",
      url: "https://rurubu.jp/andmore/spot/80026245",
    },
  ],
  checkedAt: "2026-12-05",
};
