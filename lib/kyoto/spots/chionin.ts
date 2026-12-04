import type { KyotoSpot } from "../types";

// 知恩院。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は文化遺産オンライン「知恩院三門」、京都市の景観資料（知恩院周辺）、知恩院 公式サイト、るるぶ&more.、ことりっぷで確認（2026-12-03）。
// 御影堂の再建年・大鐘の鋳造年は今回の資料で確かめられなかったので書かない。

export const CHIONIN: KyotoSpot = {
  id: "chionin",
  kind: "tera",
  name: "知恩院",
  reading: "ちおんいん",
  formal: "華頂山知恩教院大谷寺",
  hitokoto:
    "法然が念仏を広め、生涯を終えた場所に建つ浄土宗の総本山。日本最大級の木造の三門が立つ。",
  data: [
    ["宗派", "浄土宗の総本山"],
    ["はじまり", "法然が、いまの御影堂の近くに草庵を結んだことから"],
    ["三門", "1621年完成。徳川秀忠が建てることを決めた。国宝"],
    ["御影堂", "徳川家光が再建。法然の像をまつる。国宝"],
    ["大鐘", "高さ3.3メートル、重さ約70トン"],
    ["場所", "京都市東山区"],
  ],
  image: {
    src: "/media/kyoto/chionin.jpg",
    width: 1280,
    height: 960,
    alt: "知恩院の三門。石段の上に、2階建ての大きな木造の門が建つ",
    credit: {
      via: "Wikimedia Commons",
      author: "Daderot",
      license: "Public domain",
      source:
        "https://commons.wikimedia.org/wiki/File:Sanmon,_Chion-in_-_IMG_5072.JPG",
    },
  },
  official: {
    label: "知恩院 公式サイト（拝観の案内はこちら）",
    url: "https://www.chion-in.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/chionin-t1.jpg",
      width: 1280,
      height: 960,
      alt: "ななめ前から見た三門。上の階に額がかかっている",
      caption: "ななめから見た三門",
      credit: {
        via: "Wikimedia Commons",
        author: "Lombroso",
        license: "Public domain",
        source:
          "https://commons.wikimedia.org/wiki/File:Chion-in_(Sanmon_1).jpg",
      },
    },
    {
      src: "/media/kyoto/chionin-t2.jpg",
      width: 1280,
      height: 960,
      alt: "ななめから見た御影堂。大きな瓦屋根が広がる",
      caption: "ななめから見た御影堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Lombroso",
        license: "Public domain",
        source: "https://commons.wikimedia.org/wiki/File:Chion-in_(Mieido).jpg",
      },
    },
    {
      src: "/media/kyoto/chionin-t3.jpg",
      width: 1280,
      height: 854,
      alt: "下から見上げた大鐘楼の屋根と柱",
      caption: "大鐘楼を見上げる",
      credit: {
        via: "Wikimedia Commons",
        author: "machu.",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Chion-in_dai-shoro_by_machu._in_Kyoto.jpg",
      },
    },
  ],
  points: [
    {
      title: "日本最大級の木造の門",
      body: "三門は、徳川秀忠が1619年に建てることを決め、1621年に完成しました。高さ24メートル、横幅50メートルで、2階建ての門として日本最大級です。かかっている「華頂山」の額は、畳2枚分の大きさがあります。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/chionin-p0.jpg",
        width: 1280,
        height: 960,
        alt: "石段の上に立つ、2階建ての大きな木の門",
        caption: "三門。石段の下から見上げる",
        credit: {
          via: "Wikimedia Commons",
          author: "Daderot",
          license: "Public domain",
          source:
            "https://commons.wikimedia.org/wiki/File:Sanmon,_Chion-in_-_IMG_5072.JPG",
        },
      },
    },
    {
      title: "法然をまつる御影堂",
      body: "御影堂（国宝）は、徳川家光が再建したお堂です。正面45メートル、奥行き35メートルあり、中央に法然の木像がまつられています。約9年かけた大修理を終えています。",
      kata: ["tatemono", "butsuzo"],
      image: {
        src: "/media/kyoto/chionin-p1.jpg",
        width: 1280,
        height: 720,
        alt: "広場のむこうに、横に広い大きなお堂が立つ。手前に香炉がある",
        caption: "御影堂を正面から",
        credit: {
          via: "Wikimedia Commons",
          author: "Basile Morin",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Chion-in%27s_main_hall_Mieido_front_view_behind_an_incense_altar_in_Kyoto_Japan.jpg",
        },
      },
    },
    {
      title: "17人で撞く大鐘",
      body: "大鐘楼の鐘は、高さ3.3メートル、直径2.8メートル、重さ約70トン。大みそかの除夜の鐘では、親綱1人と子綱16人の17人で撞きます。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/chionin-p2.jpg",
        width: 1280,
        height: 960,
        alt: "木々に囲まれた、太い柱の鐘楼。中に大きな鐘がつるされている",
        caption: "大鐘楼",
        credit: {
          via: "Wikimedia Commons",
          author: "KENPEI",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Chion-in_daishoro1.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "比叡山から東山へ",
      body: "法然は比叡山で修行したあと、1175年に念仏の教えを選び、東山のふもとで教えを広めました。1212年、この地で亡くなっています。知恩院は、そのゆかりの場所に建つ寺です。",
    },
    {
      title: "徳川家が大きくした寺",
      body: "1603年、徳川家康が浄土宗を保護したことで、寺の土地が広げられ、お堂が建てられました。三門は秀忠、御影堂は家光と、3代の将軍がかかわっています。",
    },
    {
      title: "信長の本陣にも",
      body: "1573年には、織田信長が知恩院を本陣にしたと、京都市の資料は伝えています。境内は約7万3000坪あります。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "平安時代の終わり、法然の草庵から" },
    { key: "文化財", score: 5, why: "三門と御影堂が国宝" },
    {
      key: "歴史の舞台",
      score: 4,
      why: "法然が亡くなった地。徳川家康・秀忠・家光",
    },
    { key: "技", score: 5, why: "日本最大級の2階建ての木造の門" },
    { key: "影響", score: 5, why: "浄土宗の総本山" },
  ],
  compare: [
    {
      id: "nanzenji",
      text: "南禅寺の三門は高さ22メートル、知恩院の三門は24メートル。どちらも江戸時代のはじめの門です。並べて大きさと形を比べましょう。",
    },
    {
      id: "enryakuji",
      text: "法然は比叡山延暦寺で修行してから、山を下りて念仏を広めました。山の上の寺と、町に近い寺のちがいを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "三門を見上げよう。かかっている額の文字は？",
      choices: ["知恩院", "華頂山", "東山", "浄土宗"],
      answer: 1,
      reveal: "華頂山。額は畳2枚分の大きさがあります。",
    },
    {
      id: "m2",
      kind: "read",
      task: "三門の高さを予想しよう。およそ何メートル？",
      choices: ["約14メートル", "約24メートル", "約34メートル", "約44メートル"],
      answer: 1,
      reveal:
        "24メートル。横幅は50メートルで、2階建ての門として日本最大級です。",
    },
    {
      id: "m3",
      kind: "find",
      task: "大鐘楼を見つけよう。除夜の鐘は何人で撞く？",
      choices: ["1人", "5人", "17人", "33人"],
      answer: 2,
      reveal: "17人。親綱1人と子綱16人で撞きます。",
    },
  ],
  quiz: [
    {
      q: "三門にかかる「華頂山」の額は、畳何枚分の大きさですか。",
      a: "2枚分",
      why: "高さ24メートルの門に合わせた大きさ。",
    },
    {
      q: "除夜の鐘は、何人で撞きますか。",
      a: "17人（親綱1人・子綱16人）",
      why: "鐘の重さは約70トンある。",
    },
    {
      q: "御影堂の中央にまつられているのはだれの像ですか。",
      a: "法然",
      why: "浄土宗を開いた僧。この地で亡くなった。",
    },
  ],
  sources: [
    {
      label: "文化遺産オンライン「知恩院三門」",
      url: "https://online.bunka.go.jp/db/heritages/detail/175012",
    },
    {
      label: "京都市 景観資料「知恩院」周辺（PDF）",
      url: "https://www.city.kyoto.lg.jp/tokei/cmsfiles/contents/0000339/339942/19_tionin.pdf",
    },
    { label: "知恩院 公式サイト", url: "https://www.chion-in.or.jp/" },
    {
      label: "るるぶ&more.「知恩院」",
      url: "https://rurubu.jp/andmore/spot/80026791",
    },
    {
      label:
        "ことりっぷ「大修理を終えたばかりの国宝・御影堂を有する、京都『知恩院』」",
      url: "https://co-trip.jp/article/496489",
    },
  ],
  checkedAt: "2026-12-03",
};
