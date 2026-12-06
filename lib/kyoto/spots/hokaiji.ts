import type { KyotoSpot } from "../types";

// 法界寺（日野薬師、京都市伏見区日野西大道町19）。
// 事実は、京都観光Navi 駒札「法界寺」、タビマグ「法界寺」・「国宝・阿弥陀堂 全8堂完全ガイド」（法界寺の項）、
// るるぶ&more.「法界寺(日野薬師)」、じゃらんnet「法界寺（日野薬師）」（紹介文・基本情報だけ）で確かめた（2026-12-05）。クチコミは使わない。
// 阿弥陀堂の建った時期は「平安時代後期」（駒札・じゃらん）と「1221年の兵火のあとの再建」（タビマグ）で書き方がちがうので、出典名をつけて書く。
// 1月の行事、日野家の墓所、戦乱のことは書かない。座標が確かめられないので geo.ts には入れない。料金・時間は書かない。

export const HOKAIJI: KyotoSpot = {
  id: "hokaiji",
  kind: "tera",
  name: "法界寺",
  reading: "ほうかいじ",
  formal: "東光山 法界寺（日野薬師）",
  hitokoto:
    "伏見区の日野にある真言宗醍醐派の寺。「日野薬師」とよばれ、国宝の阿弥陀堂と、その中の国宝・阿弥陀如来坐像で知られる。",
  data: [
    ["始まり", "1051年（永承6年）、日野資業が開いた（駒札など）"],
    ["宗派", "真言宗醍醐派"],
    ["本尊", "薬師如来（重要文化財）"],
    ["場所", "京都市伏見区日野西大道町19"],
  ],
  image: {
    src: "/media/kyoto/hokaiji.jpg",
    width: 1280,
    height: 853,
    alt: "大きな屋根が2重になった、木造の阿弥陀堂",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source: "https://commons.wikimedia.org/wiki/File:Hokaiji01s1024.jpg",
    },
  },
  official: {
    label: "京都観光Navi 駒札「法界寺」",
    url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=432",
  },
  tour: [
    {
      src: "/media/kyoto/hokaiji-t1.jpg",
      width: 1280,
      height: 853,
      alt: "瓦屋根の門と、「ひのやくし」ときざまれた石柱",
      caption: "門",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source: "https://commons.wikimedia.org/wiki/File:Hokaiji2s1024.jpg",
      },
    },
    {
      src: "/media/kyoto/hokaiji-t2.jpg",
      width: 1280,
      height: 853,
      alt: "石だたみの道の先の、大きな瓦屋根のお堂",
      caption: "境内のお堂",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source: "https://commons.wikimedia.org/wiki/File:Hokaiji03s1920.jpg",
      },
    },
    {
      src: "/media/kyoto/hokaiji-t3.jpg",
      width: 1280,
      height: 853,
      alt: "松の木と、奥の阿弥陀堂の屋根",
      caption: "境内",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source: "https://commons.wikimedia.org/wiki/File:Hokaiji05s1920.jpg",
      },
    },
  ],
  points: [
    {
      title: "国宝の阿弥陀堂と阿弥陀如来坐像",
      body: "駒札などによると、阿弥陀堂と、その中の定朝様式の阿弥陀如来坐像は、どちらも国宝です。",
      kata: ["butsuzo"],
      image: {
        src: "/media/kyoto/hokaiji-p0.jpg",
        width: 903,
        height: 1280,
        alt: "装飾のある台座にすわる、大きな阿弥陀如来像の白黒写真",
        caption: "阿弥陀如来坐像（国宝）",
        credit: {
          via: "Wikimedia Commons",
          author: "文化財保護委員会",
          license: "パブリックドメイン",
          source: "https://commons.wikimedia.org/wiki/File:Amida_Hokaiji.jpg",
        },
      },
    },
    {
      title: "天人の壁画",
      body: "るるぶ&more.とじゃらんnetによると、阿弥陀堂の中には、空をとぶ天人（飛天）の壁画があり、国の重要文化財です。",
      kata: ["sakuhin"],
    },
    {
      title: "乳薬師",
      body: "駒札によると、本尊の薬師如来は授乳のご利益があるとされ、「乳薬師」ともよばれます。るるぶ&more.によると、安産や授乳の仏として信仰されています。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "日野家の寺",
      body: "駒札によると、1051年、日野資業が日野家の山荘を寺に改めたのが始まりです。日野家からは、浄土真宗を開いた親鸞や、足利義政の妻・日野富子らが出ました。",
    },
    {
      title: "阿弥陀堂はいつ建った？",
      body: "駒札とじゃらんnetでは、阿弥陀堂は平安時代後期の建物とされています。タビマグでは、1221年（承久3年）に焼けたあとに建てなおされたと書かれています。",
    },
    {
      title: "奈良からうつされた薬師堂",
      body: "タビマグによると、薬師堂（本堂）は、1904年（明治37年）に奈良・斑鳩の伝燈寺の本堂をうつしたもので、室町時代の1456年の建物です。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "1051年の始まり、平安時代の阿弥陀堂" },
    { key: "文化財", score: 5, why: "国宝の阿弥陀堂と阿弥陀如来坐像" },
    { key: "歴史の舞台", score: 4, why: "親鸞や日野富子を出した日野家の寺" },
    { key: "技", score: 5, why: "定朝様式の仏像と天人の壁画" },
    { key: "影響", score: 3, why: "「日野薬師」として信仰される" },
  ],
  compare: [
    {
      id: "byodoin",
      text: "平等院の鳳凰堂にも、定朝がつくった阿弥陀如来坐像があります。法界寺の阿弥陀如来坐像は「定朝様式」とされています（駒札）。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "国宝に指定されているお堂は、どれ？",
      choices: ["阿弥陀堂", "薬師堂", "山門", "鐘楼"],
      answer: 0,
      reveal: "阿弥陀堂です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "法界寺の本尊・薬師如来は、何とよばれている？",
      choices: ["乳薬師", "目薬師", "峯薬師", "蛸薬師"],
      answer: 0,
      reveal: "「乳薬師」です（駒札）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "法界寺を開いた日野家から出た、浄土真宗を開いた僧は？",
      choices: ["親鸞", "法然", "日蓮", "道元"],
      answer: 0,
      reveal: "親鸞です。",
    },
  ],
  quiz: [
    {
      q: "法界寺の宗派は何ですか。",
      a: "真言宗醍醐派",
      why: "駒札、タビマグ、じゃらんnetによる。",
    },
    {
      q: "法界寺を開いたのはだれですか。",
      a: "日野資業",
      why: "駒札、タビマグ、るるぶ&more.、じゃらんnetによる。",
    },
    {
      q: "阿弥陀堂の阿弥陀如来坐像は、だれの様式とされていますか。",
      a: "定朝",
      why: "駒札、るるぶ&more.、じゃらんnetによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi 駒札「法界寺」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=432",
    },
    {
      label: "タビマグ「法界寺」",
      url: "https://tabi-mag.jp/ky0572/",
    },
    {
      label: "タビマグ「国宝・阿弥陀堂 全8堂完全ガイド」",
      url: "https://tabi-mag.jp/amidado/",
    },
    {
      label: "るるぶ&more.「法界寺(日野薬師)」",
      url: "https://rurubu.jp/andmore/spot/80027313",
    },
    {
      label: "じゃらんnet「法界寺（日野薬師）」",
      url: "https://www.jalan.net/kankou/spt_26109ag2130015319/",
    },
  ],
  checkedAt: "2026-12-05",
};
