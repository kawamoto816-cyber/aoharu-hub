import type { KyotoSpot } from "../types";

// 新日吉神宮（京都市東山区妙法院前側町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、観光庁「多言語解説文データベース」の「新日吉神宮（概要）」（日本語・英語）で確かめた（2026-12-05）。
// 祭神の名前、猿の神使、文化財の指定は読んだ資料にないので書かない。料金・時間は書かない。

export const IMAHIE: KyotoSpot = {
  id: "imahie",
  kind: "jinja",
  name: "新日吉神宮",
  reading: "いまひえじんぐう",
  hitokoto:
    "1160年、後白河上皇が、近江（滋賀県）の日吉山王大社から神々をまねいてつくった神社。御所の法住寺殿を鬼門から守るためだった。春の「小五月会」は、能のもとになったとも考えられている。",
  data: [
    ["始まり", "1160年、後白河上皇が日吉山王大社から神々をまねいた"],
    ["いまの場所", "1897年にうつった"],
    ["本殿", "1835年の流造"],
    ["場所", "京都市東山区妙法院前側町"],
  ],
  image: {
    src: "/media/kyoto/imahie.jpg",
    width: 1280,
    height: 960,
    alt: "石段の上の、朱色の2階建ての門",
    credit: {
      via: "Wikimedia Commons",
      author: "Cakoko23",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E6%96%B0%E6%97%A5%E5%90%89%E7%A5%9E%E5%AE%AE_-_%E6%A5%BC%E9%96%80.jpg",
    },
  },
  official: {
    label: "観光庁「新日吉神宮（概要）」",
    url: "https://www.mlit.go.jp/tagengo-db/common/001554752.pdf",
  },
  tour: [
    {
      src: "/media/kyoto/imahie-t1.jpg",
      width: 1280,
      height: 960,
      alt: "反りのある屋根の拝殿",
      caption: "拝殿",
      credit: {
        via: "Wikimedia Commons",
        author: "Cakoko23",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E6%96%B0%E6%97%A5%E5%90%89%E7%A5%9E%E5%AE%AE_-_%E6%8B%9D%E6%AE%BF.jpg",
      },
    },
  ],
  points: [
    {
      title: "流造の本殿",
      body: "本殿は1835年に建てられた流造の建物です。屋根の前の部分が長くのび、左右の形がちがう切妻屋根が特徴です。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/imahie-p0.jpg",
        width: 1280,
        height: 960,
        alt: "長くのびた屋根の、木造の本殿",
        caption: "本殿",
        credit: {
          via: "Wikimedia Commons",
          author: "Cakoko23",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E6%96%B0%E6%97%A5%E5%90%89%E7%A5%9E%E5%AE%AE_-_%E6%9C%AC%E6%AE%BF.jpg",
        },
      },
    },
    {
      title: "小五月会",
      body: "春の大きなお祭り「小五月会（こさきのまつり）」は、1169年の後白河上皇の行列にさかのぼります。音楽や舞、だまって演じる劇などがあり、のちの能のもとになったと考えられています。",
      kata: ["kurashi"],
    },
    {
      title: "朱色の楼門",
      body: "石段の上に、朱色の楼門が立っています。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "御所の鬼門を守る",
      body: "1160年、後白河上皇は、新しくつくった御所（法住寺殿）を守るため、近江の日吉山王大社から神々をまねきました。神社は、法住寺の広い敷地の北東のすみ、悪いものが入ってくるとされる「鬼門」にありました。同じ日に、熊野からも神々がまねかれ、新熊野神社がつくられました。",
    },
    {
      title: "「神社」から「神宮」へ",
      body: "神社は何度か場所をうつり、1897年にいまの場所に建てられました。1958年、後白河上皇もまつられるようになり、「新日吉神社」から「新日吉神宮」になりました。「神宮」は、古い神社や、皇族をまつる神社にだけゆるされるよび名です。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1160年に後白河上皇がつくった" },
    { key: "文化財", score: 2, why: "指定文化財は資料で確かめられなかった" },
    { key: "歴史の舞台", score: 4, why: "後白河上皇の御所の鬼門を守った" },
    { key: "技", score: 3, why: "1835年の流造の本殿" },
    { key: "影響", score: 3, why: "小五月会は能のもとになったと考えられる" },
  ],
  compare: [
    {
      id: "imakumano",
      text: "新熊野神社も、同じ日に後白河上皇がまねいた神社です。日吉の神と熊野の神、2つの神社の始まりを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "新日吉神宮の神々は、どこからまねかれた？",
      choices: ["近江の日吉山王大社", "紀州の熊野", "伊勢神宮", "出雲大社"],
      answer: 0,
      reveal: "近江（滋賀県）の日吉山王大社です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "石段の上の、朱色の門をさがそう。何という門？",
      choices: ["楼門", "唐門", "勅使門", "山門"],
      answer: 0,
      reveal: "楼門。2階建ての門です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "神社が守っていた方角「鬼門」はどちら？",
      choices: ["北東", "南西", "北西", "南東"],
      answer: 0,
      reveal: "北東。法住寺の敷地の北東のすみにありました。",
    },
  ],
  quiz: [
    {
      q: "新日吉神宮をつくったのはだれですか。",
      a: "後白河上皇",
      why: "1160年、御所を守るため。",
    },
    {
      q: "「新日吉神社」が「新日吉神宮」になったのは何年ですか。",
      a: "1958年",
      why: "後白河上皇もまつられるようになった。",
    },
    {
      q: "のちの能のもとになったと考えられる、春のお祭りは何ですか。",
      a: "小五月会（こさきのまつり）",
      why: "1169年の後白河上皇の行列にさかのぼる。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「新日吉神宮（概要）」",
      url: "https://www.mlit.go.jp/tagengo-db/common/001554752.pdf",
    },
    {
      label: "観光庁 多言語解説文データベース「Ima-Hie Jingū Shrine」",
      url: "https://www.mlit.go.jp/tagengo-db/en/R1-01723.html",
    },
  ],
  checkedAt: "2026-12-05",
};
