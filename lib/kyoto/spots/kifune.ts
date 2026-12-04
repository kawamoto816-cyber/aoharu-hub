import type { KyotoSpot } from "../types";

// 貴船神社。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は貴船神社 公式サイトと、GOOD LUCK TRIP（監修：貴船神社）で確認（2026-12-03）。
// 読みは公式サイトのドメイン（kifunejinja.jp）に合わせて「きふね」。絵馬の発祥・和泉式部・玉依姫の黄船は「〜といわれる／伝わる」として書く。

export const KIFUNE: KyotoSpot = {
  id: "kifune",
  kind: "jinja",
  name: "貴船神社",
  reading: "きふねじんじゃ",
  formal: "貴布禰総本宮 貴船神社",
  hitokoto:
    "鴨川の源流・貴船川にまつられた水の神。全国約2000社の水神の総本宮で、本宮・結社・奥宮の3つをめぐる。",
  data: [
    ["まつる神", "高龗神（たかおかみのかみ）。水をつかさどる神"],
    [
      "はじまり",
      "くわしくは不明。677年（白鳳6年）に社殿を建て替えた記録がある",
    ],
    ["全国の水神", "約2000社。貴船神社はその総本宮"],
    ["三社詣", "本宮・結社（中宮）・奥宮をめぐる"],
    ["貴船川", "鴨川の源流。御所の真北にあたる"],
    ["場所", "京都市左京区鞍馬貴船町"],
  ],
  image: {
    src: "/media/kyoto/kifune.jpg",
    width: 1280,
    height: 961,
    alt: "貴船神社の奥宮の狛犬と、奥に見える社殿",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Kifune-jinja_(Kyoto_Sakyo-ku)_Okunomiya_hdsr_S5_08.jpg",
    },
  },
  official: {
    label: "貴船神社 公式サイト（参拝の案内はこちら）",
    url: "https://kifunejinja.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/kifune-t1.jpg",
      width: 1280,
      height: 960,
      alt: "こけにおおわれた、石を積んだ大きなかたまり",
      caption: "奥宮の境内の船形石",
      credit: {
        via: "Wikimedia Commons",
        author: "nnh",
        license: "Public domain",
        source:
          "https://commons.wikimedia.org/wiki/File:Kifune-jinja_funagataiwa.jpeg",
      },
    },
    {
      src: "/media/kyoto/kifune-t2.jpg",
      width: 1280,
      height: 960,
      alt: "高い木々のあいだに、朱色のさくと小さな社が見える",
      caption: "木立の中の結社",
      credit: {
        via: "Wikimedia Commons",
        author: "nnh",
        license: "Public domain",
        source:
          "https://commons.wikimedia.org/wiki/File:Kifune-jinja_yuinoyashiro2.jpeg",
      },
    },
    {
      src: "/media/kyoto/kifune-t3.jpg",
      width: 1280,
      height: 960,
      alt: "こけむした大きな石と、朱色のさくにかこまれた社",
      caption: "結社の境内",
      credit: {
        via: "Wikimedia Commons",
        author: "Yanajin33",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kifune-jinja_Shint%C3%B4_Shrine_-_Yui-no-yashiro.jpg",
      },
    },
  ],
  points: [
    {
      title: "鴨川のみなもと",
      body: "貴船神社は、鴨川の源流である貴船川のほとりにあり、御所の真北にあたります。水の神をまつる神社として、歴代の朝廷から大切にされてきました。",
      kata: ["ricchi"],
    },
    {
      title: "3つのお社をめぐる",
      body: "お参りは、本宮・結社（中宮）・奥宮の3つをめぐる「三社詣」です。本宮では社殿前の石垣から湧く水が御神水とされ、奥宮は、玉依姫命が「黄船」に乗ってたどり着いたと伝わる、はじまりの地です。",
      kata: ["ricchi", "butsuzo"],
      image: {
        src: "/media/kyoto/kifune-p1.jpg",
        width: 1280,
        height: 960,
        alt: "森の中に立つ、木づくりの社殿。前に案内の立て札がある",
        caption: "奥宮の本殿",
        credit: {
          via: "Wikimedia Commons",
          author: "nnh",
          license: "Public domain",
          source:
            "https://commons.wikimedia.org/wiki/File:Kifune-jinja_okumiya-honden.jpeg",
        },
      },
    },
    {
      title: "水にうかべるおみくじ",
      body: "本宮の「水占みくじ」は、御神水にひたすと文字がうかび上がるおみくじです。水の神の神社らしい、くらしの中の信仰の形です。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "絵馬のはじまり",
      body: "雨ごいや雨止みを祈るとき、生きた馬を奉納したことが、絵馬のはじまりともいわれます。嵯峨天皇が生馬を奉納したと伝えられています。",
    },
    {
      title: "和泉式部と結社",
      body: "結社（中宮）には、良い縁をさずける磐長姫命がまつられています。平安時代の歌人・和泉式部がここにお参りして、夫との仲を取りもどしたという話が伝わります。",
      image: {
        src: "/media/kyoto/kifune-s1.jpg",
        width: 1280,
        height: 960,
        alt: "朱色のさくにかこまれた小さな社。両わきに朱色の灯籠が立つ",
        caption: "結社（中宮）",
        credit: {
          via: "Wikimedia Commons",
          author: "nnh",
          license: "Public domain",
          source:
            "https://commons.wikimedia.org/wiki/File:Kifune-jinja_yuinoyashiro.jpeg",
        },
      },
    },
    {
      title: "1300年以上前の記録",
      body: "貴船神社がいつ始まったかは、わかっていません。677年に社殿を建て替えた記録があり、それより古いことがわかります。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "677年に社殿を建て替えた記録がある" },
    {
      key: "文化財",
      score: 2,
      why: "文化財の指定は、今回の出典では確かめられなかった",
    },
    { key: "歴史の舞台", score: 4, why: "朝廷の雨ごい、和泉式部の話" },
    { key: "技", score: 3, why: "3つのお社を川沿いにめぐる配置" },
    { key: "影響", score: 5, why: "全国約2000社の水神の総本宮" },
  ],
  compare: [
    {
      id: "shimogamo",
      text: "貴船川は鴨川の源流。下鴨神社は賀茂川と高野川が合流するところにあります。川の上と下の神社を比べましょう。",
    },
    {
      id: "kuramadera",
      text: "鞍馬寺と貴船神社は、同じ山あいにあるお寺と神社。山の寺と、川の神社のちがいを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "お参りでめぐるお社を数えよう。「三社詣」でめぐるのはいくつ？",
      choices: ["2つ", "3つ", "5つ", "7つ"],
      answer: 1,
      reveal: "3つ。本宮・結社（中宮）・奥宮をめぐります。",
    },
    {
      id: "m2",
      kind: "find",
      task: "本宮で御神水を見つけよう。水はどこから湧いている？",
      choices: ["社殿前の石垣", "大きな木の根もと", "池の中", "鳥居の下"],
      answer: 0,
      reveal:
        "社殿前の石垣。この水におみくじをひたすと文字がうかび上がります。",
    },
    {
      id: "m3",
      kind: "read",
      task: "そばを流れる貴船川は、京都のどの川の源流？",
      choices: ["桂川", "鴨川", "宇治川", "高野川"],
      answer: 1,
      reveal: "鴨川。貴船神社は御所の真北にあたります。",
    },
  ],
  quiz: [
    {
      q: "貴船神社にまつられているのは、何をつかさどる神ですか。",
      a: "水",
      why: "高龗神。全国約2000社の水神の総本宮。",
    },
    {
      q: "貴船川は、京都のどの川の源流ですか。",
      a: "鴨川",
      why: "貴船神社は御所の真北にあたる。",
    },
    {
      q: "本宮・結社・奥宮の3つをめぐるお参りを何といいますか。",
      a: "三社詣",
      why: "奥宮は、はじまりの地と伝わる。",
    },
  ],
  sources: [
    { label: "貴船神社 公式サイト", url: "https://kifunejinja.jp/" },
    {
      label: "GOOD LUCK TRIP「貴船神社」（監修：貴船神社）",
      url: "https://www.gltjp.com/ja/directory/item/11957/",
    },
  ],
  checkedAt: "2026-12-03",
};
