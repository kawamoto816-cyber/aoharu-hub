import type { KyotoSpot } from "../types";

// 二尊院（京都市右京区嵯峨）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は GOOD LUCK TRIP（基本情報・要旨。口コミ欄は使わない）、るるぶ&more.（紅葉）、京都観光Navi（桜）、京都市の景観資料（PDF）で確認（2026-12-03）。
// 公式サイトの URL は GOOD LUCK TRIP と京都観光Navi の掲載による。正式名・開基の円仁は口コミだけなので書かない（るるぶの「慈覚大師」で書く）。
// 時雨亭跡は資料で場所が分かれる（二尊院／厭離庵）ので書かない。総門は GOOD LUCK TRIP だけ。

export const NISONIN: KyotoSpot = {
  id: "nisonin",
  kind: "tera",
  name: "二尊院",
  reading: "にそんいん",
  hitokoto:
    "釈迦如来と阿弥陀如来の2体を本尊にまつる、嵯峨野の天台宗の寺。「紅葉の馬場」とよばれる長い参道で知られる。",
  data: [
    ["宗派", "天台宗"],
    [
      "はじまり",
      "承和年間（834〜848年）。嵯峨天皇が建て、開祖は慈覚大師とされる",
    ],
    ["本尊", "釈迦如来立像と阿弥陀如来立像（どちらも重要文化財）"],
    ["名前の由来", "2体の如来（二尊）をまつることから"],
    ["参道", "「紅葉の馬場」。春は桜、秋は紅葉"],
    ["場所", "京都市右京区嵯峨"],
  ],
  image: {
    src: "/media/kyoto/nisonin.jpg",
    width: 1280,
    height: 853,
    alt: "二尊院の大きな屋根のお堂と、手前の松の庭",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source: "https://commons.wikimedia.org/wiki/File:Nisonin03s3200.jpg",
    },
  },
  official: {
    label: "二尊院 公式サイト（拝観の案内はこちら）",
    url: "https://nisonin.jp/",
  },
  points: [
    {
      title: "送る仏と迎える仏",
      body: "本尊は、右に釈迦如来、左に阿弥陀如来の2体の立像で、「遣迎二尊像」とよばれます。鎌倉時代の中ごろ、春日仏師がつくったと伝わり、どちらも重要文化財です。寺の名前も、この2体の如来から来ています。",
      kata: ["butsuzo", "sakuhin"],
    },
    {
      title: "紅葉の馬場",
      body: "長い参道は「紅葉の馬場」とよばれ、約100mにわたってモミジとサクラが交互に植えられています。春は桜並木（例年4月上旬が見ごろ）、秋は紅葉の名所です。",
      kata: ["niwa", "ricchi"],
    },
    {
      title: "城から来た総門",
      body: "総門は、伏見城にあった薬医門を、1613年に角倉了以が移して寄進したものとされます。室町時代の建物で、京都市指定文化財です。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "法然と湛空",
      body: "二尊院は法然ゆかりの寺として知られます。法然がここに庵を結び、弟子の湛空が寺を再興したとされます。",
    },
    {
      title: "天皇の分骨",
      body: "境内には、嵯峨天皇・土御門天皇・後嵯峨天皇・亀山天皇などの分骨を納めたと伝わる場所があります。",
      image: {
        src: "/media/kyoto/nisonin-s1.jpg",
        width: 1280,
        height: 960,
        alt: "木々のむこうに広がる、嵯峨野の家なみと山",
        caption: "境内の高いところから見た嵯峨野",
        credit: {
          via: "Wikimedia Commons",
          author: "Daderot",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Nisonin_-_Kyoto_-_DSC06236.JPG",
        },
      },
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "承和年間（9世紀）に開かれた" },
    {
      key: "文化財",
      score: 4,
      why: "本尊の2体が重要文化財、総門が京都市指定文化財",
    },
    { key: "歴史の舞台", score: 4, why: "嵯峨天皇・法然ゆかり" },
    { key: "技", score: 4, why: "鎌倉時代の2体の如来像" },
    { key: "影響", score: 3, why: "法然ゆかりの寺" },
  ],
  compare: [
    {
      id: "jojakkoji",
      text: "常寂光寺と二尊院は、どちらも小倉山のふもとの寺。城の建物を移した本堂と総門を比べましょう。",
    },
    {
      id: "komyoji",
      text: "光明寺も二尊院も、法然ゆかりの寺。法然とのかかわり方を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "本堂で本尊を見よう。ならんで立つ仏像は何体？",
      choices: ["1体", "2体", "3体", "5体"],
      answer: 1,
      reveal:
        "2体。右に釈迦如来、左に阿弥陀如来で、「遣迎二尊像」とよばれます。",
    },
    {
      id: "m2",
      kind: "find",
      task: "総門を見つけよう。この門は、もとはどこの城にあった？",
      choices: ["伏見城", "大坂城", "二条城", "安土城"],
      answer: 0,
      reveal: "伏見城。1613年に角倉了以が移して寄進したものとされます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "長い参道「紅葉の馬場」は、およそ何m？",
      choices: ["約30m", "約100m", "約300m", "約1km"],
      answer: 1,
      reveal: "約100m。モミジとサクラが交互に植えられています。",
    },
  ],
  quiz: [
    {
      q: "二尊院の「二尊」とは、どの2体の仏さまのことですか。",
      a: "釈迦如来と阿弥陀如来",
      why: "どちらも重要文化財の立像。",
    },
    {
      q: "二尊院の長い参道は、何とよばれていますか。",
      a: "紅葉の馬場",
      why: "モミジとサクラが交互に植えられている。",
    },
    {
      q: "二尊院の総門は、もとはどこにあった門とされますか。",
      a: "伏見城",
      why: "1613年に角倉了以が移して寄進したとされる。",
    },
  ],
  sources: [
    {
      label: "GOOD LUCK TRIP「二尊院」",
      url: "https://www.gltjp.com/ja/directory/item/13384/",
    },
    {
      label: "るるぶ&more.「二尊院」紅葉",
      url: "https://rurubu.jp/andmore/spot/80027208/koyo",
    },
    {
      label: "京都観光Navi（京都市観光協会）桜だより「二尊院」",
      url: "https://ja.kyoto.travel/flower/sakura/single.php?flower_id=1124",
    },
    {
      label: "京都市 景観資料（天龍寺・嵯峨）PDF",
      url: "https://www.city.kyoto.lg.jp/tokei/cmsfiles/contents/0000339/339942/09_tenryuji_saga.pdf",
    },
  ],
  checkedAt: "2026-12-03",
};
