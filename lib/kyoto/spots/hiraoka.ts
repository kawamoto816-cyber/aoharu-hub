import type { KyotoSpot } from "../types";

// 平岡八幡宮（梅ケ畑八幡宮。京都市右京区梅ヶ畑宮ノ口町23）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「平岡八幡宮」、きょうと修学旅行ナビ「平岡八幡宮」、とっておきの京都「平岡八幡宮の桜♪花の天井の特別公開…」と
// 平岡八幡宮の紹介（2020年）、じゃらん「平岡八幡宮」（基本情報とイベントの案内だけ）で確かめた（2026-12-05）。
// 本殿の文政9年（1826）の工事は、「修復」（京都観光Navi）と「再建」（修学旅行ナビ・とっておきの京都）で資料がちがうので、出典名をつけて書く。
// 花の天井は春と秋の特別拝観のときだけ見られるので、そのことを書き、写真は使わない。白玉椿の樹齢は資料がちがうので書かない。料金・時間は書かない。

export const HIRAOKA: KyotoSpot = {
  id: "hiraoka",
  kind: "jinja",
  name: "平岡八幡宮",
  reading: "ひらおかはちまんぐう",
  hitokoto:
    "高雄の神護寺の守り神として、弘法大師（空海）が開いたと伝わる八幡宮。本殿の天井には44面の花の絵「花の天井」があり、春と秋の特別拝観で見られる。椿の名所でもある。",
  data: [
    ["始まり", "809年（大同4）、弘法大師が神護寺の守り神として創建"],
    ["別の名前", "梅ケ畑八幡宮"],
    ["花の天井", "本殿の内陣の天井に44面（春と秋の特別拝観）"],
    ["場所", "京都市右京区梅ヶ畑宮ノ口町23"],
  ],
  image: {
    src: "/media/kyoto/hiraoka.jpg",
    width: 1280,
    height: 960,
    alt: "石段の上にある、朱色の柵にかこまれた本殿",
    credit: {
      via: "Wikimedia Commons",
      author: "Yanajin33",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Le_Temple_Shint%C3%B4_Hiraoka_Hachiman-g%C3%BB_-_Le_lieu_du_culte_(Shin-den).jpg",
    },
  },
  official: {
    label: "京都観光Navi「平岡八幡宮」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=444",
  },
  tour: [
    {
      src: "/media/kyoto/hiraoka-t1.jpg",
      width: 1280,
      height: 960,
      alt: "道の入口に立つ石の鳥居と、桜の木",
      caption: "入口の石鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "Yanajin33",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Le_Temple_Shint%C3%B4_Hiraoka_Hachiman-g%C3%BB_-_Le_torii_en_pierre_de_l%27entr%C3%A9e.jpg",
      },
    },
    {
      src: "/media/kyoto/hiraoka-t2.jpg",
      width: 1280,
      height: 848,
      alt: "赤い毛せんをしいた台がならぶ、四方が開いた建物",
      caption: "舞殿",
      credit: {
        via: "Wikimedia Commons",
        author: "Nankou Oronain",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E5%B9%B3%E5%B2%A1%E5%85%AB%E5%B9%A1%E5%AE%AE%E3%81%AE%E8%88%9E%E6%AE%BF_%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA_Hiraoka_Hachimang%C5%AB_2013.11.21_-_panoramio.jpg",
      },
    },
    {
      src: "/media/kyoto/hiraoka-t3.jpg",
      width: 1280,
      height: 853,
      alt: "紅葉した木と、石段の上の建物",
      caption: "秋の境内",
      credit: {
        via: "Wikimedia Commons",
        author: "Nankou Oronain",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E5%B9%B3%E5%B2%A1%E5%85%AB%E5%B9%A1%E5%AE%AE_%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA_Hiraoka_Hachimangu_2013.11.21_-_panoramio.jpg",
      },
    },
  ],
  points: [
    {
      title: "花の天井",
      body: "京都観光Naviととっておきの京都によると、本殿の内陣の天井は44のます目に分かれ、その一つひとつに極彩色の花の絵がえがかれています。山桜・牡丹・水仙・菖蒲などがあり、「花の天井」とよばれます。とっておきの京都によると、えがいたのは画工の綾戸鐘次郎藤原之信です。ふだんは非公開で、毎年春と秋の特別拝観のときに見られます。",
      kata: ["sakuhin"],
    },
    {
      title: "本殿",
      body: "とっておきの京都によると、室町時代に火事で社殿が焼け、足利義満が建てなおしました。いまの本殿は文政9年（1826）のもので、京都観光Naviでは「修復」、修学旅行ナビやとっておきの京都では「再建」と書かれています。じゃらんのイベントの案内では、京都市の有形文化財とされています。",
      kata: ["tatemono"],
    },
    {
      title: "椿の小径",
      body: "とっておきの京都によると、境内の「椿の小径」には約200種300本の椿があり、樹齢500年の「平岡八幡ヤブ椿」もあります。春には「椿を愛でる会」が開かれます。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/hiraoka-p2.jpg",
        width: 1280,
        height: 960,
        alt: "赤い花をたくさんつけた椿の木",
        caption: "やぶ椿",
        credit: {
          via: "Wikimedia Commons",
          author: "Yanajin33",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Le_Temple_Shint%C3%B4_Hiraoka_Hachiman-g%C3%BB_-_L%27arbre_de_cam%C3%A9lia.jpg",
        },
      },
    },
    {
      title: "大きな椎の木",
      body: "京都観光Naviによると、本殿の前の椎は樹齢約600年以上で、京都市でいちばん太いクラスの椎です。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "空海がえがいた八幡さま",
      body: "京都観光Naviによると、弘法大師が神護寺の守り神として、自分でえがいた僧の姿の八幡神（僧形八幡神像）を御神体として開いた、山城国でいちばん古い八幡宮です。とっておきの京都によると、豊前国の宇佐八幡宮から神さまをむかえました。",
    },
    {
      title: "一夜で咲いた白玉椿",
      body: "きょうと修学旅行ナビによると、願い事をしたら白玉椿が一夜で花を開き、願いがかなったという伝説があります。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "809年、弘法大師が開いたと伝わる" },
    { key: "文化財", score: 4, why: "京都市の有形文化財の本殿" },
    { key: "歴史の舞台", score: 4, why: "神護寺の守り神、足利義満の再建" },
    { key: "技", score: 5, why: "極彩色の花の絵44面" },
    { key: "影響", score: 3, why: "白玉椿の伝説と椿の名所" },
  ],
  compare: [
    {
      id: "jingoji",
      text: "神護寺は、平岡八幡宮が守り神となった高雄の寺です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "花の天井には、花の絵が何面ある？",
      choices: ["44面", "4面", "14面", "100面"],
      answer: 0,
      reveal: "44面。ます目の一つひとつに花がえがかれています。",
    },
    {
      id: "m2",
      kind: "find",
      task: "本殿の前にある、樹齢600年以上の大きな木は？",
      choices: ["椎", "松", "杉", "銀杏"],
      answer: 0,
      reveal: "椎。京都市でいちばん太いクラスです。",
    },
    {
      id: "m3",
      kind: "read",
      task: "平岡八幡宮が守り神となったお寺は？",
      choices: ["神護寺", "東寺", "清水寺", "延暦寺"],
      answer: 0,
      reveal: "神護寺。高雄の寺です。",
    },
  ],
  quiz: [
    {
      q: "平岡八幡宮を開いたと伝わるのはだれですか。",
      a: "弘法大師（空海）",
      why: "京都観光Naviととっておきの京都による。",
    },
    {
      q: "花の天井は、ふだん見られますか。",
      a: "ふだんは非公開で、春と秋の特別拝観のときに見られる",
      why: "京都観光Navi・とっておきの京都による。",
    },
    {
      q: "白玉椿には、どんな伝説がありますか。",
      a: "願い事をしたら一夜で花が開き、願いがかなった",
      why: "きょうと修学旅行ナビによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「平岡八幡宮」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=444",
    },
    {
      label: "きょうと修学旅行ナビ「平岡八幡宮」",
      url: "https://shugakuryoko.kyoto.travel/spot/456/",
    },
    {
      label:
        "とっておきの京都「平岡八幡宮の桜♪花の天井の特別公開と桜＆椿を同時に愛でる」",
      url: "https://totteoki.kyoto.travel/47774/",
    },
    {
      label: "とっておきの京都「平岡八幡宮」（2020年）",
      url: "https://totteoki.kyoto.travel/events/11934/",
    },
    {
      label: "じゃらん「平岡八幡宮」（基本情報とイベントの案内）",
      url: "https://www.jalan.net/kankou/spt_guide000000189869/",
    },
  ],
  checkedAt: "2026-12-05",
};
