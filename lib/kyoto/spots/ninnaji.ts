import type { KyotoSpot } from "../types";

// 仁和寺。事実は仁和寺の公式サイト（仁和寺について・歴史・境内のご案内）で確認（2026-12-03）。画像は Wikimedia Commons（作者・ライセンスは image.credit）。

export const NINNAJI: KyotoSpot = {
  id: "ninnaji",
  kind: "tera",
  name: "仁和寺",
  reading: "にんなじ",
  hitokoto:
    "天皇が開き、出家した天皇が住んだ寺。金堂は、江戸時代の御所の紫宸殿を移したもの。",
  data: [
    [
      "はじまり",
      "仁和4年（888年）、宇多天皇が完成させる（父の光孝天皇が886年に建てはじめた）",
    ],
    ["宗派", "真言宗御室派の総本山"],
    [
      "文化財",
      "金堂が国宝。五重塔・二王門など多くの建物が重要文化財。霊宝館に国宝12件・重要文化財46件",
    ],
    ["世界遺産", "古都京都の文化財（1994年登録）"],
    ["場所", "京都市右京区（御室）"],
  ],
  image: {
    src: "/media/kyoto/ninnaji.jpg",
    width: 1280,
    height: 720,
    alt: "石だたみの参道の先に建つ、横に長い金堂。正面に階段と縁側",
    credit: {
      via: "Wikimedia Commons",
      author: "Basile Morin",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Ninna-ji%27s_Golden_Hall,_front_view_of_the_Shingon_Buddhist_temple,_Ukyō-ku,_Kyoto,_Japan.jpg",
    },
  },
  official: {
    label: "仁和寺 公式サイト（拝観の案内はこちら）",
    url: "https://ninnaji.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/ninnaji-t1.jpg",
      width: 1280,
      height: 854,
      alt: "2階建ての大きな二王門を正面から見たところ",
      caption: "二王門",
      credit: {
        via: "Wikimedia Commons",
        author: "Tmv",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Niou-mon_Gate_of_Ninna-ji_Temple_in_Kyoto.jpg",
      },
    },
    {
      src: "/media/kyoto/ninnaji-t2.jpg",
      width: 1280,
      height: 853,
      alt: "松と池のある庭の向こうに、五重塔の上の部分が見える",
      caption: "庭ごしの五重塔",
      credit: {
        via: "Wikimedia Commons",
        author: "てくたく from Kyoto, Japan.",
        license: "CC BY 2.1 jp",
        licenseUrl: "https://creativecommons.org/licenses/by/2.1/jp/",
        source: "https://commons.wikimedia.org/wiki/File:Ninnaji_-garden.jpg",
      },
    },
    {
      src: "/media/kyoto/ninnaji-t3.jpg",
      width: 1280,
      height: 853,
      alt: "木々の間に立つ金堂をななめから見たところ",
      caption: "金堂（ななめから）",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Ninnaji_Kyoto06s3s4410.jpg",
      },
    },
  ],
  points: [
    {
      title: "御所から来た金堂",
      body: "金堂（国宝）は、寛永年間（1624〜43年）に、慶長年間の御所の紫宸殿を移したものです。寺は、いま残る紫宸殿でいちばん古いと説明しています。中には阿弥陀三尊がまつられています。",
      kata: ["tatemono", "butsuzo"],
      image: {
        src: "/media/kyoto/ninnaji-p0.jpg",
        width: 1280,
        height: 720,
        alt: "石だたみの先に立つ、大きな屋根の金堂を正面から見たところ",
        caption: "金堂",
        credit: {
          via: "Wikimedia Commons",
          author: "Basile Morin",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Ninna-ji%27s_Golden_Hall,_front_view_of_the_Shingon_Buddhist_temple,_Uky%C5%8D-ku,_Kyoto,_Japan.jpg",
        },
      },
    },
    {
      title: "江戸時代の五重塔",
      body: "五重塔（重要文化財）は寛永21年（1644年）の建立で、高さは36.18メートル。応仁の乱で焼けたあと、江戸時代にまとめて建て直された建物の1つです。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/ninnaji-p1.jpg",
        width: 1280,
        height: 853,
        alt: "お堂の軒先の向こうに見える五重塔",
        caption: "五重塔",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source:
            "https://commons.wikimedia.org/wiki/File:Ninnaji_Kyoto12s3s4350.jpg",
        },
      },
    },
    {
      title: "御室桜",
      body: "境内の桜は「御室桜」とよばれ、名勝に指定されています。寺の地名「御室」は、宇多法皇の住まいから来ています。",
      kata: ["niwa", "ricchi"],
      image: {
        src: "/media/kyoto/ninnaji-p2.jpg",
        width: 1280,
        height: 960,
        alt: "満開の桜の花ごしに見える五重塔の上の部分",
        caption: "御室桜と五重塔",
        credit: {
          via: "Wikimedia Commons",
          author: "Bergmann",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E5%BE%A1%E5%AE%A4%E6%A1%9C%E3%81%AB%E6%B5%AE%E3%81%8B%E3%81%B6%E4%BB%81%E5%92%8C%E5%AF%BA%E4%BA%94%E9%87%8D%E5%A1%94.JPG",
        },
      },
    },
  ],
  stories: [
    {
      title: "天皇が住んだ寺",
      body: "宇多天皇は897年に位をゆずって法皇になり、904年に仁和寺に「御室」を建てて住みました。そのあと皇族が門跡をつとめ、仁和寺は格式の高い門跡寺院として栄えました。",
    },
    {
      title: "応仁の乱から家光の再建へ",
      body: "応仁の乱で寺のほとんどが焼けました。寛永11年（1634年）、覚深法親王が3代将軍・徳川家光に再建をたのんで認められ、正保3年（1646年）に伽藍がととのいました。",
    },
    {
      title: "宮門跡の終わり",
      body: "慶応3年（1867年）、純仁法親王が僧の身から元にもどり、皇族が門跡をつとめる時代は終わりました。明治20年（1887年）に御殿が焼け、大正時代に建て直されました。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "888年に完成" },
    { key: "文化財", score: 5, why: "金堂が国宝、霊宝館に国宝12件" },
    { key: "歴史の舞台", score: 4, why: "宇多法皇が住んだ門跡寺院" },
    { key: "技", score: 4, why: "御所の紫宸殿を移した金堂" },
    { key: "影響", score: 4, why: "真言宗御室派の総本山" },
  ],
  compare: [
    {
      id: "nijojo",
      text: "徳川家光のころ、二条城では天皇をむかえる大改修があり、仁和寺は家光の助けで建て直されました。同じ時代の京都を、城と寺から比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "五重塔を見上げて、高さを予想しよう。およそ何メートル？",
      choices: ["約13メートル", "約24メートル", "約36メートル", "約55メートル"],
      answer: 2,
      reveal: "36.18メートル。1644年に建てられました。",
    },
    {
      id: "m2",
      kind: "read",
      task: "金堂の案内を読もう。金堂は、もともとどこの建物？",
      choices: ["御所の紫宸殿", "江戸城の御殿", "伏見城の天守", "二条城の御殿"],
      answer: 0,
      reveal: "御所の紫宸殿を移したものです。",
    },
    {
      id: "m3",
      kind: "find",
      task: "境内の桜の林をさがそう。この桜は何とよばれる？",
      choices: ["御室桜", "魁桜", "千眼桜", "左近の桜"],
      answer: 0,
      reveal: "御室桜です。名勝に指定されています。",
    },
  ],
  quiz: [
    {
      q: "金堂は、もともとどこの建物でしたか。",
      a: "御所の紫宸殿",
      why: "寛永年間に移された。いま残る紫宸殿でいちばん古いとされる。",
    },
    {
      q: "五重塔ができたのは何年ですか。",
      a: "1644年（寛永21年）",
      why: "高さは36.18メートル。重要文化財。",
    },
    {
      q: "寺のあたりの地名「御室」は、だれの住まいから来ていますか。",
      a: "宇多法皇",
      why: "904年、宇多法皇が仁和寺に御室を建てて住んだ。",
    },
  ],
  sources: [
    {
      label: "仁和寺 公式サイト「仁和寺について」",
      url: "https://ninnaji.jp/about_outline/",
    },
    {
      label: "仁和寺 公式サイト「仁和寺の歴史」",
      url: "https://ninnaji.jp/about_history/",
    },
    {
      label: "仁和寺 公式サイト「境内のご案内」",
      url: "https://ninnaji.jp/precincts/",
    },
  ],
  checkedAt: "2026-12-03",
};
