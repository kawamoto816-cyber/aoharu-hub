import type { KyotoSpot } from "../types";

// 廬山寺（廬山天台講寺。京都市上京区寺町通広小路上ル北之辺町397）。紫式部の邸宅跡とされる寺。
// 事実は、京都観光Navi「廬山天台講寺（廬山寺）」、ニッポン旅マガジン「廬山寺」、るるぶ&more.の記事（2024年更新）、
// きょうと修学旅行ナビ「廬山寺」、京都観光Naviぷらす「紫式部ゆかりの地」（廬山寺の部分だけ）で確かめた（2026-12-06）。クチコミは使わない。
// 桔梗の咲く時期は資料ごとにちがうので「夏」とだけ書く。本堂の中は撮影禁止（るるぶ&more.）なので、ミッションで堂内を撮らせない。
// 1965年に作られた源氏庭は新しい作品なので、庭の写真は使わない。焼き討ち・戦乱・節分の鬼の様子は書かない。料金・時間は書かない。

export const ROZANJI: KyotoSpot = {
  id: "rozanji",
  kind: "tera",
  name: "廬山寺",
  reading: "ろざんじ",
  hitokoto:
    "京都御所の東、寺町通にある天台圓浄宗の寺。紫式部の邸宅跡とされ、『源氏物語』を書いた場所ともいわれる。夏には源氏庭に桔梗が咲く。",
  data: [
    [
      "始まり",
      "938年（天慶元年）、元三大師良源が船岡山の南に開いた（京都観光Navi・ぷらす）",
    ],
    ["宗派", "天台圓浄宗の大本山（正しくは廬山天台講寺）"],
    ["場所", "京都市上京区寺町通広小路上ル北之辺町397"],
  ],
  image: {
    src: "/media/kyoto/rozanji.jpg",
    width: 1280,
    height: 960,
    alt: "石だたみの参道の先に建つ、瓦屋根の本堂",
    credit: {
      via: "Wikimedia Commons",
      author: "Brakeet",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Rozan-ji_main_hall_001.jpg",
    },
  },
  official: {
    label: "京都観光Navi「廬山天台講寺（廬山寺）」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=494",
  },
  points: [
    {
      title: "紫式部の邸宅跡",
      body: "ここは紫式部の曾祖父・藤原兼輔が建てた屋敷「堤第」の跡とされます（るるぶ&more.・旅マガジン）。紫式部はここに住み、『源氏物語』を書いたといわれます（きょうと修学旅行ナビ・ぷらす）。境内には「紫式部邸宅址」の石碑があります。",
      kata: ["ricchi"],
    },
    {
      title: "桔梗の咲く源氏庭",
      body: "源氏庭は、白い砂と苔の平らな庭です（京都観光Navi・旅マガジン）。夏には1500〜2000本の桔梗が咲きます（京都観光Navi）。『源氏物語』に出てくる「朝顔」は桔梗のこととされています（旅マガジン）。",
      kata: ["niwa"],
    },
    {
      title: "御所の建物を移した本堂",
      body: "るるぶ&more.によると、本堂（御仏殿）は、1794年（寛政6年）に光格天皇が仙洞御所の一部を移して建てたものです。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "船岡山から寺町へ",
      body: "938年、比叡山の元三大師良源が、船岡山の南に開いたのが始まりです（京都観光Navi・ぷらす）。天正年間（1573〜1593年）に、豊臣秀吉の寺町づくりで今の場所に移りました（旅マガジン・るるぶ&more.・ぷらす）。",
    },
    {
      title: "邸宅跡がわかったのは1965年",
      body: "るるぶ&more.によると、考古学者の角田文衛博士の考証によって、ここが紫式部の邸宅跡とされ、1965年（昭和40年）に記念の碑が建てられました。源氏庭も同じ年に作られています（旅マガジン）。",
    },
    {
      title: "国宝の「遺告」",
      body: "京都観光Naviによると、元三大師（慈恵大師）が自分で書いた「慈恵大師自筆遺告」（972年）は国宝です。今は東京の博物館にあずけられています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "938年の始まり" },
    { key: "文化財", score: 4, why: "国宝の慈恵大師自筆遺告と重要文化財" },
    { key: "歴史の舞台", score: 5, why: "紫式部の邸宅跡とされる" },
    { key: "技", score: 3, why: "仙洞御所を移した本堂" },
    { key: "影響", score: 4, why: "『源氏物語』を書いた場所ともいわれる" },
  ],
  compare: [
    {
      id: "nashinoki",
      text: "梨木神社も寺町通の、京都御所のすぐ東にあります。どちらも御所のまわりの歴史を感じられる場所です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "源氏庭に夏に咲く花は？",
      choices: ["桔梗", "あじさい", "ひまわり", "菖蒲"],
      answer: 0,
      reveal:
        "桔梗です（京都観光Navi）。『源氏物語』の「朝顔」は桔梗のことといわれます（旅マガジン）。",
    },
    {
      id: "m2",
      kind: "find",
      task: "境内の石碑に書かれているのは、だれの邸宅の跡？",
      choices: ["紫式部", "清少納言", "小野小町", "和泉式部"],
      answer: 0,
      reveal:
        "紫式部です。「紫式部邸宅址」の石碑があります（きょうと修学旅行ナビ）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "廬山寺を開いたのはだれ？",
      choices: ["元三大師良源", "最澄", "空海", "法然"],
      answer: 0,
      reveal: "元三大師良源です（京都観光Navi）。",
    },
  ],
  quiz: [
    {
      q: "廬山寺は、だれの邸宅跡とされていますか。",
      a: "紫式部",
      why: "京都観光Navi、きょうと修学旅行ナビ、ぷらすによる。",
    },
    {
      q: "源氏庭に咲く花は何ですか。",
      a: "桔梗",
      why: "京都観光Navi、旅マガジンによる。",
    },
    {
      q: "紫式部の邸宅跡を記念する碑が建てられたのは何年ですか。",
      a: "1965年（昭和40年）",
      why: "るるぶ&more.による。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「廬山天台講寺（廬山寺）」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=494",
    },
    {
      label: "ニッポン旅マガジン「廬山寺」",
      url: "https://tabi-mag.jp/ky0054/",
    },
    {
      label:
        "るるぶ&more.「【京都】廬山寺｜紫式部ゆかりの地で『源氏物語』の世界に触れる」",
      url: "https://rurubu.jp/andmore/article/20944",
    },
    {
      label: "きょうと修学旅行ナビ「廬山寺」",
      url: "https://shugakuryoko.kyoto.travel/spot/454/",
    },
    {
      label: "京都観光Naviぷらす「紫式部ゆかりの地を巡ろう！in京都」",
      url: "https://plus.kyoto.travel/entry/murasakishikibu",
    },
  ],
  checkedAt: "2026-12-06",
};
