import type { KyotoSpot } from "../types";

// 妙顕寺（妙顯寺。京都市上京区妙顕寺前町514）。京都で最初の日蓮宗の寺。
// 事実は、京都観光Navi「大本山 妙顯寺（妙顕寺）」・京都観光Navi 駒札「妙顕寺」、
// 京都観光Navi「春の特別公開・ライトアップ【妙顕寺】」（歴史と庭の部分だけ）で確かめた（2026-12-06）。クチコミは使わない。
// 火事・城のことは短くだけ書く。墓のことは書かない。料金・時間は書かない。

export const MYOKENJI: KyotoSpot = {
  id: "myokenji",
  kind: "tera",
  name: "妙顕寺",
  reading: "みょうけんじ",
  hitokoto:
    "上京区にある日蓮宗の大本山の一つ。1321年に日像が開いた、京都で最初の日蓮宗の寺。",
  data: [
    ["始まり", "1321年（元亨元年）、日像が開いた"],
    ["宗派", "日蓮宗（大本山）"],
    ["場所", "京都市上京区妙顕寺前町514"],
  ],
  image: {
    src: "/media/kyoto/myokenji.jpg",
    width: 1280,
    height: 771,
    alt: "松の木と石灯籠の向こうに建つ、大きな屋根の本堂",
    credit: {
      via: "Wikimedia Commons",
      author: "Atelier Verde",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Myoken-ji_Temple140516NI5.JPG",
    },
  },
  official: {
    label: "京都観光Navi 駒札「妙顕寺」",
    url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=95",
  },
  tour: [
    {
      src: "/media/kyoto/myokenji-t1.jpg",
      width: 1280,
      height: 844,
      alt: "新緑の木々にはさまれた山門と参道",
      caption: "山門と参道",
      credit: {
        via: "Wikimedia Commons",
        author: "Atelier Verde",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Myoken-ji_Temple140516NI2.JPG",
      },
    },
    {
      src: "/media/kyoto/myokenji-t2.jpg",
      width: 1280,
      height: 851,
      alt: "緑の木々のあいだの石だたみの参道と、その先の本堂",
      caption: "参道と本堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Atelier Verde",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Myoken-ji_Temple140516NI4.JPG",
      },
    },
    {
      src: "/media/kyoto/myokenji-t3.jpg",
      width: 1280,
      height: 795,
      alt: "緑色の屋根の三菩薩堂",
      caption: "三菩薩堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Atelier Verde",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Myoken-ji_Temple140516NI3.JPG",
      },
    },
  ],
  points: [
    {
      title: "京都で最初の日蓮宗の寺",
      body: "1321年、日像が、京都で最初の日蓮宗の道場として開きました（京都観光Navi・駒札）。日像は、日蓮の言いのこしたことを受けて、京都で教えを広めました（駒札）。",
      kata: ["kurashi"],
    },
    {
      title: "天皇がみとめた寺",
      body: "京都観光Naviによると、後醍醐天皇から、法華経を広めるみとめを受けました。駒札によると、1334年（建武元年）には、法華宗で最初の勅願寺になりました。",
      kata: ["sakuhin"],
    },
    {
      title: "光琳の絵をもとにした庭",
      body: "特別公開の案内によると、尾形光琳の作品をもとにつくられた「光琳曲水の庭」があります。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "秀吉の町づくりで今の場所へ",
      body: "駒札によると、何度も場所を移したあと、豊臣秀吉の町づくりで、五条大宮のあたりから今の場所に移されました。",
    },
    {
      title: "天保の再建",
      body: "駒札によると、1788年（天明8年）の大火で焼けたあと、1834年（天保5年）に建てなおされました。",
    },
    {
      title: "重要文化財の手紙",
      body: "駒札によると、寺の宝として、後小松天皇が書いた手紙（紙本墨書後小松天皇宸翰御消息）があり、重要文化財になっています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1321年の始まり" },
    { key: "文化財", score: 3, why: "重要文化財の後小松天皇の手紙" },
    { key: "歴史の舞台", score: 4, why: "京都で最初の日蓮宗の寺" },
    { key: "技", score: 3, why: "光琳の作品をもとにした庭" },
    { key: "影響", score: 4, why: "法華宗で最初の勅願寺" },
  ],
  compare: [
    {
      id: "myorenji",
      text: "妙蓮寺も、上京区にある法華の教えの寺です。2つの寺をくらべてみましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "本堂の前に、左右に立っている石のものは？",
      choices: ["石灯籠", "狛犬", "五重塔", "鐘"],
      answer: 0,
      reveal: "石灯籠です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "妙顕寺を開いたお坊さんは？",
      choices: ["日像", "日蓮", "法然", "親鸞"],
      answer: 0,
      reveal: "日像です（京都観光Navi・駒札）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "妙顕寺は、京都で最初の何の寺？",
      choices: ["日蓮宗", "浄土宗", "臨済宗", "天台宗"],
      answer: 0,
      reveal: "日蓮宗です（京都観光Navi・駒札）。",
    },
  ],
  quiz: [
    {
      q: "妙顕寺が開かれたのは何年ですか。",
      a: "1321年（元亨元年）",
      why: "京都観光Navi、駒札による。",
    },
    {
      q: "妙顕寺にある、尾形光琳の作品をもとにした庭の名前は何ですか。",
      a: "光琳曲水の庭",
      why: "特別公開の案内（京都観光Navi）による。",
    },
    {
      q: "妙顕寺が法華宗で最初の勅願寺になったのは何年ですか。",
      a: "1334年（建武元年）",
      why: "駒札による。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「大本山 妙顯寺（妙顕寺）」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=2535",
    },
    {
      label: "京都観光Navi 駒札「妙顕寺」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=95",
    },
    {
      label: "京都観光Navi「春の特別公開・ライトアップ【妙顕寺】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=2664",
    },
  ],
  checkedAt: "2026-12-06",
};
