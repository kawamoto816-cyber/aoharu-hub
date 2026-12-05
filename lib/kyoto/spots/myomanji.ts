import type { KyotoSpot } from "../types";

// 妙満寺（京都市左京区岩倉幡枝町91）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「妙満寺」、きょうと修学旅行ナビ「妙満寺」、るるぶ&more.「妙満寺」、
// じゃらんnet「総本山妙満寺」（編集部の説明）で確かめた（2026-12-05）。クチコミは使わない。
// 本尊は資料にないので書かない。鐘は「ゆかりの鐘」とだけ書き、物語の中身は書かない。料金・時間は書かない。

export const MYOMANJI: KyotoSpot = {
  id: "myomanji",
  kind: "tera",
  name: "妙満寺",
  reading: "みょうまんじ",
  hitokoto:
    "岩倉にある顕本法華宗の総本山。比叡山を借景にした「雪の庭」と、インドの大塔をまねた仏舎利大塔で知られる。1968年に寺町二条から今の場所に移った。",
  data: [
    [
      "始まり",
      "1389年（康応元）、日什が六条坊門室町（今の烏丸五条あたり）に開く",
    ],
    ["宗派", "顕本法華宗（総本山）"],
    ["今の場所へ", "1968年（昭和43）、寺町二条から"],
    ["場所", "京都市左京区岩倉幡枝町91"],
  ],
  image: {
    src: "/media/kyoto/myomanji.jpg",
    width: 1280,
    height: 829,
    alt: "石だたみの先の本堂と、左にそびえる塔",
    credit: {
      via: "Wikimedia Commons",
      author: "Atelier Verde",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Myomanji_Temple140524NI4.JPG",
    },
  },
  official: {
    label: "京都観光Navi「妙満寺」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=277",
  },
  tour: [
    {
      src: "/media/kyoto/myomanji-t1.jpg",
      width: 1280,
      height: 853,
      alt: "植えこみのあいだの参道と門",
      caption: "門と参道",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:230603_Myomanji_Kyoto_Japan05s3.jpg",
      },
    },
    {
      src: "/media/kyoto/myomanji-t2.jpg",
      width: 1280,
      height: 829,
      alt: "石段の上の、大きな屋根の本堂",
      caption: "本堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Atelier Verde",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Myomanji_Temple140524NI1.JPG",
      },
    },
    {
      src: "/media/kyoto/myomanji-t3.jpg",
      width: 1280,
      height: 851,
      alt: "朱色の橋がかかる、スイレンの池",
      caption: "境内の池",
      credit: {
        via: "Wikimedia Commons",
        author: "Atelier Verde",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Myomanji_Temple140524NI2.JPG",
      },
    },
    {
      src: "/media/kyoto/myomanji-t4.jpg",
      width: 1280,
      height: 853,
      alt: "たたみの部屋から、障子のあいだに見える庭",
      caption: "部屋から見る庭",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:230603_Myomanji_Kyoto_Japan02s3.jpg",
      },
    },
  ],
  points: [
    {
      title: "雪の庭",
      body: "京都観光Naviによると、俳諧の祖・松永貞徳がつくった庭で、雪をかぶった比叡山を借景にしたながめが美しい庭です。きょうと修学旅行ナビによると、清水寺成就院の「月の庭」、北野成就院の「花の庭」（今はない）とならぶ「雪月花」の三名園といわれます。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/myomanji-p0.jpg",
        width: 1280,
        height: 853,
        alt: "縁側から見る、石組と刈りこみの庭",
        caption: "雪の庭",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:230603_Myomanji_Kyoto_Japan01s3.jpg",
        },
      },
    },
    {
      title: "仏舎利大塔",
      body: "京都観光Naviによると、インドのブッダガヤの大塔をまねてつくられ、仏舎利（お釈迦さまの遺骨）がおさめられています。",
      kata: ["tatemono"],
    },
    {
      title: "道成寺ゆかりの鐘",
      body: "京都観光Naviなどによると、展示室には、紀州の道成寺の物語で知られる「安珍清姫ゆかりの鐘」がおさめられています。きょうと修学旅行ナビによると、鐘には1359年（正平14）の年号があります。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "まちなかから岩倉へ",
      body: "京都観光Naviによると、1389年に烏丸五条あたりで始まり、たびたびの戦火で京都のまちの中を移りました。長く寺町二条にありましたが、1968年（昭和43）に岩倉の今の場所に移りました。",
    },
    {
      title: "秀吉が持ち帰った鐘",
      body: "きょうと修学旅行ナビによると、道成寺の鐘は、豊臣秀吉が紀州から京都に持ち帰り、妙満寺におさめられたと伝えられます。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "室町時代の1389年に始まる" },
    { key: "文化財", score: 3, why: "1359年の年号のある鐘" },
    { key: "歴史の舞台", score: 3, why: "京都のまちを移ってきた寺" },
    { key: "技", score: 4, why: "比叡山を借景にした雪の庭" },
    { key: "影響", score: 3, why: "顕本法華宗の総本山" },
  ],
  compare: [
    {
      id: "kiyomizudera",
      text: "清水寺成就院の「月の庭」は、妙満寺の「雪の庭」とならぶ「雪月花」の三名園のひとつとされます（きょうと修学旅行ナビ）。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "雪の庭の借景になっている山は？",
      choices: ["比叡山", "嵐山", "愛宕山", "稲荷山"],
      answer: 0,
      reveal: "比叡山です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "仏舎利大塔は、どこの国の大塔をまねている？",
      choices: ["インド", "中国", "タイ", "ネパール"],
      answer: 0,
      reveal: "インドのブッダガヤの大塔です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "雪の庭をつくったとされる人は？",
      choices: ["松永貞徳", "小堀遠州", "夢窓疎石", "千利休"],
      answer: 0,
      reveal: "俳諧の祖・松永貞徳です。",
    },
  ],
  quiz: [
    {
      q: "妙満寺を開いたのはだれですか。",
      a: "日什",
      why: "1389年（康応元）（京都観光Navi、るるぶ&more.）。",
    },
    {
      q: "妙満寺が岩倉に移ったのは何年ですか。",
      a: "1968年（昭和43）",
      why: "京都観光Navi、きょうと修学旅行ナビ、るるぶ&more.による。",
    },
    {
      q: "「雪月花」の三名園のうち、妙満寺の庭はどれですか。",
      a: "雪の庭",
      why: "きょうと修学旅行ナビによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「妙満寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=277",
    },
    {
      label: "きょうと修学旅行ナビ「妙満寺」",
      url: "https://shugakuryoko.kyoto.travel/spot/458/",
    },
    {
      label: "るるぶ&more.「妙満寺」",
      url: "https://rurubu.jp/andmore/spot/80026178",
    },
    {
      label: "じゃらんnet「総本山妙満寺」",
      url: "https://www.jalan.net/kankou/spt_guide000000185122/",
    },
  ],
  checkedAt: "2026-12-05",
};
