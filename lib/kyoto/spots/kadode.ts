import type { KyotoSpot } from "../types";

// 首途八幡宮（京都市上京区智恵光院通今出川上る桜井町102-1）。牛若丸（源義経）の旅立ちの言い伝えの神社。
// 事実は、京都観光Navi 駒札「首途八幡宮」・京都観光Navi「平清盛の京を歩く」・ニッポン旅マガジン、
// るるぶ、じゃらん（解説の部分だけ）で確かめた（2026-12-06）。クチコミは使わない。
// 牛若丸が旅立った年は、京都観光Naviの「承安4年」にそろえる（ニッポン旅マガジンは西暦を1173年と書いていて合わないので、西暦は書かない）。
// 戦いのことは書かない。料金・時間は書かない。始まりの年は資料にないので書かない。

const CREDIT = {
  via: "Wikimedia Commons",
  author: "Yanajin33",
  license: "CC BY-SA 3.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
};

export const KADODE: KyotoSpot = {
  id: "kadode",
  kind: "jinja",
  name: "首途八幡宮",
  reading: "かどではちまんぐう",
  hitokoto:
    "上京区にある八幡宮。牛若丸（源義経）が奥州平泉へ旅立つとき、道中の安全をいのったと伝わり、旅の安全の神社として知られる。",
  data: [
    ["始まり", "宇佐八幡宮の神を迎えてまつった。もとの名は内野八幡宮"],
    ["まつる神", "誉田別尊（応神天皇）・比咩大神・息長帯姫命（神功皇后）"],
    ["場所", "京都市上京区智恵光院通今出川上る桜井町102-1"],
  ],
  image: {
    src: "/media/kyoto/kadode.jpg",
    width: 1280,
    height: 960,
    alt: "白いちょうちんが下がる、木の拝殿",
    credit: {
      ...CREDIT,
      source:
        "https://commons.wikimedia.org/wiki/File:Le_Temple_Shint%C3%B4_Kadode_Hachiman-g%C3%BB_-_Le_haiden_(La_construction_du_culte).jpg",
    },
  },
  official: {
    label: "京都観光Navi 駒札「首途八幡宮」",
    url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=52",
  },
  tour: [
    {
      src: "/media/kyoto/kadode-t1.jpg",
      width: 1280,
      height: 960,
      alt: "通りに面した石の鳥居と、「首途八幡宮」と彫られた石の柱",
      caption: "入口の石鳥居（一ノ鳥居）",
      credit: {
        ...CREDIT,
        source:
          "https://commons.wikimedia.org/wiki/File:Le_Temple_Shint%C3%B4_Kadode_Hachiman-g%C3%BB_-_Le_torii_d%27entr%C3%A9e.jpg",
      },
    },
    {
      src: "/media/kyoto/kadode-t2.jpg",
      width: 960,
      height: 1280,
      alt: "字が彫られた、大きな自然の石の石碑",
      caption: "「源義経奥州首途之地」の石碑",
      credit: {
        ...CREDIT,
        source:
          "https://commons.wikimedia.org/wiki/File:Le_Temple_Shint%C3%B4_Kadode_Hachiman-g%C3%BB_-_Le_monument_en_pierre_de_Minamoto-no-Yoshitsune.jpg",
      },
    },
    {
      src: "/media/kyoto/kadode-t3.jpg",
      width: 1280,
      height: 960,
      alt: "しめなわのかかった石の鳥居と、その先の石段",
      caption: "石鳥居（二ノ鳥居）",
      credit: {
        ...CREDIT,
        source:
          "https://commons.wikimedia.org/wiki/File:Le_Temple_Shint%C3%B4_Kadode_Hachiman-g%C3%BB_-_Le_torii_en_pierre.jpg",
      },
    },
  ],
  points: [
    {
      title: "都の北東を守る",
      body: "駒札によると、宇佐八幡宮の神を迎えてまつり、もとは内野八幡宮とよばれました。平安京の大内裏の北東（鬼門）にあたり、都を守る神とされました。",
      kata: ["ricchi"],
    },
    {
      title: "牛若丸の旅立ち",
      body: "京都観光Naviによると、承安4年、牛若丸（のちの源義経）が奥州平泉へ向かうとき、ここで道中の安全をいのったと伝わります。「首途（かどで）」は、出発という意味です。",
      kata: ["kurashi"],
    },
    {
      title: "義経の石碑",
      body: "ニッポン旅マガジンによると、境内には「源義経奥州首途之地」と彫られた石碑があります。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "金売吉次の屋敷のあと",
      body: "駒札によると、ここは金売吉次の屋敷があった場所と伝わります。",
    },
    {
      title: "旅の安全の神社",
      body: "牛若丸の言い伝えから、旅に出る人が安全をいのる神社として信仰されています。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "大内裏の鬼門を守る神とされた" },
    { key: "文化財", score: 2, why: "文化財の記載は資料にない" },
    { key: "歴史の舞台", score: 4, why: "牛若丸の旅立ちの言い伝え" },
    { key: "技", score: 2, why: "義経の石碑" },
    { key: "影響", score: 3, why: "旅の安全の信仰" },
  ],
  compare: [
    {
      id: "kuramadera",
      text: "鞍馬寺も、牛若丸の言い伝えが残る寺です。2つの場所の言い伝えをくらべてみましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "入口の鳥居の横に立つ、神社の名前が彫られたものは？",
      choices: ["石の柱", "木の看板", "銅像", "鐘"],
      answer: 0,
      reveal: "石の柱です。「首途八幡宮」と彫られています。",
    },
    {
      id: "m2",
      kind: "read",
      task: "ここで旅の安全をいのったと伝わるのは？",
      choices: ["牛若丸（源義経）", "平清盛", "豊臣秀吉", "坂上田村麻呂"],
      answer: 0,
      reveal: "牛若丸（源義経）です（京都観光Navi）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "「首途（かどで）」とは、どういう意味？",
      choices: ["出発", "帰り道", "お祭り", "修行"],
      answer: 0,
      reveal: "出発という意味です。",
    },
  ],
  quiz: [
    {
      q: "首途八幡宮のもとの名前は何ですか。",
      a: "内野八幡宮",
      why: "駒札による。",
    },
    {
      q: "牛若丸がここから向かったと伝わる場所はどこですか。",
      a: "奥州平泉",
      why: "京都観光Navi「平清盛の京を歩く」による。",
    },
    {
      q: "首途八幡宮は、平安京の大内裏から見てどの方角にありますか。",
      a: "北東（鬼門）",
      why: "駒札による。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi 駒札「首途八幡宮」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=52",
    },
    {
      label: "京都観光Navi「平清盛の京を歩く 首途八幡宮」",
      url: "https://ja.kyoto.travel/kiyomori/detail/057.html",
    },
    {
      label: "ニッポン旅マガジン「首途八幡宮」",
      url: "https://tabi-mag.jp/ky0667/",
    },
    {
      label: "るるぶ&more「首途八幡宮」",
      url: "https://rurubu.jp/andmore/spot/80026101",
    },
    {
      label: "じゃらん「首途八幡宮」",
      url: "https://www.jalan.net/kankou/spt_guide000000189893/",
    },
  ],
  checkedAt: "2026-12-06",
};
