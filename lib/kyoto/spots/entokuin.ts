import type { KyotoSpot } from "../types";

// 圓徳院（高台寺の塔頭。京都市東山区下河原町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、ニッポン旅マガジン「圓徳院」、京都観光Navi「圓徳院」（寺院の案内と駒札）、るるぶ&more.「圓徳院」で確かめた（2026-12-05）。
// 北庭をつくった人は、ニッポン旅マガジンは「賢庭」、京都観光Naviは「賢庭の作とも」と書くので「賢庭の作と伝わる」とする。
// 長谷川等伯の襖絵は、京都観光Naviによると今は復元画を展示しているので、見られるものとしては書かない。料金・時間は書かない。

export const ENTOKUIN: KyotoSpot = {
  id: "entokuin",
  kind: "tera",
  name: "圓徳院",
  reading: "えんとくいん",
  hitokoto:
    "高台寺の塔頭（境内の小さな寺）。伏見城の化粧御殿と庭がここに移され、豊臣秀吉の妻・北政所（ねね）が、77歳でなくなるまでの19年間をすごした。石組みが力強い北庭は国の名勝。",
  data: [
    ["始まり", "1605年、伏見城の化粧御殿と前庭を移す"],
    ["寺になった年", "1632年（寛永9年）、ねねの甥・木下利房が開く"],
    ["国の名勝", "北書院の北庭（枯山水）"],
    ["重要文化財", "長谷川等伯の襖絵（方丈）"],
    ["場所", "京都市東山区下河原町"],
  ],
  image: {
    src: "/media/kyoto/entokuin.jpg",
    width: 1280,
    height: 853,
    alt: "苔の上に、たくさんの大きな石が組まれた庭と松",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source:
        "https://commons.wikimedia.org/wiki/File:Entokuin_Kyoto14n4272.jpg",
    },
  },
  official: {
    label: "ニッポン旅マガジン「圓徳院」",
    url: "https://tabi-mag.jp/ky0312/",
  },
  tour: [
    {
      src: "/media/kyoto/entokuin-t1.jpg",
      width: 1280,
      height: 853,
      alt: "白いかべと、瓦屋根の入口",
      caption: "入口",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Entokuin_Kyoto01n4272.jpg",
      },
    },
    {
      src: "/media/kyoto/entokuin-t2.jpg",
      width: 1280,
      height: 853,
      alt: "苔と木々の間をのびる石の道と門",
      caption: "門へ続く道",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Entokuin_Kyoto02n4272.jpg",
      },
    },
  ],
  points: [
    {
      title: "伏見城から来た北庭",
      body: "京都観光Naviの駒札によると、北庭は、伏見城から移した庭石や、水を使わずに滝を表す石組を置いた豪華な庭で、桃山時代の枯山水の様式を今に伝える国の名勝です。ニッポン旅マガジンによると、石組の名手・賢庭がつくった庭で、伏見城では池をめぐる大きな庭でしたが、移すときに座って見る庭に改め、さらに小堀遠州が整えました。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/entokuin-p0.jpg",
        width: 1280,
        height: 853,
        alt: "建物の前の白砂と、奥に並ぶたくさんの石",
        caption: "北庭",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source:
            "https://commons.wikimedia.org/wiki/File:Entokuin_Kyoto19n4272.jpg",
        },
      },
    },
    {
      title: "南庭",
      body: "るるぶ&more.では、方丈の前の南庭は、北庭と対照的な印象の庭として紹介されています。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/entokuin-p1.jpg",
        width: 1280,
        height: 853,
        alt: "波のもようの白砂と、まわりの木々",
        caption: "南庭",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source:
            "https://commons.wikimedia.org/wiki/File:Entokuin_Kyoto13n4272.jpg",
        },
      },
    },
    {
      title: "秀吉の守り本尊・三面大黒天",
      body: "京都観光Naviの駒札によると、境内にまつられている三面大黒天は、豊臣秀吉の守り本尊で、今も多くの人の信仰を集めています。",
      kata: ["butsuzo"],
      image: {
        src: "/media/kyoto/entokuin-p2.jpg",
        width: 853,
        height: 1280,
        alt: "ちょうちんが下がる小さなお堂",
        caption: "三面大黒天のお堂",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source:
            "https://commons.wikimedia.org/wiki/File:Entokuin_Kyoto21n4272.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "ねねの終の住まい",
      body: "京都観光Naviの駒札によると、1605年、秀吉との思い出深い伏見城の化粧御殿と前庭がこの地に移され、ねねが移り住みました（ニッポン旅マガジンは、移したのはねねの甥・木下利房と書いています）。77歳でなくなるまでの19年間、ここでくらし、ねねをしたう大名や禅僧、茶人、歌人、画家、陶芸家などがおとずれました。",
    },
    {
      title: "木下家の寺に",
      body: "京都観光Naviの駒札によると、ねねがなくなって9年目の1632年、甥の木下利房が、高台寺の三江和尚をむかえて、木下家の菩提寺として圓徳院を開きました。ニッポン旅マガジンによると、「圓徳院」は木下利房の法号（仏門での名前）です。",
    },
    {
      title: "長谷川等伯の襖絵",
      body: "京都観光Naviの駒札によると、方丈の襖には、長谷川等伯の水墨画32面がえがかれ、国の重要文化財です。もとは大徳寺の三玄院の襖絵だったと伝えられます。京都観光Naviの寺院の案内によると、今は復元画を展示しています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1605年に伏見城から移された" },
    {
      key: "文化財",
      score: 5,
      why: "国の名勝の北庭と、重要文化財の等伯の襖絵",
    },
    { key: "歴史の舞台", score: 5, why: "北政所ねねが晩年をすごした地" },
    { key: "技", score: 4, why: "伏見城の石を使った力強い石組" },
    { key: "影響", score: 4, why: "ねねゆかりの寺として知られる" },
  ],
  compare: [
    {
      id: "kodaiji",
      text: "高台寺は、ねねが秀吉をとむらうために開いた寺です。ねねゆかりの2つの寺を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "北庭の石や御殿は、どこから移された？",
      choices: ["伏見城", "大阪城", "聚楽第", "二条城"],
      answer: 0,
      reveal: "伏見城。化粧御殿と前庭を移しました。",
    },
    {
      id: "m2",
      kind: "count",
      task: "ねねは、ここで何年間すごした？",
      choices: ["19年間", "9年間", "32年間", "77年間"],
      answer: 0,
      reveal: "19年間。77歳でなくなるまで、ここでくらしました。",
    },
    {
      id: "m3",
      kind: "find",
      task: "秀吉の守り本尊とされる仏さまは？",
      choices: ["三面大黒天", "毘沙門天", "不動明王", "弁財天"],
      answer: 0,
      reveal: "三面大黒天。境内にまつられています。",
    },
  ],
  quiz: [
    {
      q: "圓徳院を木下家の菩提寺として開いた、ねねの甥はだれですか。",
      a: "木下利房",
      why: "1632年（京都観光Naviの駒札）。",
    },
    {
      q: "方丈の襖絵（重要文化財）をえがいた絵師はだれですか。",
      a: "長谷川等伯",
      why: "水墨画32面（京都観光Naviの駒札）。",
    },
    {
      q: "北庭をつくったと伝わる石組の名手はだれですか。",
      a: "賢庭",
      why: "ニッポン旅マガジン、京都観光Naviによる。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「圓徳院」",
      url: "https://tabi-mag.jp/ky0312/",
    },
    {
      label: "京都観光Navi「圓徳院」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=241",
    },
    {
      label: "京都観光Navi「円徳院」（駒札）",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=215",
    },
    {
      label: "るるぶ&more.「圓徳院」",
      url: "https://rurubu.jp/andmore/spot/80026710",
    },
  ],
  checkedAt: "2026-12-05",
};
