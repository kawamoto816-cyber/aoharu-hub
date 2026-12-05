import type { KyotoSpot } from "../types";

// 三鈷寺（京都市西京区大原野石作町1323）。西山宗の本山。善峯寺のとなりの山の中にある。
// 事実は、京都観光Navi「三鈷寺」・京都観光Navi 駒札「三鈷寺」、るるぶ&more.「三鈷寺」、
// じゃらんnet「三鈷寺」（基本情報・紹介文だけ）で確かめた（2026-12-05）。クチコミは使わない。
// 本尊は資料に書かれていないので書かない。お墓（華台廟）や戦乱のことは書かない。
// 絵馬に名前が写る写真は使わない。座標が確かめられないので geo.ts には入れない。料金・時間は書かない。

export const SANKOJI: KyotoSpot = {
  id: "sankoji",
  kind: "tera",
  name: "三鈷寺",
  reading: "さんこじ",
  hitokoto:
    "西山の山の中にある西山宗の本山。うしろの山の3つの峰が、仏具の「三鈷」に似ていることから名づけられた。京都の町を見下ろすながめで知られる。",
  data: [
    ["始まり", "1074年（承保元年）、源算上人が開いた「往生院」"],
    ["宗派", "西山宗（本山）"],
    ["学ぶ教え", "天台・真言・律・浄土の4つ（四宗兼学）"],
    ["場所", "京都市西京区大原野石作町1323"],
  ],
  image: {
    src: "/media/kyoto/sankoji.jpg",
    width: 1280,
    height: 960,
    alt: "瓦屋根の本堂と、前に立つ灯ろう",
    credit: {
      via: "Wikimedia Commons",
      author: "運動会プロテインパワー",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Sanko-ji_temple_hondo,Kyoto.jpg",
    },
  },
  official: {
    label: "京都観光Navi「三鈷寺」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=304",
  },
  tour: [
    {
      src: "/media/kyoto/sankoji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石段の上の、瓦屋根の山門",
      caption: "山門",
      credit: {
        via: "Wikimedia Commons",
        author: "運動会プロテインパワー",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Sanko-ji_temple_gate,Kyoto.jpg",
      },
    },
    {
      src: "/media/kyoto/sankoji-t2.jpg",
      width: 1280,
      height: 960,
      alt: "石だたみの道と、境内のお堂",
      caption: "境内",
      credit: {
        via: "Wikimedia Commons",
        author: "運動会プロテインパワー",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Sanko-ji_temple_inside,Kyoto.jpg",
      },
    },
  ],
  points: [
    {
      title: "三鈷に似た山",
      body: "京都観光Naviなどによると、寺のうしろの山のかたちが、仏具の「三鈷」に似ていることから、三鈷寺という名前になりました。",
      kata: ["ricchi"],
    },
    {
      title: "京都の町を見わたす",
      body: "京都観光Naviとるるぶ&more.によると、本堂の前からは京都の市内が見わたせ、京都観光Naviでは宇治や木津の方まで見えると書かれています。駒札では、客殿からのながめがよく、東山に上る月のながめは関西でいちばんといわれる、とされています。",
      kata: ["ricchi"],
    },
    {
      title: "4つの教えを学ぶ寺",
      body: "駒札とるるぶ&more.によると、天台・真言・律・浄土の4つの宗派の教えをあわせて学ぶ寺です。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "往生院から三鈷寺へ",
      body: "京都観光Naviなどによると、1074年に比叡山の源算上人が草庵を建て、「往生院」とよんだのが始まりです。のちに証空（西山上人）が念仏の道場として発展させました。",
    },
    {
      title: "西山宗として独立",
      body: "駒札によると、1951年（昭和26年）に西山宗として独立し、その総本山になりました。るるぶ&more.では「浄土宗西山派」の念仏道場と書かれています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1074年の始まり" },
    { key: "文化財", score: 2, why: "古い寺宝が多いとされる" },
    { key: "歴史の舞台", score: 4, why: "証空が念仏の道場にした" },
    { key: "技", score: 2, why: "山の中のお堂" },
    { key: "影響", score: 3, why: "西山宗の本山" },
  ],
  compare: [
    {
      id: "konzoji",
      text: "金蔵寺も西山の山の中にあり、京都の町を見わたすながめで知られます。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "三鈷寺の名前は、うしろの山が何に似ていることから？",
      choices: ["仏具の三鈷", "三重塔", "三日月", "三本の杉"],
      answer: 0,
      reveal: "仏具の「三鈷」です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "本堂の前から見下ろせるのは、どこの町？",
      choices: ["京都の市内", "大阪の海", "奈良の大仏", "琵琶湖"],
      answer: 0,
      reveal: "京都の市内です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "三鈷寺で学ぶ教えは、いくつ？",
      choices: ["4つ", "2つ", "3つ", "6つ"],
      answer: 0,
      reveal: "天台・真言・律・浄土の4つです。",
    },
  ],
  quiz: [
    {
      q: "三鈷寺のはじめの名前は何ですか。",
      a: "往生院",
      why: "京都観光Navi、駒札、るるぶ&more.による。",
    },
    {
      q: "三鈷寺を開いたのはだれですか。",
      a: "源算上人",
      why: "京都観光Navi、駒札、るるぶ&more.による。",
    },
    {
      q: "三鈷寺が西山宗として独立したのは何年ですか。",
      a: "1951年（昭和26年）",
      why: "駒札による。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「三鈷寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=304",
    },
    {
      label: "京都観光Navi 駒札「三鈷寺」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=385",
    },
    {
      label: "るるぶ&more.「三鈷寺」",
      url: "https://rurubu.jp/andmore/spot/80027388",
    },
    {
      label: "じゃらんnet「三鈷寺」",
      url: "https://www.jalan.net/kankou/spt_guide000000189868/",
    },
  ],
  checkedAt: "2026-12-05",
};
