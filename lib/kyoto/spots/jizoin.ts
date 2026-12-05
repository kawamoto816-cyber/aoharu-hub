import type { KyotoSpot } from "../types";

// 地蔵院（竹の寺。京都市西京区山田北ノ町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、観光庁 多言語解説文「地蔵院」（R5-00181）・「地蔵院：境内」（R2-01463）、京都市西京区役所の英語解説、ニッポン旅マガジンで確かめた（2026-12-05）。
// 一休が「この地で生まれた」は旅マガジンだけなので書かない。観光庁の「幼少期を地蔵院ですごしたと伝えられる」で書く。
// 庭の作者・名勝は旅マガジンの「宗鏡禅師の作庭と伝わる」「京都市の名勝」を、出典名をつけて書く。山号は資料にないので書かない。
// 「京都人の密かな愉しみ」番外編のロケ地一覧からリンクする（Blue）。拝観料・時間は書かない。

export const JIZOIN: KyotoSpot = {
  id: "jizoin",
  kind: "tera",
  name: "地蔵院",
  reading: "じぞういん",
  hitokoto:
    "参道の両側に高さ25mにもなる竹林がつづく「竹の寺」。室町幕府の管領・細川頼之が開き、一休禅師が幼いころをすごしたと伝わる、西山の禅寺。",
  data: [
    ["よび名", "竹の寺"],
    ["宗派", "臨済宗"],
    ["始まり", "1367年、細川頼之が開き、碧潭周皎（宗鏡禅師）をまねいた"],
    ["庭", "十六羅漢の庭（枯山水）"],
    ["本尊", "地蔵菩薩（平安時代の作とされる）"],
    ["場所", "京都市西京区山田北ノ町"],
  ],
  image: {
    src: "/media/kyoto/jizoin.jpg",
    width: 1280,
    height: 853,
    alt: "竹と木々にはさまれた参道のおくに、門が見える",
    credit: {
      via: "Wikimedia Commons",
      author: "Ganden",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E4%BA%AC%E9%83%BD_%E5%9C%B0%E8%94%B5%E9%99%A2_Kyoto_Jizo_In_(139739795).jpeg",
    },
  },
  official: {
    label: "観光庁 多言語解説文「地蔵院」",
    url: "https://www.mlit.go.jp/tagengo-db/R5-00181.html",
  },
  tour: [
    {
      src: "/media/kyoto/jizoin-t1.jpg",
      width: 1000,
      height: 750,
      alt: "竹林と黄色い葉の木のあいだの門",
      caption: "山門",
      credit: {
        via: "Wikimedia Commons",
        author: "Ibaraki101c",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source: "https://commons.wikimedia.org/wiki/File:Jizoin.jpg",
      },
    },
  ],
  points: [
    {
      title: "竹の寺",
      body: "参道の両側には孟宗竹の竹林があり、高さは25mにもなります。寺が建てられたころには竹はなく、のちに育った竹林が「竹の寺」というよび名のもとになりました。",
      kata: ["niwa", "ricchi"],
      image: {
        src: "/media/kyoto/jizoin-p0.jpg",
        width: 1000,
        height: 750,
        alt: "苔の地面の上に、竹林と紅葉の木々",
        caption: "境内の竹林",
        credit: {
          via: "Wikimedia Commons",
          author: "Ibaraki101c",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source: "https://commons.wikimedia.org/wiki/File:Jizoin3.jpg",
        },
      },
    },
    {
      title: "十六羅漢の庭",
      body: "方丈の前にある枯山水の庭で、16の自然石が羅漢（仏の教えを守る修行者）をあらわします。石は少し左を向いていて、石清水八幡宮の方角を見ているとされます。旅マガジンによると、宗鏡禅師がつくったと伝わり、京都市の名勝です。",
      kata: ["niwa"],
    },
    {
      title: "地蔵堂",
      body: "本堂は地蔵堂ともよばれ、平安時代の作とされる本尊の地蔵菩薩がまつられています。本堂の左には、寺を開いた細川頼之と宗鏡禅師の墓があります。",
      kata: ["butsuzo", "tatemono"],
      image: {
        src: "/media/kyoto/jizoin-p2.jpg",
        width: 1000,
        height: 750,
        alt: "紅葉の木の下に立つ、石段の上のお堂",
        caption: "本堂（地蔵堂）",
        credit: {
          via: "Wikimedia Commons",
          author: "Ibaraki101c",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source: "https://commons.wikimedia.org/wiki/File:Jizoin4.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "一休さんの子どものころ",
      body: "観光庁の解説文によると、一休は天皇の子とされ、幼いころ、人目をさけて母とこの寺でくらしていたと伝えられています。西京区の解説は、6歳までを地蔵院ですごしたといわれる、と書いています。",
    },
    {
      title: "細川家とのつながり",
      body: "方丈は1686年に、細川家の援助で建て直されました。方丈には、細川家の当主によるふすま絵や、細川ガラシャをえがいた屏風などが、季節ごとに入れかえて展示されています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1367年に開かれた" },
    {
      key: "文化財",
      score: 3,
      why: "十六羅漢の庭（旅マガジンは京都市の名勝）",
    },
    { key: "歴史の舞台", score: 4, why: "細川頼之と、一休の幼いころの伝え" },
    { key: "技", score: 4, why: "16の石で羅漢をあらわす枯山水" },
    { key: "影響", score: 3, why: "「竹の寺」とよばれる竹林" },
  ],
  compare: [
    {
      id: "daitokuji",
      text: "大徳寺は、一休がのちに立て直した寺です。一休の子どものころの地蔵院と、くらべて考えましょう。",
    },
    {
      id: "saihoji",
      text: "苔寺（西芳寺）は、同じ西山にある夢窓疎石ゆかりの寺です。竹の寺と苔の寺、2つの緑の庭を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "参道の竹を見上げよう。竹の高さは、いちばん高いもので約何m？",
      choices: ["25m", "5m", "10m", "50m"],
      answer: 0,
      reveal: "25m。孟宗竹の竹林です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "十六羅漢の庭の石を数えよう。羅漢をあらわす石はいくつ？",
      choices: ["16", "8", "12", "33"],
      answer: 0,
      reveal: "16。少し左を向いて、石清水八幡宮の方角を見ているとされます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "案内を読もう。子どものころ、この寺ですごしたと伝わる禅僧は？",
      choices: ["一休", "道元", "栄西", "夢窓疎石"],
      answer: 0,
      reveal: "一休。母と人目をさけてくらしたと伝えられています。",
    },
  ],
  quiz: [
    {
      q: "地蔵院は、ふつう何とよばれていますか。",
      a: "竹の寺",
      why: "参道の両側に孟宗竹の竹林がつづく。",
    },
    {
      q: "地蔵院を開いたのはだれですか。",
      a: "細川頼之",
      why: "1367年。宗鏡禅師（碧潭周皎）をまねいた。",
    },
    {
      q: "地蔵院の十六羅漢の庭で、羅漢をあらわしているものは何ですか。",
      a: "16の自然石",
      why: "枯山水の庭。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「地蔵院」",
      url: "https://www.mlit.go.jp/tagengo-db/R5-00181.html",
    },
    {
      label: "観光庁 多言語解説文データベース「地蔵院：境内」",
      url: "https://www.mlit.go.jp/tagengo-db/R2-01463.html",
    },
    {
      label: "京都市西京区役所「Jizōin Temple 地蔵院」",
      url: "https://www.city.kyoto.lg.jp/nisikyo/page/0000280182.html",
    },
    {
      label: "ニッポン旅マガジン「地蔵院」",
      url: "https://tabi-mag.jp/ky0061",
    },
  ],
  checkedAt: "2026-12-05",
};
