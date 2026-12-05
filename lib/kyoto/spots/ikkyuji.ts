import type { KyotoSpot } from "../types";

// 酬恩庵（一休寺。京都府京田辺市）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、一休寺 公式サイト（トップ・お寺について・境内案内）、観光庁 多言語解説文（酬恩庵 概要・庭園）、京都府「一休寺」で確かめた（2026-12-05）。
// 一休が立て直した年は、観光庁・京都府「1456年」、公式「康正年中（1455〜6年）」なので「1456年ごろ」と書く。
// 一休の生まれ（天皇の子かなど）は資料で書き方がちがうので書かない。一休和尚坐像の制作時期も資料でちがうので「髪を植えたとされる」までにする。
// 宮内庁が管理する墓、方丈庭園の作者3人は公式だけなので、出典名をつける。一休寺納豆は寺の説明として書く。料金・時間は書かない。
// 「京都人の密かな愉しみ Blue」のロケ地一覧からリンクする。

export const IKKYUJI: KyotoSpot = {
  id: "ikkyuji",
  kind: "tera",
  name: "一休寺",
  reading: "いっきゅうじ",
  formal: "酬恩庵（しゅうおんあん）",
  hitokoto:
    "とんちで知られる一休さん（一休宗純）が、荒れた寺を立て直し、晩年をすごした寺。一休の墓があり、江戸時代はじめの方丈庭園は国の名勝。",
  data: [
    ["宗派", "臨済宗大徳寺派"],
    ["始まり", "鎌倉時代、大応国師が禅の道場「妙勝寺」を開いた"],
    ["立て直し", "1456年ごろ、一休が立て直し「酬恩庵」と名づけた"],
    ["文化財", "重要文化財10件。方丈庭園は国の名勝"],
    ["場所", "京都府京田辺市"],
  ],
  image: {
    src: "/media/kyoto/ikkyuji.jpg",
    width: 1280,
    height: 960,
    alt: "紅葉のなかに立つ、大きな屋根の本堂",
    credit: {
      via: "Wikimedia Commons",
      author: "Ogiyoshisan",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Ikkyuji_Hondo3_DSCN1336_20101117.JPG",
    },
  },
  official: {
    label: "一休寺 公式サイト",
    url: "https://www.ikkyuji.org/",
  },
  tour: [
    {
      src: "/media/kyoto/ikkyuji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "紅葉のそばの、白いかべの建物",
      caption: "浴室（重要文化財）",
      credit: {
        via: "Wikimedia Commons",
        author: "Ogiyoshisan",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Ikkyuji_Bath_DSCN1297_20101117.JPG",
      },
    },
    {
      src: "/media/kyoto/ikkyuji-t2.jpg",
      width: 1280,
      height: 960,
      alt: "木の門の扉に、すかし彫りの菊の紋",
      caption: "一休の墓の門の菊の紋",
      credit: {
        via: "Wikimedia Commons",
        author: "Ogiyoshisan",
        license: "Public domain",
        source:
          "https://commons.wikimedia.org/wiki/File:Ikkyuji_Tomb_of_Ikkyu2_DSCN1301_20101117.JPG",
      },
    },
  ],
  points: [
    {
      title: "3つの顔をもつ方丈庭園",
      body: "方丈のまわりの庭は、江戸時代はじめの庭で、国の名勝です。北の庭は蓬莱山をあらわす枯山水で、東北のすみに約2mの観音石が立ちます。東の庭は十六羅漢に見立て、南の庭は海をあらわしています。公式サイトは、石川丈山・松花堂昭乗・佐川田喜六の3人がいっしょにつくったと紹介しています。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/ikkyuji-p0.jpg",
        width: 1280,
        height: 960,
        alt: "大小の石と、丸くかりこんだ木がならぶ庭",
        caption: "方丈庭園",
        credit: {
          via: "Wikimedia Commons",
          author: "Ogiyoshisan",
          license: "Public domain",
          source:
            "https://commons.wikimedia.org/wiki/File:Ikkyuji_Teien1_DSCN1316_20101117.JPG",
        },
      },
    },
    {
      title: "将軍と大名がのこした建物",
      body: "本堂は、室町幕府6代将軍・足利義教が建てました。公式サイトによると、山城・大和でいちばん古い唐様の建物です。方丈・庫裏・唐門・東司（トイレ）・浴室・鐘楼は、江戸時代に加賀藩主・前田利常が建て直したり新しく建てたりしました。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/ikkyuji-p1.jpg",
        width: 1280,
        height: 960,
        alt: "白いかべと黒い木組みの大きな建物",
        caption: "庫裏（重要文化財）",
        credit: {
          via: "Wikimedia Commons",
          author: "Ogiyoshisan",
          license: "Public domain",
          source:
            "https://commons.wikimedia.org/wiki/File:Ikkyuji_Kuri_DSCN1309_20101117.JPG",
        },
      },
    },
    {
      title: "楓の参道",
      body: "参道の両がわには楓が植えられ、秋には見事に紅葉します。京都府も、一休寺を紅葉の名所として紹介しています。",
      kata: ["ricchi"],
      image: {
        src: "/media/kyoto/ikkyuji-p2.jpg",
        width: 1280,
        height: 960,
        alt: "石垣にそって楓の木がならぶ石だたみの参道",
        caption: "参道",
        credit: {
          via: "Wikimedia Commons",
          author: "Yanajin33",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Ikky%C3%BB-ji_Buddhist_Temple_-_Road_approaching_a_temple.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "師の恩にむくいる寺",
      body: "鎌倉時代、大応国師が開いた妙勝寺は、元弘の戦火で荒れました。大応国師から6代目の弟子にあたる一休が、1456年ごろに立て直し、師の恩にむくいるという意味で「酬恩庵」と名づけました。",
    },
    {
      title: "一休が晩年をすごした寺",
      body: "一休は6歳で寺に入り、晩年をこの寺ですごしました。公式サイトによると、81歳で大徳寺の住職になったときも、ここから通いました。1481年、88歳で亡くなり、境内の墓（宗純王廟）にねむっています。公式サイトによると、墓は宮内庁が管理していて、門には菊の紋があります。",
    },
    {
      title: "髪を植えた坐像",
      body: "方丈には、重要文化財の木造一休和尚坐像がまつられています。弟子がつくった年は、観光庁の解説では一休が亡くなる前の年、公式サイトでは亡くなった年とされ、資料によってちがいます。一休の髪が植えられたとされます。",
    },
  ],
  values: [
    {
      key: "古さ",
      score: 4,
      why: "鎌倉時代に始まり、1456年ごろ一休が立て直した",
    },
    { key: "文化財", score: 5, why: "重要文化財10件と、国の名勝の庭" },
    { key: "歴史の舞台", score: 4, why: "一休が晩年をすごし、ねむる寺" },
    { key: "技", score: 4, why: "3つの顔をもつ方丈庭園、古い唐様の本堂" },
    { key: "影響", score: 4, why: "一休さんのとんち話で広く親しまれる" },
  ],
  compare: [
    {
      id: "daitokuji",
      text: "一休は大徳寺も立て直し、81歳で住職になったときは、一休寺から通いました。一休とつながる2つの寺を比べましょう。",
    },
    {
      id: "shisendo",
      text: "詩仙堂は石川丈山の山荘です。公式サイトは、一休寺の方丈庭園を丈山たち3人の合作と紹介しています。2つの庭を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "方丈の北の庭を見よう。東北のすみに立つ、大きな石は何とよばれる？",
      choices: ["観音石", "亀石", "鶴石", "夜泣き石"],
      answer: 0,
      reveal: "観音石。高さ約2mの石です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "一休の墓（宗純王廟）の門を見よう。どんな紋がついている？",
      choices: ["菊の紋", "葵の紋", "桐の紋", "梅の紋"],
      answer: 0,
      reveal: "菊の紋。公式サイトによると、墓は宮内庁が管理しています。",
    },
    {
      id: "m3",
      kind: "read",
      task: "「酬恩庵」という名前には、どんな意味がこめられている？",
      choices: [
        "師の恩にむくいる",
        "親の恩を忘れない",
        "国の恩に感謝する",
        "友の恩を返す",
      ],
      answer: 0,
      reveal: "師の恩にむくいる。一休が名づけました。",
    },
  ],
  quiz: [
    {
      q: "一休寺の正式な名前は何ですか。",
      a: "酬恩庵",
      why: "師の恩にむくいる、という意味で一休が名づけた。",
    },
    {
      q: "一休寺の本堂を建てた室町幕府の将軍はだれですか。",
      a: "足利義教（6代将軍）",
      why: "山城・大和でいちばん古い唐様の建物とされる。",
    },
    {
      q: "一休寺の方丈や庫裏を建て直した加賀藩主はだれですか。",
      a: "前田利常",
      why: "江戸時代に、方丈・庫裏・唐門・東司・浴室・鐘楼を建てた。",
    },
  ],
  sources: [
    {
      label: "一休寺 公式サイト",
      url: "https://www.ikkyuji.org/",
    },
    {
      label: "一休寺 公式サイト「お寺について」",
      url: "https://www.ikkyuji.org/about/",
    },
    {
      label: "一休寺 公式サイト「境内案内」",
      url: "https://www.ikkyuji.org/precincts/",
    },
    {
      label: "観光庁 多言語解説文データベース「酬恩庵 概要、木造一休和尚坐像」",
      url: "https://www.mlit.go.jp/tagengo-db/H30-00784.html",
    },
    {
      label: "観光庁 多言語解説文データベース「酬恩庵 庭園」",
      url: "https://www.mlit.go.jp/tagengo-db/H30-00786.html",
    },
    {
      label: "京都府「一休寺」",
      url: "https://www.pref.kyoto.jp/kyotoyamashirokanko/momiji_ikkyuji.html",
    },
  ],
  checkedAt: "2026-12-05",
};
