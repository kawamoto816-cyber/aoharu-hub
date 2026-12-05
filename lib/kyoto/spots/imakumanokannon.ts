import type { KyotoSpot } from "../types";

// 今熊野観音寺（泉涌寺の塔頭。京都市東山区泉涌寺山内町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、ニッポン旅マガジン「今熊野観音寺」、るるぶ&more.、京都観光Navi（お砂踏法要）で確かめた（2026-12-05）。公式サイトは確かめられなかった。
// 創建の年（807年）は旅マガジンだけなので、出典名をつける。寺自体の宗派は読んだ資料にないので書かない。料金・時間は書かない。

export const IMAKUMANOKANNON: KyotoSpot = {
  id: "imakumanokannon",
  kind: "tera",
  name: "今熊野観音寺",
  reading: "いまくまのかんのんじ",
  hitokoto:
    "泉涌寺の境内にある、空海がひらいたと伝わる寺。西国三十三所の第15番札所で、頭痛封じ・ぼけ封じの「頭の観音さま」として知られる。",
  data: [
    ["本尊", "十一面観音（空海が自分で彫ったと伝わる、秘仏）"],
    ["札所", "西国三十三所 第15番"],
    ["ご利益", "頭痛封じ・ぼけ封じ"],
    ["場所", "京都市東山区泉涌寺山内町"],
  ],
  image: {
    src: "/media/kyoto/imakumanokannon.jpg",
    width: 1280,
    height: 961,
    alt: "2重の屋根の本堂と、のぼり",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Imakumano_Kannonji_(Higashiyama-ku,_Kyoto)_Main_Hall_hdsr_S5_01.jpg",
    },
  },
  official: {
    label: "ニッポン旅マガジン「今熊野観音寺」",
    url: "https://tabi-mag.jp/ky0085/",
  },
  points: [
    {
      title: "頭の観音さま",
      body: "頭痛封じ・ぼけ封じのご利益があるといわれ、「頭の観音さま」として知られます。旅マガジンによると、後白河上皇の持病の頭痛は、今熊野の観音を信仰してなおったと伝わります。",
      kata: ["butsuzo"],
      image: {
        src: "/media/kyoto/imakumanokannon-p0.jpg",
        width: 960,
        height: 1280,
        alt: "子どもをだく観音の銅像",
        caption: "ぼけ封じ観音",
        credit: {
          via: "Wikimedia Commons",
          author: "Yanajin33",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Imakumano-Kannon-ji_Temple_-_Statue_of_Bokef%C3%BBji-Kannon_in_front_of_Daishi-d%C3%B4.jpg",
        },
      },
    },
    {
      title: "お砂踏み",
      body: "京都観光Naviによると、お砂踏法要では、本堂に四国八十八か所の霊場の砂を袋に入れてしき、その上をふんでお参りします。",
      kata: ["kurashi"],
    },
    {
      title: "空海の霊泉・五智水",
      body: "旅マガジンによると、境内には、空海が錫杖でわき出させたといわれる霊泉「五智水」があります。",
      kata: ["ricchi"],
      image: {
        src: "/media/kyoto/imakumanokannon-p2.jpg",
        width: 960,
        height: 1280,
        alt: "小さな屋根の下の、石の井戸",
        caption: "五智水",
        credit: {
          via: "Wikimedia Commons",
          author: "Yanajin33",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Imakumano-Kannon-ji_Temple_-_Gochi-sui_Water.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "空海がひらいた寺",
      body: "平安時代、嵯峨天皇の願いによって、空海がひらいたと伝わります。旅マガジンによると、807年に空海が寺をつくり、812年に嵯峨天皇の命でお堂がととのえられました。本尊の十一面観音は、空海が自分で彫ったと伝わります。",
    },
    {
      title: "熊野の神と後白河上皇",
      body: "旅マガジンによると、1160年、後白河上皇がここに熊野の神をまねきました。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "空海がひらいたと伝わる" },
    { key: "文化財", score: 2, why: "指定文化財は資料で確かめられなかった" },
    { key: "歴史の舞台", score: 4, why: "後白河上皇の頭痛の言い伝え" },
    { key: "技", score: 3, why: "空海が彫ったと伝わる本尊" },
    {
      key: "影響",
      score: 4,
      why: "西国三十三所の札所として多くの人がお参りする",
    },
  ],
  compare: [
    {
      id: "imakumano",
      text: "新熊野神社も、後白河上皇が熊野の神をまねいた場所です。「今熊野」と「新熊野」、2つの「いまくまの」を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "今熊野観音寺は、西国三十三所の何番の札所？",
      choices: ["第15番", "第1番", "第33番", "第8番"],
      answer: 0,
      reveal: "第15番です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "「頭の観音さま」とよばれるのは、どんなご利益があるから？",
      choices: ["頭痛封じ・ぼけ封じ", "商売はんじょう", "安産", "交通安全"],
      answer: 0,
      reveal: "頭痛封じ・ぼけ封じです。",
    },
    {
      id: "m3",
      kind: "find",
      task: "空海がわき出させたといわれる霊泉をさがそう。何という名前？",
      choices: ["五智水", "延命水", "音羽の滝", "誕生水"],
      answer: 0,
      reveal: "五智水です。",
    },
  ],
  quiz: [
    {
      q: "今熊野観音寺をひらいたと伝わるのはだれですか。",
      a: "空海（弘法大師）",
      why: "嵯峨天皇の願いによる。",
    },
    {
      q: "頭痛がなおったと伝わる上皇はだれですか。",
      a: "後白河上皇",
      why: "旅マガジンによる。",
    },
    {
      q: "今熊野観音寺は、どの大きな寺の境内にありますか。",
      a: "泉涌寺",
      why: "泉涌寺の塔頭。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「今熊野観音寺」",
      url: "https://tabi-mag.jp/ky0085/",
    },
    {
      label: "るるぶ&more.「今熊野観音寺」",
      url: "https://rurubu.jp/andmore/spot/80026836",
    },
    {
      label: "京都観光Navi「お砂踏法要【今熊野観音寺】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=4824",
    },
  ],
  checkedAt: "2026-12-05",
};
