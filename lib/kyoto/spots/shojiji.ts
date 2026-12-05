import type { KyotoSpot } from "../types";

// 勝持寺（京都市西京区大原野南春日町1194）。「花の寺」とよばれる。
// 事実は、京都観光Navi「勝持寺」・京都観光Navi 駒札「勝持寺(花の寺）」、タビマグ「勝持寺」、
// きょうと修学旅行ナビ「勝持寺」、るるぶ&more.「勝持寺」（桜情報）で確かめた（2026-12-05）。クチコミは使わない。
// 資料どうしで食い違いが多いので（始まりの年・桜の本数・西行が出家した時代など）、出典名をつけて書く。
// 戦乱の話と、死をうたった歌は書かない。料金・時間は書かない。

export const SHOJIJI: KyotoSpot = {
  id: "shojiji",
  kind: "tera",
  name: "勝持寺",
  reading: "しょうじじ",
  formal: "小塩山 大原院 勝持寺",
  hitokoto:
    "大原野の山すそにある天台宗の寺。西行がここで出家し、桜を植えたと伝えられ、「花の寺」とよばれる。",
  data: [
    [
      "始まり",
      "680年（白鳳8年）、天武天皇の命で役小角が開いたと伝える（駒札）",
    ],
    ["宗派", "天台宗"],
    ["本尊", "薬師如来（駒札・るるぶ&more.）"],
    ["場所", "京都市西京区大原野南春日町1194"],
  ],
  image: {
    src: "/media/kyoto/shojiji.jpg",
    width: 1280,
    height: 852,
    alt: "石段の先の本堂と、まわりの桜や木々",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source:
        "https://commons.wikimedia.org/wiki/File:Shojiji_Kyoto_Japan04s3s4592.jpg",
    },
  },
  official: {
    label: "京都観光Navi「勝持寺」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=522",
  },
  tour: [
    {
      src: "/media/kyoto/shojiji-t1.jpg",
      width: 1280,
      height: 852,
      alt: "白い塀と石垣のあいだの、花びらの散った石段の参道",
      caption: "参道",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Shojiji_Kyoto_Japan01s3s4592.jpg",
      },
    },
    {
      src: "/media/kyoto/shojiji-t2.jpg",
      width: 1280,
      height: 852,
      alt: "うすいピンクの花をつけた桜の木々",
      caption: "境内の桜",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Shojiji_Kyoto_Japan08s3s4592.jpg",
      },
    },
    {
      src: "/media/kyoto/shojiji-t3.jpg",
      width: 1280,
      height: 852,
      alt: "白い砂の道と、植えこみや木々",
      caption: "境内の道",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Shojiji_Kyoto_Japan12s3s4592.jpg",
      },
    },
  ],
  points: [
    {
      title: "西行桜",
      body: "京都観光Naviなどによると、この寺で出家した西行が植えたといわれる桜があり、「西行桜」とよばれています。駒札では、西行が植えた桜の3代目と伝えられ、八重桜とされています。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/shojiji-p0.jpg",
        width: 852,
        height: 1280,
        alt: "枝をひろげた桜の木と、柵",
        caption: "西行桜",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source:
            "https://commons.wikimedia.org/wiki/File:Shojiji_Kyoto_Japan03s3s4592.jpg",
        },
      },
    },
    {
      title: "仁王門と竹林の坂道",
      body: "きょうと修学旅行ナビによると、仁王門をくぐると竹林の坂道を上がっていきます。駒札によると、1285年（弘安8年）につくられたという銘のある金剛力士立像2体があります。",
      kata: ["butsuzo"],
      image: {
        src: "/media/kyoto/shojiji-p1.jpg",
        width: 1280,
        height: 852,
        alt: "木々にかこまれた石段の上の朱色の仁王門",
        caption: "仁王門",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source:
            "https://commons.wikimedia.org/wiki/File:Shojiji_Kyoto_Japan15s3s4592.jpg",
        },
      },
    },
    {
      title: "鏡石と西行姿見ノ池",
      body: "京都観光Naviによると、不動堂の前には、西行が髪をそるときに使ったと伝わる「鏡石」があり、そばには「西行姿見ノ池」という小さな池があります。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "大原寺から勝持寺へ",
      body: "駒札によると、はじめは「大原寺」とよばれ、791年（延暦10年）に最澄が再建しました。仁寿年間（851〜54年）に寺の名前を「大原院勝持寺」と改めたといいます（るるぶ&more.では852年）。",
    },
    {
      title: "始まりの年のちがい",
      body: "始まりは、駒札では680年、タビマグでは679年と書かれています。京都観光Naviでは、白鳳時代に役行者が開いたという説と、延暦年間に最澄が開いたという説が紹介されています。",
    },
    {
      title: "桜は何本？",
      body: "境内の桜は、京都観光Naviとるるぶ&more.では約100本、タビマグときょうと修学旅行ナビでは400本と書かれています。秋には紅葉も見どころです（タビマグ）。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "白鳳時代の始まりと伝える" },
    {
      key: "文化財",
      score: 4,
      why: "本尊の薬師如来が重要文化財（るるぶ&more.）",
    },
    { key: "歴史の舞台", score: 4, why: "西行が出家したと伝わる寺" },
    { key: "技", score: 3, why: "鎌倉時代の金剛力士像" },
    { key: "影響", score: 4, why: "「花の寺」として知られる" },
  ],
  compare: [
    {
      id: "tsukiyomi",
      text: "月読神社も、勝持寺と同じ京都市西京区にあります。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "西行が植えたと伝わる桜は、何とよばれている？",
      choices: ["西行桜", "地主桜", "御室桜", "祇園しだれ桜"],
      answer: 0,
      reveal: "西行桜です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "1285年につくられたという銘がある、2体の像は？",
      choices: ["金剛力士像", "四天王像", "狛犬", "風神・雷神"],
      answer: 0,
      reveal: "金剛力士像です。1285年の銘があるといわれます（駒札）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "勝持寺は、何という名前でもよばれている？",
      choices: ["花の寺", "苔寺", "鈴虫寺", "竹の寺"],
      answer: 0,
      reveal: "「花の寺」です。",
    },
  ],
  quiz: [
    {
      q: "勝持寺の宗派は何ですか。",
      a: "天台宗",
      why: "京都観光Navi、駒札、タビマグによる。",
    },
    {
      q: "791年に勝持寺を再建したとされる僧はだれですか。",
      a: "最澄（伝教大師）",
      why: "駒札、タビマグによる。",
    },
    {
      q: "不動堂の前にある、西行が髪をそるときに使ったと伝わる石は何ですか。",
      a: "鏡石",
      why: "京都観光Naviによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「勝持寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=522",
    },
    {
      label: "京都観光Navi 駒札「勝持寺(花の寺）」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=388",
    },
    {
      label: "タビマグ「勝持寺」",
      url: "https://tabi-mag.jp/ky0070/",
    },
    {
      label: "きょうと修学旅行ナビ「勝持寺」",
      url: "https://shugakuryoko.kyoto.travel/spot/379/",
    },
    {
      label: "るるぶ&more.「勝持寺」（桜情報）",
      url: "https://rurubu.jp/andmore/spot/80027384/sakura",
    },
  ],
  checkedAt: "2026-12-05",
};
