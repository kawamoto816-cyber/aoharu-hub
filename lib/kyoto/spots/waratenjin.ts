import type { KyotoSpot } from "../types";

// わら天神宮（敷地神社。京都市北区衣笠天神森町10）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「敷地神社」・「春季例大祭（北山お弓祭）【わら天神宮】」、るるぶ&more.「敷地神社(わら天神宮)」、
// じゃらん「わら天神宮」（編集の説明だけ）で確かめた（2026-12-05）。
// まつる神の名の書き方は資料によってちがう（木花咲耶姫命／木華開耶姫命）ので、京都観光Naviの書き方を使う。
// 人が写っている写真は使わない。料金・時間は書かない。

export const WARATENJIN: KyotoSpot = {
  id: "waratenjin",
  kind: "jinja",
  name: "わら天神宮（敷地神社）",
  reading: "わらてんじんぐう（しきちじんじゃ）",
  hitokoto:
    "北山の神をまつる古い神社で、正式な名前は敷地神社。安産のお守りが稲わらでできていることから「わら天神」とよばれる。金閣寺がつくられたとき、いまの場所にうつった。",
  data: [
    ["始まり", "平安京ができる前と考えられる（北山の神）"],
    ["まつる神", "木花咲耶姫命"],
    [
      "今の場所へ",
      "1397年（応永4）、足利義満の北山第（のちの金閣寺）づくりのとき",
    ],
    ["場所", "京都市北区衣笠天神森町10"],
  ],
  image: {
    src: "/media/kyoto/waratenjin.jpg",
    width: 1280,
    height: 853,
    alt: "石の鳥居と、左右のこま犬、まっすぐな参道",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Shikichi_jinja_komainu.jpg",
    },
  },
  official: {
    label: "京都観光Navi「敷地神社」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=499",
  },
  tour: [
    {
      src: "/media/kyoto/waratenjin-t1.jpg",
      width: 1280,
      height: 853,
      alt: "石段の上の拝殿と、石灯ろう",
      caption: "拝殿",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Shikichi_jinja_haiden.jpg",
      },
    },
    {
      src: "/media/kyoto/waratenjin-t2.jpg",
      width: 1280,
      height: 853,
      alt: "四方が開いた舞殿",
      caption: "舞殿",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Shikichi_jinja_Maidono.jpg",
      },
    },
  ],
  points: [
    {
      title: "わらのお守り",
      body: "京都観光Naviによると、むかしから安産の神として信仰され、安産のお守りが稲わらでできているのがめずらしいことから「わら天神宮」とよばれるようになりました。わらに節があるかどうかについての言い伝えもあります。",
      kata: ["kurashi"],
    },
    {
      title: "六勝神社",
      body: "るるぶ&more.によると、本社の右がわには六勝神社があり、必勝・成功・開運・合格の神としてうやまわれています。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/waratenjin-p1.jpg",
        width: 1280,
        height: 853,
        alt: "こま犬の奥にある、緑の屋根のお社",
        caption: "六勝神社",
        credit: {
          via: "Wikimedia Commons",
          author: "Hyppolyte de Saint-Rambert",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Shikichi_jinja_Rokush%C5%8D-jinja.jpg",
        },
      },
    },
    {
      title: "綾杉明神",
      body: "るるぶ&more.によると、本社の左がわには末社の綾杉明神があります。三十六歌仙のひとり清原元輔がよんだ歌が『拾遺和歌集』に選ばれていると紹介されています。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "金閣寺のためにうつった",
      body: "じゃらんの説明によると、もとは北山天神丘にありました。京都観光Naviによると、1397年（応永4）、足利義満が北山第（のちの金閣寺）をつくったとき、お参りしにくくなったため、いまの場所にうつされました。",
    },
    {
      title: "北山お弓祭",
      body: "京都観光Naviによると、春の例大祭では神事のあとに「北山お弓祭」が行われ、境内の射場で弓士たちが矢を放ちます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "平安京より前と考えられる" },
    { key: "文化財", score: 2, why: "古い末社と歌のゆかり" },
    { key: "歴史の舞台", score: 4, why: "金閣寺づくりでうつった" },
    { key: "技", score: 2, why: "わらのお守り" },
    { key: "影響", score: 3, why: "わら天神として親しまれる" },
  ],
  compare: [
    {
      id: "kinkakuji",
      text: "金閣寺（北山第）がつくられたことで、わら天神はいまの場所にうつりました。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "「わら天神」とよばれるのは、何がわらでできているから？",
      choices: ["安産のお守り", "鳥居", "屋根", "しめ縄だけ"],
      answer: 0,
      reveal: "安産のお守り。稲わらでできています。",
    },
    {
      id: "m2",
      kind: "find",
      task: "本社の右がわにある、合格祈願でも知られるお社は？",
      choices: ["六勝神社", "八坂神社", "白峯神宮", "護王神社"],
      answer: 0,
      reveal: "六勝神社。必勝・成功・開運・合格の神です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "わら天神がいまの場所にうつるきっかけになった建物は？",
      choices: ["北山第（のちの金閣寺）", "二条城", "銀閣寺", "平安神宮"],
      answer: 0,
      reveal: "北山第。足利義満がつくりました。",
    },
  ],
  quiz: [
    {
      q: "わら天神宮の正式な名前は何ですか。",
      a: "敷地神社",
      why: "京都観光Naviによる。",
    },
    {
      q: "わら天神宮がいまの場所にうつったのは何年ですか。",
      a: "1397年（応永4）",
      why: "足利義満の北山第づくりのとき（京都観光Navi）。",
    },
    {
      q: "春の例大祭で行われる、弓の行事の名前は何ですか。",
      a: "北山お弓祭",
      why: "京都観光Naviによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「敷地神社」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=499",
    },
    {
      label: "京都観光Navi「春季例大祭（北山お弓祭）【わら天神宮】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=4242",
    },
    {
      label: "るるぶ&more.「敷地神社(わら天神宮)」",
      url: "https://rurubu.jp/andmore/spot/80025974",
    },
    {
      label: "じゃらん「わら天神宮」（編集の説明）",
      url: "https://www.jalan.net/kankou/spt_guide000000168302/",
    },
  ],
  checkedAt: "2026-12-05",
};
