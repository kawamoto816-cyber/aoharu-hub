import type { KyotoSpot } from "../types";

// 直指庵（祥鳳山直指庵。京都市右京区北嵯峨北ノ段町3）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「直指庵」・京都観光Naviの駒札「直指庵」「津崎村岡局の銅像」、
// 京都観光Navi「坂本龍馬と歩く京のまち」（直指庵の項）で確かめた（2026-12-05）。クチコミは使わない。
// 京都観光Naviには「当面の間拝観休止」とあるので、そのことを書き、現地でさがすミッションは作らない。
// 村岡局については、政治のことは書かず「近衛家の老女」「寺を再興」「子どもの教育」だけを書く。銅像の写真はのせない。料金・時間は書かない。

export const JIKISHIAN: KyotoSpot = {
  id: "jikishian",
  kind: "tera",
  name: "直指庵",
  reading: "じきしあん",
  hitokoto:
    "大覚寺のさらに奥、北嵯峨の竹林の中にある浄土宗の寺。訪れた人が思いをつづるノート「想い出草」で知られる。京都観光Naviによると、いまは当面のあいだ拝観を休止している。",
  data: [
    ["始まり", "1646年（正保3）、独照性円が草庵を結ぶ"],
    ["宗派", "浄土宗（もとは黄檗宗）"],
    ["本尊", "阿弥陀如来（京都観光Naviの駒札）"],
    ["場所", "京都市右京区北嵯峨北ノ段町3"],
  ],
  image: {
    src: "/media/kyoto/jikishian.jpg",
    width: 1024,
    height: 768,
    alt: "木々にかこまれた、葦葺の大きな屋根の本堂",
    credit: {
      via: "Wikimedia Commons",
      author: "駿遠線",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Zikishian_002.JPG",
    },
  },
  official: {
    label: "京都観光Navi「直指庵」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=306",
  },
  tour: [
    {
      src: "/media/kyoto/jikishian-t1.jpg",
      width: 1024,
      height: 768,
      alt: "白いかべと瓦屋根の門、うしろの竹林",
      caption: "山門",
      credit: {
        via: "Wikimedia Commons",
        author: "駿遠線",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source: "https://commons.wikimedia.org/wiki/File:Zikishian_001.JPG",
      },
    },
    {
      src: "/media/kyoto/jikishian-t2.jpg",
      width: 1024,
      height: 768,
      alt: "木々の中の小さな池と、説明の立札",
      caption: "境内の池",
      credit: {
        via: "Wikimedia Commons",
        author: "駿遠線",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source: "https://commons.wikimedia.org/wiki/File:Zikishian_003.JPG",
      },
    },
  ],
  points: [
    {
      title: "想い出草",
      body: "京都観光Naviによると、本堂には、訪れた人が思いのたけをつづる「想い出草」ノートが置かれています。境内には「想い出草観音像」もあります。",
      kata: ["kurashi"],
    },
    {
      title: "寺の名に「寺」がつかないわけ",
      body: "京都観光Naviによると、「直指人心」という黄檗の教えを守り、寺号をつけずに「直指庵」としました。",
      kata: ["kurashi"],
    },
    {
      title: "竹林の中の寺",
      body: "京都観光Navi「坂本龍馬と歩く京のまち」によると、大覚寺のさらに奥、北嵯峨の竹林の中にあります。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "隠元の弟子の草庵",
      body: "京都観光Naviによると、1646年（正保3）、隠元禅師の高弟・独照性円が草庵を結んだのが始まりです。京都観光Naviの駒札によると、その草庵は「没蹤庵」とよばれました。",
    },
    {
      title: "村岡局が再興",
      body: "京都観光Naviの駒札によると、幕末のころ、近衛家に仕えた老女・村岡局（津崎矩子）が再興し、浄土宗の寺になりました。局は晩年ここに住み、近くの子どもたちの教育につくしました。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "江戸時代の1646年に始まる" },
    { key: "文化財", score: 2, why: "独照禅師をまつる開山堂" },
    { key: "歴史の舞台", score: 3, why: "村岡局が再興" },
    { key: "技", score: 2, why: "葦葺の本堂" },
    { key: "影響", score: 3, why: "ノート「想い出草」で知られる" },
  ],
  compare: [
    {
      id: "daikakuji",
      text: "直指庵は、大覚寺のさらに奥にあります（京都観光Navi「坂本龍馬と歩く京のまち」）。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "本堂に置かれている、思いをつづるノートの名前は？",
      choices: ["想い出草", "旅日記", "願い帳", "こころ帳"],
      answer: 0,
      reveal: "「想い出草」です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "直指庵を開いた独照性円は、だれの高弟？",
      choices: ["隠元", "空海", "法然", "道元"],
      answer: 0,
      reveal: "隠元禅師です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "幕末に直指庵を再興したのはだれ？",
      choices: ["村岡局", "春日局", "桂昌院", "北政所"],
      answer: 0,
      reveal: "近衛家の老女・村岡局です。",
    },
  ],
  quiz: [
    {
      q: "直指庵が始まったのは何年ですか。",
      a: "1646年（正保3）",
      why: "京都観光Navi、京都観光Naviの駒札による。",
    },
    {
      q: "直指庵は、もとは何宗でしたか。",
      a: "黄檗宗",
      why: "京都観光Naviの駒札による。いまは浄土宗。",
    },
    {
      q: "直指庵の本尊は何ですか。",
      a: "阿弥陀如来",
      why: "京都観光Naviの駒札による。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「直指庵」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=306",
    },
    {
      label: "京都観光Navi「直指庵」（駒札）",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=341",
    },
    {
      label: "京都観光Navi「津崎村岡局の銅像」（駒札）",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=355",
    },
    {
      label: "京都観光Navi「坂本龍馬と歩く京のまち」広域－北",
      url: "https://ja.kyoto.travel/ryoma/area06.html",
    },
  ],
  checkedAt: "2026-12-05",
};
