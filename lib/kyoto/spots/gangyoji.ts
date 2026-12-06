import type { KyotoSpot } from "../types";

// 元慶寺（京都市山科区北花山河原町13）。花山天皇が出家した寺。
// 事実は、京都観光Navi「元慶寺」・京都観光Navi 駒札「元慶寺」、まっぷる「元慶寺」、
// じゃらんnet「元慶寺」（紹介文・基本情報だけ）で確かめた（2026-12-05）。クチコミは使わない。
// 始まりの年は「868年」（京都観光Navi・駒札）と「869年」（まっぷる）で書き方がちがうので、出典名をつけて書く。
// 天皇が退位したいきさつ（政治のたくらみ）や、戦乱で焼けたことは書かない。料金・時間は書かない。

export const GANGYOJI: KyotoSpot = {
  id: "gangyoji",
  kind: "tera",
  name: "元慶寺",
  reading: "がんけいじ",
  hitokoto:
    "山科の花山にある天台宗の寺。平安時代、花山天皇がここで出家して花山法皇となった。西国三十三所観音霊場の番外札所でもある。",
  data: [
    ["始まり", "868年（貞観10年）、遍昭が開いた（京都観光Navi・駒札）"],
    ["宗派", "天台宗"],
    ["本尊", "薬師瑠璃光如来"],
    ["場所", "京都市山科区北花山河原町13"],
  ],
  image: {
    src: "/media/kyoto/gangyoji.jpg",
    width: 1280,
    height: 960,
    alt: "白い壁の上に瓦屋根の2階がのった門",
    credit: {
      via: "Wikimedia Commons",
      author: "Yanajin33",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Gankei-ji_Temple_-_San-mon_Gate.jpg",
    },
  },
  official: {
    label: "京都観光Navi 駒札「元慶寺」",
    url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=2157",
  },
  tour: [
    {
      src: "/media/kyoto/gangyoji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "ちょうちんの下がる瓦屋根の本堂",
      caption: "本堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Yanajin33",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Gankei-ji_Temple_-_Main_temple.jpg",
      },
    },
    {
      src: "/media/kyoto/gangyoji-t2.jpg",
      width: 995,
      height: 739,
      alt: "松の木と石だたみの道の先の本堂",
      caption: "本堂への道",
      credit: {
        via: "Wikimedia Commons",
        author: "Dokudami",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source: "https://commons.wikimedia.org/wiki/File:Gankeizi01.jpg",
      },
    },
  ],
  points: [
    {
      title: "花山天皇が出家した寺",
      body: "京都観光Naviなどによると、花山天皇はこの寺で出家し、花山法皇とよばれるようになりました。寺には花山法皇の肖像（宸影）がまつられています（京都観光Navi）。",
      kata: ["sakuhin"],
      image: {
        src: "/media/kyoto/gangyoji-p0.jpg",
        width: 1280,
        height: 1277,
        alt: "僧の衣を着て座る人物をえがいた古い絵",
        caption: "花山法皇の像（江戸時代の絵）",
        credit: {
          via: "Wikimedia Commons",
          author: "作者不明",
          license: "パブリックドメイン",
          source: "https://commons.wikimedia.org/wiki/File:Emperor_Kazan.jpg",
        },
      },
    },
    {
      title: "西国三十三所の番外札所",
      body: "駒札によると、花山法皇は西国三十三所の観音霊場めぐりを復興した人で、そのゆかりから、元慶寺は番外の札所になっています。",
      kata: ["kurashi"],
    },
    {
      title: "道真の漢詩をきざんだ鐘",
      body: "駒札によると、鐘楼門の梵鐘には、菅原道真が天皇の命で元慶寺のためによんだ漢詩がきざまれています（今の鐘は3代目）。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "遍昭が開いた寺",
      body: "京都観光Naviと駒札によると、868年、陽成天皇の誕生にあたって遍昭が開きました。877年（元慶元年）に清和天皇の勅願寺となり、「元慶寺」と名前を改めました（駒札）。まっぷるでは、始まりは869年とされています。",
    },
    {
      title: "江戸時代の再興",
      body: "駒札によると、1789年から1792年（寛政元年〜4年）にかけて、寺が建てなおされました。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "868年の始まり" },
    { key: "文化財", score: 2, why: "道真の漢詩をきざんだ鐘" },
    { key: "歴史の舞台", score: 5, why: "花山天皇が出家した寺" },
    { key: "技", score: 2, why: "白い壁の鐘楼門" },
    { key: "影響", score: 3, why: "西国三十三所の番外札所" },
  ],
  compare: [
    {
      id: "kitanotenmangu",
      text: "北野天満宮は、菅原道真をまつる神社です。元慶寺の鐘には、その道真がよんだ漢詩がきざまれています（駒札）。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "元慶寺の門は、2階に何がある門？",
      choices: ["鐘", "太鼓", "仏像", "経典"],
      answer: 0,
      reveal: "鐘です。「鐘楼門」とよばれます（駒札）。",
    },
    {
      id: "m2",
      kind: "read",
      task: "元慶寺で出家した天皇は？",
      choices: ["花山天皇", "後白河天皇", "嵯峨天皇", "後醍醐天皇"],
      answer: 0,
      reveal: "花山天皇です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "元慶寺の鐘にきざまれている漢詩をよんだのは？",
      choices: ["菅原道真", "空海", "紀貫之", "小野小町"],
      answer: 0,
      reveal: "菅原道真です（駒札）。",
    },
  ],
  quiz: [
    {
      q: "元慶寺を開いたのはだれですか。",
      a: "遍昭",
      why: "京都観光Navi、駒札、まっぷるによる。",
    },
    {
      q: "元慶寺の宗派は何ですか。",
      a: "天台宗",
      why: "京都観光Navi、駒札、まっぷるによる。",
    },
    {
      q: "元慶寺は、何の観音霊場の番外札所ですか。",
      a: "西国三十三所",
      why: "京都観光Navi、駒札、じゃらんnetによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「元慶寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=255",
    },
    {
      label: "京都観光Navi 駒札「元慶寺」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=2157",
    },
    {
      label: "まっぷる「元慶寺」",
      url: "https://www.mapple.net/spot/26010125/",
    },
    {
      label: "じゃらんnet「元慶寺」",
      url: "https://www.jalan.net/kankou/spt_guide000000186185/",
    },
  ],
  checkedAt: "2026-12-05",
};
