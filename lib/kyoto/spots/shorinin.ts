import type { KyotoSpot } from "../types";

// 勝林院（魚山勝林院。京都市左京区大原勝林院町187）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Naviの駒札「勝林院」、とっておきの京都「勝林院の紅葉」、
// るるぶ&more.「勝林院」・「大原の歴史スポット半日さんぽプラン」で確かめた（2026-12-05）。クチコミは使わない。
// 本堂の文化財の区分は「京都市の有形文化財」（駒札）と「重要文化財（建造物）」（るるぶ）で書き方がちがうので、本堂の区分は書かない。
// 声明の流派の名は「大原流」（駒札）と「魚山流」（るるぶ）があるので、出典名をつけて書く。人が写る写真は使わない。料金・時間は書かない。

export const SHORININ: KyotoSpot = {
  id: "shorinin",
  kind: "tera",
  name: "勝林院",
  reading: "しょうりんいん",
  hitokoto:
    "大原にある天台宗の寺。仏教の歌「声明」の道場として開かれ、法然が念仏について論じた「大原問答」の舞台になった。本尊は「証拠の阿弥陀」とよばれる。",
  data: [
    ["始まり", "1013年（長和2）、寂源が開く"],
    ["宗派", "天台宗（山号は魚山）"],
    ["本尊", "阿弥陀如来坐像（「証拠の阿弥陀」）"],
    ["場所", "京都市左京区大原勝林院町187"],
  ],
  image: {
    src: "/media/kyoto/shorinin.jpg",
    width: 1280,
    height: 856,
    alt: "石段の上に建つ、大きな屋根の本堂と、緑の苔の庭",
    credit: {
      via: "Wikimedia Commons",
      author: "Commonsの投稿者",
      license: "パブリックドメイン",
      licenseUrl: "/",
      source: "https://commons.wikimedia.org/wiki/File:Shorinin.jpg",
    },
  },
  official: {
    label: "京都観光Navi「勝林院」（駒札）",
    url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=133",
  },
  tour: [
    {
      src: "/media/kyoto/shorinin-t1.jpg",
      width: 1280,
      height: 949,
      alt: "紅葉の前の鐘楼と、手前の石の水ぶね（古いカラー写真）",
      caption: "1926年ごろの鐘楼",
      credit: {
        via: "Wikimedia Commons",
        author: "Dumas Roger",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Temple_Shorin-in_-_la_fontaine_et_le_sh%C3%B4r%C3%B4_(beffroi)_%C3%A0_droite,_au_fond_un_bout_du_hond%C3%B4_-_A56761S.jpg",
      },
    },
  ],
  points: [
    {
      title: "証拠の阿弥陀",
      body: "京都観光Naviの駒札などによると、大原問答のとき、本尊の阿弥陀如来が手から光を放ち、念仏で極楽に往生できる証拠を示したと伝わります。そこから「証拠の阿弥陀」とよばれるようになりました。",
      kata: ["butsuzo"],
    },
    {
      title: "杮葺の本堂",
      body: "とっておきの京都によると、いまの本堂は1778年（安永7）に再建された、総欅造りで杮葺の建物です。秋には、本堂と紅葉のとりあわせが見どころで、例年の見ごろは11月中旬〜下旬です。",
      kata: ["tatemono"],
    },
    {
      title: "平安時代の梵鐘",
      body: "京都観光Naviの駒札ととっておきの京都によると、梵鐘は平安時代中期の作で、国の重要文化財です。とっておきの京都によると、鐘楼は寛永年間に春日局の寄進で再建されました。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "大原問答",
      body: "京都観光Naviの駒札によると、1186年（文治2）、天台宗の顕真が浄土宗の祖・法然を招き、念仏について論じあいました。とっておきの京都によると、さまざまな宗派の学者380人あまりが集まったといわれます。",
    },
    {
      title: "声明の道場",
      body: "京都観光Naviの駒札によると、円仁が唐から持ち帰った声明をもとに、良忍が「天台声明の大原流」を完成させ、勝林院はその根本道場のひとつになりました。るるぶ&more.では「魚山流」の道場と書かれています。山号の「魚山」は、中国で声明が生まれた魚山からとられています（るるぶ&more.）。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "平安時代の1013年に始まる" },
    { key: "文化財", score: 4, why: "重要文化財の梵鐘" },
    { key: "歴史の舞台", score: 5, why: "法然の大原問答の舞台" },
    { key: "技", score: 4, why: "総欅造りの本堂" },
    { key: "影響", score: 4, why: "天台声明の根本道場" },
  ],
  compare: [
    {
      id: "hosenin",
      text: "宝泉院は勝林院の子院（関係のある小さな寺）です（るるぶ&more.）。",
    },
    {
      id: "raigoin",
      text: "とっておきの京都によると、のちに来迎院がつくられ、勝林院と来迎院で声明を伝えてきました。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "本尊の阿弥陀如来は、何とよばれる？",
      choices: [
        "証拠の阿弥陀",
        "見返り阿弥陀",
        "おかめの阿弥陀",
        "ねむりの阿弥陀",
      ],
      answer: 0,
      reveal: "「証拠の阿弥陀」です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "大原問答で招かれた、浄土宗の祖はだれ？",
      choices: ["法然", "親鸞", "日蓮", "道元"],
      answer: 0,
      reveal: "法然です。",
    },
    {
      id: "m3",
      kind: "find",
      task: "本堂の屋根は何でふかれている？",
      choices: ["杮（木の板）", "瓦", "銅板", "わら"],
      answer: 0,
      reveal: "杮葺（木の薄い板）です（とっておきの京都）。",
    },
  ],
  quiz: [
    {
      q: "勝林院を開いたのはだれですか。",
      a: "寂源",
      why: "1013年（長和2）（京都観光Naviの駒札、とっておきの京都）。",
    },
    {
      q: "大原問答が行われたのは何年ですか。",
      a: "1186年（文治2）",
      why: "京都観光Naviの駒札、るるぶ&more.による。",
    },
    {
      q: "勝林院の山号は何ですか。",
      a: "魚山",
      why: "京都観光Naviの駒札による。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「勝林院」（駒札）",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=133",
    },
    {
      label: "とっておきの京都「勝林院の紅葉」",
      url: "https://totteoki.kyoto.travel/43407/",
    },
    {
      label: "るるぶ&more.「勝林院」",
      url: "https://rurubu.jp/andmore/spot/80026230",
    },
    {
      label: "るるぶ&more.「大原の歴史スポット半日さんぽプラン」",
      url: "https://rurubu.jp/andmore/article/14682",
    },
  ],
  checkedAt: "2026-12-05",
};
