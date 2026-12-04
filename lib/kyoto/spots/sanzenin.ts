import type { KyotoSpot } from "../types";

// 三千院。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は文化遺産オンライン「木造阿弥陀如来及両脇侍坐像」、観光庁 多言語解説文「往生極楽院（阿弥陀堂）」、京阪電車「比叡山・大原の寺」、GOOD LUCK TRIP（監修：三千院）で確認（2026-12-03）。
// 往生極楽院を建てた人は資料で分かれる（恵心僧都と妹〔姉〕の安養尼と伝わる／文化庁の解説は『吉記』から真如房上人の創建とする）ので両方を書く。
// わらべ地蔵は現代の作品なので写真は使わず、名前も出さない。仏像の写真は使わない。

export const SANZENIN: KyotoSpot = {
  id: "sanzenin",
  kind: "tera",
  name: "三千院",
  reading: "さんぜんいん",
  hitokoto:
    "最澄の草庵から始まり、皇族が住職をつとめた天台宗の門跡寺院。大原の苔の庭に、国宝の阿弥陀三尊をまつる往生極楽院が建つ。",
  data: [
    ["宗派", "天台宗。三門跡寺院の1つ"],
    ["はじまり", "最澄が比叡山の東塔南谷に結んだ草庵「円融房」とされる"],
    ["いまの場所", "移転をくり返し、明治時代に大原へ"],
    ["名前", "霊元天皇が書いた額にちなむ"],
    ["阿弥陀三尊", "国宝。脇侍の勢至菩薩は1148年（久安4年）の作と銘でわかる"],
    ["場所", "京都市左京区大原"],
  ],
  image: {
    src: "/media/kyoto/sanzenin.jpg",
    width: 1280,
    height: 853,
    alt: "三千院の御殿門。高い石垣の上に建つ門",
    credit: {
      via: "Wikimedia Commons",
      author: "t-mizo",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Goten-mon_gate,_Sanzen-in,_Ohara,_Kyoto_-_Jun_7,_2011.jpg",
    },
  },
  official: {
    label: "三千院 公式サイト（拝観の案内はこちら）",
    url: "https://www.sanzenin.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/sanzenin-t1.jpg",
      width: 1280,
      height: 853,
      alt: "赤いもみじの下の石段と坂道。「三千院」ときざまれた石の柱が立つ",
      caption: "三千院への道",
      credit: {
        via: "Wikimedia Commons",
        author: "ttshr1970",
        license: "CC BY 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Sanzen-in,_Approach_to_Sanzen-in_-1_(November_2014)_-_panoramio.jpg",
      },
    },
    {
      src: "/media/kyoto/sanzenin-t2.jpg",
      width: 1280,
      height: 883,
      alt: "お堂の軒先。木の先に金色の金具がついている",
      caption: "軒先の金具",
      credit: {
        via: "Wikimedia Commons",
        author: "Chi King",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Sanzen-in_%E4%B8%89%E5%8D%83%E9%99%A2_(KYOTO-JAPAN)_(4951385664).jpg",
      },
    },
    {
      src: "/media/kyoto/sanzenin-t3.jpg",
      width: 1280,
      height: 960,
      alt: "杉の木立と、一面のこけ。おくに小さなお堂が見える",
      caption: "杉とこけの庭",
      credit: {
        via: "Wikimedia Commons",
        author: "Motokoka",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Japanese_garden,_Sanzen-in_05.jpg",
      },
    },
  ],
  points: [
    {
      title: "舟の底のような天井",
      body: "往生極楽院の天井は、舟をひっくり返したような形の「舟底天井」です。中の大きな阿弥陀三尊をおさめるためのくふうです。天井の絵は煤で黒くなっていますが、菩薩や天女の姿が少し見えます。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/sanzenin-p0.jpg",
        width: 1280,
        height: 853,
        alt: "紅葉とこけの庭のおくに立つ、小さなお堂",
        caption: "往生極楽院",
        credit: {
          via: "Wikimedia Commons",
          author: "Tetsuhiro Terada",
          license: "CC BY 2.0",
          licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Tetsuhiro_Terada,_Sanzen-in,_Ojo-Gokuraku-in_(Amitabha_Hall).jpg",
        },
      },
    },
    {
      title: "ひざまずく脇侍",
      body: "国宝の阿弥陀三尊は、阿弥陀如来が人をむかえに来る姿（来迎）です。右の観音菩薩は蓮台を持ち、左の勢至菩薩は手を合わせ、どちらもひざをついて座る「大和坐り」です。",
      kata: ["butsuzo"],
    },
    {
      title: "2つの庭",
      body: "宸殿の前の有清園は、苔と杉木立の中を歩いてめぐる池の庭で、往生極楽院はこの庭の中に建ちます。客殿からは、座ってながめる池の庭・聚碧園が見えます。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/sanzenin-p2.jpg",
        width: 1280,
        height: 853,
        alt: "こけの上に杉の木が立ちならび、おくにお堂が見える",
        caption: "こけと杉木立の庭",
        credit: {
          via: "Wikimedia Commons",
          author: "Chi King",
          license: "CC BY 2.0",
          licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Sanzen-in_%E4%B8%89%E5%8D%83%E9%99%A2_(KYOTO-JAPAN)_(4950791861).jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "比叡山から大原へ",
      body: "三千院は、788年に最澄が比叡山に寺を建てたとき、東塔南谷の梨の木の下に結んだ草庵が起こりとされます。その後、坂本や京の町中など移転をくり返し、明治時代に大原に落ち着きました。",
    },
    {
      title: "だれが建てたお堂か",
      body: "往生極楽院は、『往生要集』を書いた恵心僧都が、妹（姉とする資料も）の安養尼と父母のために建てたと伝わります。一方、文化庁の解説は、『吉記』という記録から真如房上人の創建としています。",
    },
    {
      title: "よみがえった天井画",
      body: "黒くなった天井の絵は、近くの円融蔵で、色あざやかに復元されたものを見ることができます。48体の菩薩のうち10体が楽器を奏でています。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "最澄の草庵が起こり。阿弥陀三尊は平安時代" },
    { key: "文化財", score: 5, why: "阿弥陀三尊が国宝" },
    { key: "歴史の舞台", score: 3, why: "皇族が住職をつとめた門跡寺院" },
    { key: "技", score: 5, why: "舟底天井と、大和坐りの脇侍" },
    { key: "影響", score: 4, why: "天台宗の三門跡の1つ。声明の根本道場" },
  ],
  compare: [
    {
      id: "enryakuji",
      text: "三千院のはじまりは、最澄が比叡山に結んだ草庵。延暦寺から大原へ、山の上と山里の寺を比べましょう。",
    },
    {
      id: "byodoin",
      text: "平等院では阿弥陀如来のまわりに雲中供養菩薩がならび、三千院では阿弥陀の左右に2体の菩薩がひざをつきます。平安時代の阿弥陀と菩薩の置き方を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "往生極楽院の天井を見上げよう。何をひっくり返したような形？",
      choices: ["舟", "かさ", "おわん", "はこ"],
      answer: 0,
      reveal:
        "舟。「舟底天井」とよばれ、大きな阿弥陀三尊をおさめるためのくふうです。",
    },
    {
      id: "m2",
      kind: "find",
      task: "阿弥陀三尊の左右の菩薩を見よう。どんな座り方をしている？",
      choices: [
        "あぐらをかいている",
        "ひざをついて座っている",
        "立っている",
        "いすにすわっている",
      ],
      answer: 1,
      reveal: "ひざをついて座る「大和坐り」。人をむかえに来る姿です。",
    },
    {
      id: "m3",
      kind: "count",
      task: "名前のついた池の庭はいくつある？",
      choices: ["1つ", "2つ", "3つ", "4つ"],
      answer: 1,
      reveal: "2つ。歩いてめぐる有清園と、座ってながめる聚碧園です。",
    },
  ],
  quiz: [
    {
      q: "往生極楽院の天井は、何をひっくり返したような形ですか。",
      a: "舟",
      why: "「舟底天井」。中の大きな仏像をおさめるため。",
    },
    {
      q: "阿弥陀三尊の脇侍は、どんな座り方をしていますか。",
      a: "ひざをついて座る「大和坐り」",
      why: "人をむかえに来る（来迎）姿を表している。",
    },
    {
      q: "「三千院」という名前は、何にちなんでいますか。",
      a: "霊元天皇が書いた額",
      why: "移転のたびに名前が変わり、大原で三千院になった。",
    },
  ],
  sources: [
    {
      label:
        "文化遺産オンライン「木造阿弥陀如来及両脇侍坐像（往生極楽院阿弥陀堂安置）」",
      url: "https://online.bunka.go.jp/db/heritages/detail/195753",
    },
    {
      label: "観光庁 多言語解説文データベース「往生極楽院（阿弥陀堂）」",
      url: "https://www.mlit.go.jp/tagengo-db/zhCN/R1-01662.html",
    },
    {
      label: "京阪電車「比叡山・大原の寺」",
      url: "https://www.keihan.co.jp/hiei_pj/temples.php",
    },
    {
      label: "GOOD LUCK TRIP「三千院」（監修：三千院）",
      url: "https://www.gltjp.com/ja/directory/item/12038/",
    },
  ],
  checkedAt: "2026-12-03",
};
