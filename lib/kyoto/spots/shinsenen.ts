import type { KyotoSpot } from "../types";

// 神泉苑（京都市中京区門前町167）。平安京の禁苑（天皇の庭）から続く、東寺真言宗の寺。
// 事実は、神泉苑「神泉苑の歴史」・京都観光Navi 駒札「神泉苑」・京都観光Navi「神泉苑」・
// 京都市「フィールド・ミュージアム京都 都市史04 神泉苑」・京都観光Navi「平清盛の京を歩く」・るるぶ&more（紹介文だけ）で確かめた（2026-12-06）。
// 御霊会は、目的（怨霊・疫病）の説明は書かず、「祇園祭のもとになった」ことだけ書く。869年の話は寺の公式だけなので書かない。
// 静御前の雨ごいの舞は書くが、義経との出会いは1つの資料の「伝え」で史実に諸説あるので書かない。
// 国の史跡の指定は寺の公式だけにあるので、出典名をつけて書く。火事のことは書かない。料金・時間は書かない。

const CREDIT = {
  via: "Wikimedia Commons",
  author: "663highland",
  license: "CC BY 2.5",
  licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
};

export const SHINSENEN: KyotoSpot = {
  id: "shinsenen",
  kind: "tera",
  name: "神泉苑",
  reading: "しんせんえん",
  hitokoto:
    "794年、平安京をつくるときに、天皇の庭（禁苑）としてつくられた。大きな池が今も残る、東寺真言宗の寺。",
  data: [
    [
      "始まり",
      "794年（延暦13年）、桓武天皇が平安京をつくるときに禁苑としてつくった",
    ],
    ["宗派", "東寺真言宗"],
    ["まつる神", "善女龍王"],
    ["場所", "京都市中京区門前町167"],
  ],
  image: {
    src: "/media/kyoto/shinsenen.jpg",
    width: 1280,
    height: 853,
    alt: "青空と建物がうつる大きな池",
    credit: {
      ...CREDIT,
      source:
        "https://commons.wikimedia.org/wiki/File:Shinsenen_Kyoto_Japan07s3.jpg",
    },
  },
  official: {
    label: "神泉苑「神泉苑の歴史」",
    url: "https://www.shinsenen.org/kaisetu.html",
  },
  tour: [
    {
      src: "/media/kyoto/shinsenen-t1.jpg",
      width: 1280,
      height: 852,
      alt: "池にうつる、朱色の弓なりの橋",
      caption: "池にかかる朱色の法成橋",
      credit: {
        ...CREDIT,
        source:
          "https://commons.wikimedia.org/wiki/File:Shinsenen_Kyoto_Japan03n.jpg",
      },
    },
    {
      src: "/media/kyoto/shinsenen-t2.jpg",
      width: 1280,
      height: 852,
      alt: "朱色の橋と、その先の瓦屋根の社",
      caption: "法成橋と、その先の社",
      credit: {
        ...CREDIT,
        source:
          "https://commons.wikimedia.org/wiki/File:Shinsenen_Kyoto_Japan01s3.jpg",
      },
    },
    {
      src: "/media/kyoto/shinsenen-t3.jpg",
      width: 1280,
      height: 853,
      alt: "木々にかこまれた池と、池のそばの小さな社",
      caption: "池と小さな社",
      credit: {
        ...CREDIT,
        source:
          "https://commons.wikimedia.org/wiki/File:Shinsenen_Kyoto_Japan04n.jpg",
      },
    },
  ],
  points: [
    {
      title: "平安京の天皇の庭",
      body: "寺の公式・駒札によると、794年、桓武天皇が平安京をつくるときに、天皇のための庭（禁苑）としてつくりました。南北四町・東西二町の広さがあったとされます。京都市の都市史の資料では、約250m×約500mとしています。",
      kata: ["ricchi"],
    },
    {
      title: "空海の雨ごい",
      body: "寺の公式・駒札・京都市の資料によると、824年（天長元年）、空海が善女龍王をむかえて雨ごいをし、雨がふったとされます。るるぶ&moreによると、池の中の島に善女龍王社が立っています。",
      kata: ["kurashi"],
    },
    {
      title: "願いをこめてわたる橋",
      body: "京都観光Naviによると、池にかかる朱色の法成橋は、願いごとを念じながらわたり、善女龍王社にお参りすると願いがかなうとされています。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "祇園祭のもとになった行事",
      body: "駒札と京都市の資料によると、863年（貞観5年）、ここで初めて御霊会が行われました。京都観光Naviでは「祇園祭の発祥地」と紹介されています。",
    },
    {
      title: "静御前の舞",
      body: "寺の公式によると、白拍子の静御前が、ここで雨ごいの舞をまったと伝えられています。",
    },
    {
      title: "二条城ができて小さくなる",
      body: "寺の公式によると、徳川家康が二条城をつくったとき、神泉苑のわき水を城の堀に取りこみ、北の部分が失われました。寺の公式によると、1935年（昭和10年）に、境内が国の史跡に指定されました。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "794年、平安京といっしょに始まる" },
    { key: "文化財", score: 3, why: "国の史跡（寺の公式）" },
    { key: "歴史の舞台", score: 5, why: "空海の雨ごい、御霊会" },
    { key: "技", score: 3, why: "平安京の禁苑の池" },
    { key: "影響", score: 4, why: "祇園祭の発祥地とされる" },
  ],
  compare: [
    {
      id: "nijojo",
      text: "二条城は、神泉苑の北にある城です。城ができたことで神泉苑がどう変わったか、くらべてみましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "池にかかっている橋は、何色？",
      choices: ["朱色", "白", "黒", "緑"],
      answer: 0,
      reveal: "朱色です。法成橋とよばれます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "824年に、ここで雨ごいをしたと伝わるお坊さんは？",
      choices: ["空海", "最澄", "法然", "日蓮"],
      answer: 0,
      reveal: "空海です（寺の公式・駒札・京都市の資料）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "神泉苑は、どのお祭りの発祥地とされる？",
      choices: ["祇園祭", "葵祭", "時代祭", "五山送り火"],
      answer: 0,
      reveal: "祇園祭です（京都観光Navi）。",
    },
  ],
  quiz: [
    {
      q: "神泉苑は、もともと何としてつくられましたか。",
      a: "天皇のための庭（禁苑）",
      why: "寺の公式、駒札による。",
    },
    {
      q: "神泉苑の池の島にまつられている神は何ですか。",
      a: "善女龍王",
      why: "寺の公式、駒札による。",
    },
    {
      q: "神泉苑の北の部分が失われたのは、何ができたときですか。",
      a: "二条城",
      why: "寺の公式による。",
    },
  ],
  sources: [
    {
      label: "神泉苑「神泉苑の歴史」",
      url: "https://www.shinsenen.org/kaisetu.html",
    },
    {
      label: "京都観光Navi 駒札「神泉苑」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=177",
    },
    {
      label: "京都観光Navi「神泉苑」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=8&tourism_id=939",
    },
    {
      label: "京都市「フィールド・ミュージアム京都 都市史04 神泉苑」",
      url: "https://www2.city.kyoto.lg.jp/somu/rekishi/fm/nenpyou/htmlsheet/toshi04.html",
    },
    {
      label: "京都観光Navi「平清盛の京を歩く 神泉苑」",
      url: "https://ja.kyoto.travel/kiyomori/detail/079.html",
    },
    {
      label: "るるぶ&more「神泉苑」",
      url: "https://rurubu.jp/andmore/spot/80026464",
    },
  ],
  checkedAt: "2026-12-06",
};
