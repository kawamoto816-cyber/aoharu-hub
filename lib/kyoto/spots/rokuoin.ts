import type { KyotoSpot } from "../types";

// 鹿王院（京都市右京区嵯峨北堀町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi（京都市観光協会）の「京の冬の旅」鹿王院のページ、京福電気鉄道のプレスリリース（2023年、newscast.jp）、
//   ジョルダンニュース（2023年）、文化遺産オンライン（文化庁）「鹿王院文書」で確かめた（2026-12-04）。
// 建てた年は、文化遺産オンライン・京福・ジョルダンの1380年（康暦2年）。山門だけ京福が1379年とするので、山門の年は書かない。
// 名前の由来は京福のリリースだけにあり、2つの説として書く。
// 本尊は、京都観光Navi が運慶作と伝える、京福は南北朝時代（14世紀）とするので、作者・年は書かない。
// 公式サイトは京福のリリースにある https://rokuouin.com/ 。拝観料・時間は書かない。

export const ROKUOIN: KyotoSpot = {
  id: "rokuoin",
  kind: "tera",
  name: "鹿王院",
  reading: "ろくおういん",
  hitokoto:
    "足利義満が建てた大きな禅寺・宝幢寺がなくなったあとも、のこりつづけた寺。嵐山を借景にした苔の庭と、お釈迦さまの歯をまつる舎利殿がある。",
  data: [
    ["宗派", "臨済宗"],
    [
      "始まり",
      "1380年（康暦2年）、足利義満が建てた宝幢寺の開山塔（開いた僧のための塔）。開いた僧は春屋妙葩",
    ],
    ["庭園", "嵐山を借景にした枯山水の庭。京都市指定名勝"],
    ["文化財", "「鹿王院文書」は国の重要文化財"],
    ["場所", "京都市右京区嵯峨北堀町。嵐電「鹿王院」駅のすぐ近く"],
  ],
  image: {
    src: "/media/kyoto/rokuoin.jpg",
    width: 1280,
    height: 851,
    alt: "苔の庭に、松や刈りこんだ木と石灯ろう。奥に白い壁の建物",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source:
        "https://commons.wikimedia.org/wiki/File:Rokuo-in_Kyoto_Japan09s3.jpg",
    },
  },
  official: {
    label: "鹿王院（公式サイト）",
    url: "https://rokuouin.com/",
  },
  tour: [
    {
      src: "/media/kyoto/rokuoin-t1.jpg",
      width: 1280,
      height: 851,
      alt: "苔の庭の石の道の先に立つ、白い壁と木の大きな建物",
      caption: "庭と建物",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Rokuo-in_Kyoto_Japan08s3.jpg",
      },
    },
    {
      src: "/media/kyoto/rokuoin-t2.jpg",
      width: 1280,
      height: 851,
      alt: "木立の中の石の道と、小さな鳥居、その奥の小さなお堂",
      caption: "木立の中の小道",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Rokuo-in_Kyoto_Japan03s3.jpg",
      },
    },
  ],
  points: [
    {
      title: "義満の字と伝わる山門の額",
      body: "境内でいちばん古い建物とされる山門には、「覚雄山」と書かれた額がかかっています。足利義満の字と伝えられています。門をくぐると、紅葉で知られる長い参道がつづきます。",
      kata: ["tatemono", "sakuhin"],
      image: {
        src: "/media/kyoto/rokuoin-p0.jpg",
        width: 1280,
        height: 960,
        alt: "木の門の上に「覚雄山」と書かれた額。門の奥に参道",
        caption: "山門と「覚雄山」の額",
        credit: {
          via: "Wikimedia Commons",
          author: "popsaurus",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E9%B9%BF%E7%8E%8B%E9%99%A2%EF%BC%88Rokuouin%EF%BC%89_-_panoramio_-_popsaurus.jpg",
        },
      },
    },
    {
      title: "嵐山を借景にした庭",
      body: "本堂の前には、苔と石の平らな枯山水の庭が広がり、遠くの嵐山を庭の一部のように取りこんでいます（借景）。三尊石や、坐禅のための礼拝石があり、京都市の名勝に指定されています。",
      kata: ["niwa", "ricchi"],
      image: {
        src: "/media/kyoto/rokuoin-p1.jpg",
        width: 1280,
        height: 960,
        alt: "縁側から見た、丸く刈りこんだ木と緑の多い平らな庭",
        caption: "本堂の前の庭",
        credit: {
          via: "Wikimedia Commons",
          author: "Hikomi Moneru",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E9%B9%BF%E7%8E%8B%E9%99%A2%E5%BA%AD%E5%9C%92%E6%9C%AC%E5%A0%82%E5%89%8DGarden_of_Rokuou-In_-_panoramio.jpg",
        },
      },
    },
    {
      title: "お釈迦さまの歯をまつる舎利殿",
      body: "禅宗様の建物・舎利殿には、お釈迦さまの歯と伝わる「仏牙舎利」が、四天王に守られた厨子の中の宝塔におさめられています。ふだんは閉じられ、10月15日の舎利会のときに開かれます。2021年から2023年にかけて、大きな修理が行われました。",
      kata: ["tatemono", "butsuzo"],
    },
    {
      title: "650通をこえる古文書",
      body: "鹿王院には、「鹿王院文書」とよばれる古文書がつたわり、国の重要文化財です。文化遺産オンラインは、春屋妙葩の生涯や、南禅寺・天龍寺・相国寺などの「五山」の成り立ちを知るための大事な資料と説明しています。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "名前の「鹿」",
      body: "京福電気鉄道の紹介によると、名前の由来には2つの説があります。お寺を建てているとき野生の鹿の群れがあらわれたから、という説と、お釈迦さまがはじめて教えを説いた「鹿野苑」にちなむ、という説です。",
    },
    {
      title: "大きな禅寺の名残",
      body: "鹿王院は、もとは宝幢寺という大きな禅寺の中の、開山（寺を開いた僧）の塔でした。宝幢寺は応仁・文明の乱でなくなりましたが、鹿王院だけがのこり、春屋妙葩の弟子たちが守りつづけました。",
    },
    {
      title: "鎌倉からやってきた仏牙舎利",
      body: "京福電気鉄道の紹介によると、仏牙舎利は、源実朝が中国の宋から迎えたもので、鎌倉の円覚寺の舎利殿にまつられていました。のちに後光厳天皇の命で、春屋妙葩にさずけられたと伝えられます。",
    },
    {
      title: "地震とたてなおし",
      body: "1596年の慶長伏見地震で建物がたおれ、本堂（昭堂）は1676年にたてなおされました。舎利殿は1763年にいまの場所にうつされ、2023年の修理は、それ以来の大きな修理でした。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "1380年、足利義満が建てた寺の塔頭" },
    {
      key: "文化財",
      score: 4,
      why: "「鹿王院文書」は重要文化財。庭は京都市の名勝",
    },
    {
      key: "歴史の舞台",
      score: 3,
      why: "足利義満と春屋妙葩。五山を知る古文書",
    },
    { key: "技", score: 4, why: "嵐山を借景にした庭と、禅宗様の舎利殿" },
    { key: "影響", score: 3, why: "嵯峨嵐山の、知る人ぞ知る紅葉の寺" },
  ],
  compare: [
    {
      id: "tenryuji",
      text: "天龍寺の庭も鹿王院の庭も、嵐山の景色を取りこんでいます。借景の取りこみ方を比べましょう。",
    },
    {
      id: "shokokuji",
      text: "相国寺も、足利義満が建てた禅寺です。義満ゆかりの2つの寺の、大きさや庭を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "山門の額を見よう。何と書いてある？",
      choices: ["覚雄山", "鹿王院", "大福田", "嵐山"],
      answer: 0,
      reveal: "「覚雄山」。足利義満の字と伝えられます。",
    },
    {
      id: "m2",
      kind: "find",
      task: "本堂の前の庭に立とう。遠くに見える山は何？",
      choices: ["嵐山", "比叡山", "大文字山", "富士山"],
      answer: 0,
      reveal: "嵐山を庭の一部のように取りこむ「借景」の庭です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "舎利殿の説明を読もう。中にまつられているのは何と伝わる？",
      choices: ["お釈迦さまの歯", "義満のかぶと", "鹿の角", "天皇の手紙"],
      answer: 0,
      reveal: "お釈迦さまの歯と伝わる「仏牙舎利」です。",
    },
  ],
  quiz: [
    {
      q: "鹿王院のもとになった宝幢寺を建てたのはだれですか。",
      a: "足利義満",
      why: "1380年。鹿王院は、その開山塔だった。",
    },
    {
      q: "鹿王院の庭が、景色として取りこんでいる山は何ですか。",
      a: "嵐山",
      why: "借景の枯山水の庭。京都市の名勝。",
    },
    {
      q: "鹿王院の舎利殿にまつられている「仏牙舎利」とは、何と伝わるものですか。",
      a: "お釈迦さまの歯",
      why: "源実朝が宋から迎えたと伝わる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「京の冬の旅」鹿王院",
      url: "https://ja.kyoto.travel/event/single.php?event_id=15858",
    },
    {
      label: "京福電気鉄道「鹿王院『舎利殿』修復落慶」（2023年）",
      url: "https://newscast.jp/news/8334062",
    },
    {
      label: "ジョルダンニュース「鹿王院」（2023年）",
      url: "https://sp.jorudan.co.jp/leaf/news/jrd_231110_1.html",
    },
    {
      label: "文化遺産オンライン「鹿王院文書」",
      url: "https://online.bunka.go.jp/db/heritages/detail/187062",
    },
  ],
  checkedAt: "2026-12-04",
};
