import type { KyotoSpot } from "../types";

// 宝筐院（京都市右京区嵯峨釈迦堂門前南中院町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「宝筐院」（寺院の案内・駒札・紅葉だより）、るるぶ&more.「宝筐院」で確かめた（2026-12-05）。
// 楠木正行のことは、たたかいのくわしいことは書かず、「敵味方に分かれた2人の墓が並ぶ」という伝えだけを書く。
// 料金・時間は書かない。

export const HOKYOIN: KyotoSpot = {
  id: "hokyoin",
  kind: "tera",
  name: "宝筐院",
  reading: "ほうきょういん",
  hitokoto:
    "嵯峨の紅葉の名所。平安時代に白河天皇が建てた寺が始まりで、室町幕府の2代将軍・足利義詮ゆかりの寺。南北朝時代に敵と味方に分かれた、楠木正行と義詮の墓が並ぶと伝わる。",
  data: [
    ["始まり", "平安時代、白河天皇が建てる（はじめは善入寺）"],
    ["名前の由来", "足利義詮の院号「宝筐院」"],
    ["紅葉の見ごろ", "例年11月中旬〜下旬"],
    ["場所", "京都市右京区嵯峨釈迦堂門前南中院町"],
  ],
  image: {
    src: "/media/kyoto/hokyoin.jpg",
    width: 1280,
    height: 853,
    alt: "まっ赤な紅葉の下をのびる石の道",
    credit: {
      via: "Wikimedia Commons",
      author: "Raita Futo",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:H%C5%8Dky%C5%8Din_Temple_(51472685036).jpg",
    },
  },
  official: {
    label: "京都観光Navi「宝筐院」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=457",
  },
  tour: [
    {
      src: "/media/kyoto/hokyoin-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石段の上の瓦屋根の門と、寺の名をきざんだ石柱",
      caption: "入口の門",
      credit: {
        via: "Wikimedia Commons",
        author: "Yanajin33",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Le_Temple_H%C3%B4ky%C3%B4-in_-_La_porte_de_l%27entr%C3%A9e.jpg",
      },
    },
  ],
  points: [
    {
      title: "紅葉の庭",
      body: "京都観光Naviによると、庭にはたくさんのモミジやドウダンツツジがあり、晩秋から初冬にかけて、みごとな紅葉を見せます。例年の見ごろは11月中旬から下旬です。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/hokyoin-p0.jpg",
        width: 1280,
        height: 853,
        alt: "塀の上に広がる、赤やだいだい色の紅葉",
        caption: "庭の紅葉",
        credit: {
          via: "Wikimedia Commons",
          author: "Raita Futo",
          license: "CC BY 2.0",
          licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:H%C5%8Dky%C5%8Din_Temple_(51471918052).jpg",
        },
      },
    },
    {
      title: "ならんだ2つの石塔",
      body: "京都観光Naviの駒札によると、境内には、楠木正行（楠木正成の子）の首塚と伝わる五輪石塔と、足利義詮の墓と伝わる三層の石塔があります。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "敵どうしの墓がならぶ",
      body: "京都観光Naviによると、楠木正行と足利義詮は、南北朝時代に敵と味方に分かれていました。義詮は正行の人がらをしたい、そばにほうむるように言いのこしたため、2人の墓がならんでいるといわれます。",
    },
    {
      title: "善入寺から宝筐院へ",
      body: "京都観光Naviの駒札によると、はじめは善入寺とよばれていました。南北朝時代に夢窓疎石の弟子・黙庵が入り、足利義詮の助けで建物が整えられました。義詮がなくなったあと、その院号「宝筐院」から、いまの名前になりました。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "平安時代に始まる" },
    { key: "文化財", score: 3, why: "正行と義詮の墓と伝わる石塔" },
    { key: "歴史の舞台", score: 5, why: "南北朝時代の敵どうしの墓がならぶ" },
    { key: "技", score: 3, why: "モミジとドウダンツツジの庭" },
    { key: "影響", score: 4, why: "嵯峨の紅葉の名所として知られる" },
  ],
  compare: [
    {
      id: "seiryoji",
      text: "宝筐院は、嵯峨の清凉寺（嵯峨釈迦堂）の近くにあります。",
    },
    {
      id: "tenryuji",
      text: "天龍寺も夢窓疎石ゆかりの寺です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "庭を赤くそめる、紅葉する木は？",
      choices: ["モミジ", "サクラ", "マツ", "スギ"],
      answer: 0,
      reveal: "モミジ。ドウダンツツジも紅葉します。",
    },
    {
      id: "m2",
      kind: "read",
      task: "宝筐院の名前は、だれの院号からとられた？",
      choices: ["足利義詮", "足利尊氏", "足利義満", "白河天皇"],
      answer: 0,
      reveal: "足利義詮。室町幕府の2代将軍です。",
    },
    {
      id: "m3",
      kind: "count",
      task: "ならんでいる石塔は、何人の墓と伝わる？",
      choices: ["2人", "1人", "3人", "5人"],
      answer: 0,
      reveal: "2人。楠木正行と足利義詮です。",
    },
  ],
  quiz: [
    {
      q: "宝筐院は、はじめ何という名前でしたか。",
      a: "善入寺",
      why: "京都観光Naviの駒札による。",
    },
    {
      q: "義詮の墓とならぶ墓は、だれの墓と伝わりますか。",
      a: "楠木正行（楠木正成の子）",
      why: "南北朝時代、敵と味方に分かれていた。",
    },
    {
      q: "宝筐院の紅葉の見ごろは、例年いつごろですか。",
      a: "11月中旬〜下旬",
      why: "京都観光Naviの紅葉だよりによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「宝筐院」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=457",
    },
    {
      label: "京都観光Navi「宝筐院」（駒札）",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=367",
    },
    {
      label: "京都観光Navi 紅葉だより「宝筐院」",
      url: "https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1224",
    },
    {
      label: "るるぶ&more.「宝筐院」",
      url: "https://rurubu.jp/andmore/spot/80027202",
    },
  ],
  checkedAt: "2026-12-05",
};
