import type { KyotoSpot } from "../types";

// 誓願寺（京都市中京区新京極通三条下ル桜之町453）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「誓願寺」と駒札「新京極」、るるぶ&more.「誓願寺」・「新京極通」で確かめた（2026-12-05）。
// 本尊・創建の年・扇塚は読んだ資料にないので書かない。奈良から京都への移転は、るるぶ&more.だけなので出典名をつけて書く。
// 墓地のことは書かない。料金・時間は書かない。

export const SEIGANJI: KyotoSpot = {
  id: "seiganji",
  kind: "tera",
  name: "誓願寺",
  reading: "せいがんじ",
  hitokoto:
    "新京極の商店街の中にある、浄土宗西山深草派の総本山。落語の祖とされる策伝上人が住職をつとめた寺で、和泉式部ゆかりの芸道の寺としても知られる。",
  data: [
    ["始まり", "飛鳥時代にさかのぼる"],
    ["宗派", "浄土宗西山深草派（総本山）"],
    ["ゆかりの人", "安楽庵策伝（落語の祖）、和泉式部、清少納言"],
    ["場所", "京都市中京区新京極通三条下ル桜之町453"],
  ],
  image: {
    src: "/media/kyoto/seiganji.jpg",
    width: 853,
    height: 1280,
    alt: "石段の上にある朱色の本堂",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Seigan-ji_Kyoto_HDSR_IMG_5169.jpg",
    },
  },
  official: {
    label: "京都観光Navi「誓願寺」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=387",
  },
  tour: [
    {
      src: "/media/kyoto/seiganji-t1.jpg",
      width: 1280,
      height: 853,
      alt: "大きなつり灯ろうが下がる本堂の正面",
      caption: "本堂の正面",
      credit: {
        via: "Wikimedia Commons",
        author: "Alexkom000",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:2024-10-30_Kyoto,_Seigan-ji.jpg",
      },
    },
    {
      src: "/media/kyoto/seiganji-t2.jpg",
      width: 703,
      height: 1280,
      alt: "紋の入った白いちょうちん",
      caption: "門のちょうちん",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Seigan-ji_Kyoto_HDSR_IMG_5149.jpg",
      },
    },
    {
      src: "/media/kyoto/seiganji-t3.jpg",
      width: 1280,
      height: 853,
      alt: "竜の像から水が出る石の手水鉢と、ひしゃく",
      caption: "手水鉢",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Seigan-ji_Kyoto_HDSR_IMG_5150.jpg",
      },
    },
  ],
  points: [
    {
      title: "落語の祖・策伝上人",
      body: "京都観光Naviとるるぶ&more.によると、落語の祖とされる安楽庵策伝が、この寺の住職（るるぶ&more.では55世）をつとめました。るるぶ&more.によると、策伝は笑い話を集めた『醒睡笑』を書いたとされます。",
      kata: ["kurashi"],
    },
    {
      title: "能「誓願寺」と和泉式部",
      body: "京都観光Naviによると、世阿弥の作とされる能「誓願寺」の舞台です。るるぶ&more.によると、謡曲では和泉式部が「歌舞の菩薩」となってあらわれ、芸道の上達をいのる寺として信仰を集めています。",
      kata: ["sakuhin"],
    },
    {
      title: "迷子のみちしるべ",
      body: "京都観光Naviによると、門前には1882年（明治15）に建てられた「迷子のみちしるべ」という石柱があり、「奇縁氷人石」ともよばれます。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "女人往生の寺",
      body: "京都観光Naviによると、和泉式部や清少納言など、多くの女性の信仰を集めたことから「女人往生の寺」ともよばれます。",
    },
    {
      title: "新京極の始まり",
      body: "京都観光Naviの駒札によると、豊臣秀吉が寺を寺町通に集め、その境内が縁日でにぎわいました。1872年（明治5）、京都府の槇村正直が寺の境内を整理して新京極通をつくりました。誓願寺はいまも新京極に残る寺のひとつです。",
    },
    {
      title: "奈良から京都へ",
      body: "るるぶ&more.によると、もとは奈良にあり、平安遷都で京都にうつり、そのあと秀吉の町の区画整理でいまの場所にうつりました。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "飛鳥時代にさかのぼる" },
    { key: "文化財", score: 2, why: "明治の迷子のみちしるべ" },
    { key: "歴史の舞台", score: 4, why: "新京極の始まりに関わる" },
    { key: "技", score: 2, why: "朱色の本堂" },
    { key: "影響", score: 5, why: "落語の祖ゆかり、芸道の寺" },
  ],
  compare: [
    {
      id: "nishikitenmangu",
      text: "錦天満宮も、新京極に残る社寺のひとつです。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "門前にある、迷子のための石柱の名前は？",
      choices: ["迷子のみちしるべ", "道の駅", "旅人の石", "待ち合わせ石"],
      answer: 0,
      reveal: "迷子のみちしるべ。「奇縁氷人石」ともよばれます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "落語の祖とされる、この寺の住職はだれ？",
      choices: ["安楽庵策伝", "一休", "空也", "法然"],
      answer: 0,
      reveal: "安楽庵策伝。『醒睡笑』を書いたとされます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "能「誓願寺」で、歌舞の菩薩としてあらわれるのはだれ？",
      choices: ["和泉式部", "紫式部", "小野小町", "清少納言"],
      answer: 0,
      reveal: "和泉式部です。",
    },
  ],
  quiz: [
    {
      q: "誓願寺は、何という宗派の総本山ですか。",
      a: "浄土宗西山深草派",
      why: "京都観光Naviによる。",
    },
    {
      q: "新京極通をつくったのはだれですか。",
      a: "京都府の槇村正直（1872年）",
      why: "京都観光Naviの駒札による。",
    },
    {
      q: "誓願寺が「女人往生の寺」とよばれるのはなぜですか。",
      a: "和泉式部や清少納言など、多くの女性の信仰を集めたから",
      why: "京都観光Naviによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「誓願寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=387",
    },
    {
      label: "京都観光Navi「新京極」（駒札）",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=2180",
    },
    {
      label: "るるぶ&more.「誓願寺」",
      url: "https://rurubu.jp/andmore/spot/80026459",
    },
    {
      label: "るるぶ&more.「新京極通」",
      url: "https://rurubu.jp/andmore/spot/80026467",
    },
  ],
  checkedAt: "2026-12-05",
};
