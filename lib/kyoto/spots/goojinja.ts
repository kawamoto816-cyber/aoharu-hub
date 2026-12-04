import type { KyotoSpot } from "../types";

// 護王神社（京都市上京区桜鶴円町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都市が境内に立てた駒札（Wikimedia Commons の写真で読んだ）、環境省（京都御苑）の資料にある宮司へのインタビュー（2017年）、ニッポン旅マガジン、るるぶ&more. で確かめた（2026-12-04）。
// 公式サイトの URL は確かめられなかったので、official は環境省の資料。
// まつる神は、京都市の駒札とるるぶのとおり「和気清麻呂と姉の広虫」。
// いのししの話は資料で書き方が分かれる（大隅へ向かう道で守った／300頭が宇佐まで案内した）。両方を「伝わる」として書く。
// 足を傷つけられた話は、こわくならないよう、くわしく書かない。
// 観光庁の多言語解説文の「護皇神社」は大分県の宇佐神宮の摂社で、別の神社なので使わない。
// 拝観料・時間は書かない。

export const GOOJINJA: KyotoSpot = {
  id: "goojinja",
  kind: "jinja",
  name: "護王神社",
  reading: "ごおうじんじゃ",
  hitokoto:
    "狛犬のかわりに、いのししが社殿を守る神社。いのししに助けられたと伝わる和気清麻呂をまつり、「足腰の神さま」として知られている。",
  data: [
    ["まつる神", "和気清麻呂と、その姉の和気広虫"],
    [
      "うつった年",
      "もとは高雄の神護寺の境内にあった。1886年（明治19年）、明治天皇の命で、いまの場所にうつった",
    ],
    ["狛いのしし", "拝殿の前に、狛犬のかわりに、オスとメスのいのしし"],
    ["お祭り", "11月1日に亥子祭（いのこさい）"],
    [
      "場所",
      "京都市上京区。京都御苑の西、烏丸通に面している。地下鉄「丸太町」駅が近い",
    ],
  ],
  image: {
    src: "/media/kyoto/goojinja.jpg",
    width: 1280,
    height: 720,
    alt: "そりのある屋根の拝殿。手前の左右に赤い灯ろう",
    credit: {
      via: "Wikimedia Commons",
      author: "S kitahashi",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Go-oh_shrine01.JPG",
    },
  },
  official: {
    label: "環境省（京都御苑）の資料「護王神社」宮司へのインタビュー（PDF）",
    url: "https://www.env.go.jp/garden/content/900463325.pdf",
  },
  tour: [
    {
      src: "/media/kyoto/goojinja-t1.jpg",
      width: 1280,
      height: 961,
      alt: "日本語・英語・中国語・韓国語で書かれた、京都市の説明の札",
      caption: "京都市の駒札",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Goojinja_Kosodate_Myojin_(Kamigyo_Kyoto)_Shrine_hdsr_S5_2.jpg",
      },
    },
    {
      src: "/media/kyoto/goojinja-t2.jpg",
      width: 1280,
      height: 961,
      alt: "大きな絵馬がかかげられた拝殿と、その左右のいのししの像",
      caption: "拝殿と大絵馬",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Goojinja_Kosodate_Myojin_(Kamigyo_Kyoto)_Shrine_hdsr_S5_10.jpg",
      },
    },
  ],
  points: [
    {
      title: "狛犬のかわりに「狛いのしし」",
      body: "ふつうの神社では、社殿の前に狛犬がならびます。護王神社では、そこにオスとメスのいのししの像が立っています。京都市の駒札は、清麻呂をいのししが守ったという話にちなむ、と説明しています。",
      kata: ["sakuhin"],
      image: {
        src: "/media/kyoto/goojinja-p0.jpg",
        width: 1280,
        height: 961,
        alt: "台の上で、鼻を高くあげて立ついのししの石像",
        caption: "狛いのしし",
        credit: {
          via: "Wikimedia Commons",
          author: "Hyppolyte de Saint-Rambert",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Goojinja_Kosodate_Myojin_(Kamigyo_Kyoto)_hdsr_S5_08.jpg",
        },
      },
    },
    {
      title: "いのししの手水舎",
      body: "手を清める手水舎でも、いのししの口から水が出ています。るるぶ&more. によると、この像は「幸運の霊猪（れいちょ）」とよばれ、鼻をなでると幸運がおとずれるといわれています。",
      kata: ["sakuhin", "kurashi"],
      image: {
        src: "/media/kyoto/goojinja-p1.jpg",
        width: 1280,
        height: 961,
        alt: "石の水ばちに、いのししの像の口から水が落ちている",
        caption: "いのししの手水舎",
        credit: {
          via: "Wikimedia Commons",
          author: "Hyppolyte de Saint-Rambert",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Goojinja_Kosodate_Myojin_(Kamigyo_Kyoto)_Ch%C3%B4zuya_hdsr_S5_04.jpg",
        },
      },
    },
    {
      title: "足腰の神さま",
      body: "清麻呂が足をいためながらも歩けるようになったという話から、足や腰の健康をいのる人が多くおとずれます。本殿の右には「足萎難儀回復の碑」があり、るるぶ&more. は、足形の石に乗っていのる人がいると紹介しています。",
      kata: ["kurashi"],
    },
    {
      title: "1万点をこえるいのしし",
      body: "環境省の資料にある宮司の話によると、境内には、いのししの置物や絵などが1万点以上あります。その多くは、亥年（いのしし年）生まれの人などがおさめたものです。",
      kata: ["sakuhin", "kurashi"],
    },
  ],
  stories: [
    {
      title: "うその「お告げ」を正した清麻呂",
      body: "奈良時代、称徳天皇に重く用いられた僧の道鏡を「天皇にせよ」という、宇佐八幡（いまの大分県）の神のお告げがあったとされました。天皇の使いとして宇佐へ行った清麻呂は、「天皇の位は、天皇の血すじの者がつぐべき」という本当のお告げを持ち帰りました。そのため清麻呂は、道鏡のいかりを買い、大隅（いまの鹿児島県）へ流されてしまいます。",
    },
    {
      title: "いのししが守った",
      body: "大隅へ向かう清麻呂は、足を傷つけられていました。その道中、どこからかいのししがあらわれて清麻呂を守った、と伝わります。300頭のいのししが宇佐まで案内した、という話も伝わります。宇佐でおまいりすると、足はなおり、歩けるようになったといいます。道鏡がしりぞいたあと、清麻呂は都にもどり、桓武天皇につかえました。",
    },
    {
      title: "子どもを育てた姉の広虫",
      body: "京都市の駒札によると、清麻呂の姉の広虫は、心がやさしく、都の親のいない子どもたちを育てました。そのため「子育て明神」とよばれ、子育ての神さまとしても信じられています。",
    },
    {
      title: "神護寺から御所の前へ",
      body: "護王神社は、もとは清麻呂がかかわった高雄の神護寺の境内にありました。1886年、明治天皇の命で、京都御所の蛤御門の前にうつされました。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "いまの場所にうつったのは1886年" },
    { key: "文化財", score: 2, why: "国宝や重要文化財の建物はない" },
    {
      key: "歴史の舞台",
      score: 4,
      why: "奈良時代の道鏡の事件で活やくした清麻呂をまつる",
    },
    { key: "技", score: 3, why: "狛いのしし、いのししの手水舎" },
    {
      key: "影響",
      score: 4,
      why: "足腰の神さま、子育ての神さまとして信じられる",
    },
  ],
  compare: [
    {
      id: "jingoji",
      text: "護王神社は、もとは神護寺の境内にありました。高雄の神護寺と、御所の前の護王神社の、まわりの景色を比べましょう。",
    },
    {
      id: "fushimiinari",
      text: "伏見稲荷大社ではキツネ、護王神社ではいのししが神さまのお使いのように社殿を守ります。像の形を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "拝殿の前で、狛犬のかわりに立っている動物を見つけよう。何の動物？",
      choices: ["いのしし", "キツネ", "シカ", "ウサギ"],
      answer: 0,
      reveal:
        "オスとメスのいのししです。清麻呂をいのししが守った話にちなみます。",
    },
    {
      id: "m2",
      kind: "find",
      task: "手水舎を見よう。水はどこから出ている？",
      choices: ["いのししの口", "竜の口", "竹のつつ", "カエルの口"],
      answer: 0,
      reveal: "いのししの口から水が出ています。「幸運の霊猪」とよばれます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "京都市の駒札を読もう。姉の広虫は、何の神さまとして信じられている？",
      choices: ["子育て", "学問", "商売", "海の安全"],
      answer: 0,
      reveal:
        "親のいない子どもたちを育てたことから、「子育て明神」とよばれます。",
    },
  ],
  quiz: [
    {
      q: "護王神社で、狛犬のかわりに社殿を守っている動物は何ですか。",
      a: "いのしし",
      why: "清麻呂をいのししが守ったという話にちなむ。",
    },
    {
      q: "護王神社にまつられている、奈良時代の人はだれですか。",
      a: "和気清麻呂（と姉の広虫）",
      why: "宇佐八幡のお告げをめぐる道鏡の事件で知られる。",
    },
    {
      q: "護王神社は、もとはどこのお寺の境内にありましたか。",
      a: "神護寺",
      why: "1886年、明治天皇の命で、御所の前のいまの場所にうつった。",
    },
  ],
  sources: [
    {
      label: "京都市の駒札「護王神社」（Wikimedia Commons の写真）",
      url: "https://commons.wikimedia.org/wiki/File:Goojinja_Kosodate_Myojin_(Kamigyo_Kyoto)_Shrine_hdsr_S5_2.jpg",
    },
    {
      label: "環境省（京都御苑）の資料「護王神社」宮司へのインタビュー（PDF）",
      url: "https://www.env.go.jp/garden/content/900463325.pdf",
    },
    {
      label: "ニッポン旅マガジン「護王神社」",
      url: "https://tabi-mag.jp/ky0047/",
    },
    {
      label: "るるぶ&more.「護王神社を参拝。足腰の健康を守るイノシシ神社」",
      url: "https://rurubu.jp/andmore/article/15528",
    },
  ],
  checkedAt: "2026-12-04",
};
