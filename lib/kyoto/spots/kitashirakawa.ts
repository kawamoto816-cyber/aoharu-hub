import type { KyotoSpot } from "../types";

// 北白川天神宮（京都市左京区北白川仕伏町42）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Naviの駒札「北白川天神宮」・「古式御弓神事（御弓祭）【北白川天神宮】」・「高盛御供【北白川天神宮】」、
// 京都観光Naviぷらす「京都一周トレイル 東山コース後編」（北白川天神宮の項）で確かめた（2026-12-05）。
// 移転の年は駒札だけ（文明年間）なので、出典名をつけて書く。座標が確かめられないので geo.ts には入れない。料金・時間は書かない。

export const KITASHIRAKAWA: KyotoSpot = {
  id: "kitashirakawa",
  kind: "jinja",
  name: "北白川天神宮",
  reading: "きたしらかわてんじんぐう",
  hitokoto:
    "白川のほとりの森にある神社。平安京ができる前からといわれる神饌の行事「高盛御供」が伝わり、京都市の登録無形民俗文化財になっている。",
  data: [
    ["始まり", "延喜（10世紀はじめ）より前から"],
    ["まつる神", "少彦名命"],
    [
      "今の場所へ",
      "文明年間（1469〜1487）、足利義政が東山山荘をつくるとき（駒札）",
    ],
    ["場所", "京都市左京区北白川仕伏町42"],
  ],
  image: {
    src: "/media/kyoto/kitashirakawa.jpg",
    width: 1280,
    height: 960,
    alt: "石段と石橋の参道、そのおくの紅葉した山",
    credit: {
      via: "Wikimedia Commons",
      author: "HmanJp",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source:
        "https://commons.wikimedia.org/wiki/File:Kitashirakaw_tenjin_guu_(Shinto_shrine)_in_Kyoto_Kitashirakawa.jpg",
    },
  },
  official: {
    label: "京都観光Navi「北白川天神宮」（駒札）",
    url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=112",
  },
  points: [
    {
      title: "白川をわたる石橋",
      body: "京都観光Naviぷらすによると、参道の石橋の下を白川が流れています。駒札によると、白川の石や砂を使った石工の技術が、神社の前の橋にのこっています。",
      kata: ["ricchi"],
    },
    {
      title: "山の上の本殿",
      body: "京都観光Naviの駒札によると、秋祭りでは百三十三段の石段を神輿をかついで上がります。古式御弓神事でも、行列が階段を上って山の上の本殿へ向かいます。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/kitashirakawa-p1.jpg",
        width: 1280,
        height: 960,
        alt: "森の中の、反った屋根の本殿とこま犬",
        caption: "本殿",
        credit: {
          via: "Wikimedia Commons",
          author: "MH0301",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:KitashirakawaTenjingu001.jpg",
        },
      },
    },
    {
      title: "高盛御供",
      body: "京都観光Naviによると、秋の大祭のはじめに、小芋や大根なます、刻んだするめなどを高く盛った神饌を神前にそなえる行事です。北白川の女性たちが運びます。平安京ができる前からの行事といわれ、1983年（昭和58）に京都市の登録無形民俗文化財になりました。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "義政がうつした神社",
      body: "京都観光Naviの駒札によると、室町幕府の8代将軍・足利義政が、文明年間に東山山荘（のちの銀閣寺）をつくるとき、いまの森に神社をうつしました。",
    },
    {
      title: "三本の矢の神事",
      body: "京都観光Naviによると、正月には「古式御弓神事」があり、宮司が3本の矢を放って、悪いことをはらい、よい年をいのります。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "10世紀より前から" },
    { key: "文化財", score: 3, why: "京都市登録無形民俗文化財の高盛御供" },
    { key: "歴史の舞台", score: 4, why: "足利義政がうつした" },
    { key: "技", score: 3, why: "白川石の石工の技" },
    { key: "影響", score: 3, why: "北白川に伝わる行事" },
  ],
  compare: [
    {
      id: "ginkakuji",
      text: "銀閣寺（足利義政の東山山荘）がつくられたとき、北白川天神宮はいまの場所にうつりました。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "参道の石橋の下を流れる川は？",
      choices: ["白川", "鴨川", "桂川", "高野川"],
      answer: 0,
      reveal: "白川です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "秋祭りで神輿をかついで上がる石段は何段？",
      choices: ["百三十三段", "八十八段", "三十三段", "千段"],
      answer: 0,
      reveal: "百三十三段です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "高盛御供でそなえるものにふくまれないのは？",
      choices: ["ケーキ", "小芋", "大根なます", "刻んだするめ"],
      answer: 0,
      reveal: "ケーキはそなえません。小芋や大根なますなどを高く盛ります。",
    },
  ],
  quiz: [
    {
      q: "北白川天神宮にまつられている神さまはだれですか。",
      a: "少彦名命",
      why: "京都観光Naviの駒札による。",
    },
    {
      q: "北白川天神宮をいまの森にうつしたのはだれですか。",
      a: "足利義政",
      why: "東山山荘をつくるとき（京都観光Naviの駒札）。",
    },
    {
      q: "高盛御供が京都市の登録無形民俗文化財になったのは何年ですか。",
      a: "1983年（昭和58）",
      why: "京都観光Naviによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「北白川天神宮」（駒札）",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=112",
    },
    {
      label: "京都観光Navi「古式御弓神事（御弓祭）【北白川天神宮】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=7493",
    },
    {
      label: "京都観光Navi「高盛御供（たかもりごく）【北白川天神宮】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=4949",
    },
    {
      label: "京都観光Naviぷらす「京都一周トレイル 東山コース後編」",
      url: "https://plus.kyoto.travel/entry/trail_higashiyama03",
    },
  ],
  checkedAt: "2026-12-05",
};
