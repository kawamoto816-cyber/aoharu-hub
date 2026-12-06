import type { KyotoSpot } from "../types";

// 清浄華院（京都市上京区寺町通広小路上ル北ノ辺町395）。浄土宗の大本山の一つ。
// 事実は、京都観光Navi「浄土宗 大本山 清浄華院」・京都観光Navi 駒札「清浄華院」で確かめた（2026-12-06）。クチコミは使わない。
// 浄土宗の寺になったいきさつ、場所を移したかどうかは、2つのページで書き方がちがうので、出典名をつけて書く。
// 墓地のこと、幕末の話は書かない。料金・時間は書かない。大殿の写真に写っている人はぼかした。

export const SHOJOKEIN: KyotoSpot = {
  id: "shojokein",
  kind: "tera",
  name: "清浄華院",
  reading: "しょうじょうけいん",
  hitokoto:
    "京都御所の東、寺町通にある浄土宗の大本山の一つ。860年、清和天皇の願いで御所の中につくられた仏道の道場が始まりとされる。",
  data: [
    [
      "始まり",
      "860年（貞観2年）、清和天皇の願いで御所の中の道場として（京都観光Navi・駒札）",
    ],
    ["宗派", "浄土宗（大本山）"],
    ["本尊", "法然上人（駒札）"],
    ["場所", "京都市上京区寺町通広小路上ル北ノ辺町395"],
  ],
  image: {
    src: "/media/kyoto/shojokein.jpg",
    width: 1280,
    height: 855,
    alt: "松の木の向こうに建つ、大きな屋根の大殿",
    credit: {
      via: "Wikimedia Commons",
      author: "PlusMinus",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Shojokein_daiden.jpg",
    },
  },
  official: {
    label: "京都観光Navi 駒札「清浄華院」",
    url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=73",
  },
  tour: [
    {
      src: "/media/kyoto/shojokein-t1.jpg",
      width: 1280,
      height: 960,
      alt: "「華水」の額がかかった手水舎",
      caption: "手水舎",
      credit: {
        via: "Wikimedia Commons",
        author: "Brakeet",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Sh%C5%8Dj%C5%8Dkein_Kyoto_005.jpg",
      },
    },
    {
      src: "/media/kyoto/shojokein-t2.jpg",
      width: 1280,
      height: 960,
      alt: "石灯籠がならぶ前庭と、瓦屋根のお堂",
      caption: "境内のお堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Brakeet",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Sh%C5%8Dj%C5%8Dkein_Kyoto_007.jpg",
      },
    },
  ],
  points: [
    {
      title: "国宝の阿弥陀三尊像",
      body: "京都観光Naviによると、寺宝として、普悦がえがいた国宝「阿弥陀三尊像」があります。",
      kata: ["sakuhin"],
      image: {
        src: "/media/kyoto/shojokein-p1.jpg",
        width: 518,
        height: 447,
        alt: "3幅の掛け軸にえがかれた、阿弥陀如来と2体の菩薩",
        caption: "阿弥陀三尊像（普悦筆）",
        credit: {
          via: "Wikimedia Commons",
          author: "普悦",
          license: "パブリックドメイン",
          source:
            "https://commons.wikimedia.org/wiki/File:Amida_Trinity_by_Fuetsu.jpg",
        },
      },
    },
    {
      title: "重要文化財の絵巻",
      body: "「泣不動縁起」の絵巻は重要文化財で、室町時代のはじめのものです（京都観光Navi・駒札）。",
      kata: ["sakuhin"],
    },
    {
      title: "法成寺の礎石",
      body: "京都観光Naviによると、境内には、藤原道長が建てた「法成寺」の跡と考えられる場所から出た礎石がおかれています。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "御所の中の道場から",
      body: "860年、清和天皇の願いで、御所の中の仏道の道場として始まりました（京都観光Navi・駒札）。京都観光Naviでは、慈覚大師円仁が開いたとされています。",
    },
    {
      title: "浄土宗の寺へ",
      body: "京都観光Naviでは、後白河・高倉・後鳥羽の3人の天皇が信仰した法然が、この道場をもらって浄土宗の寺に改めたとされています。駒札では、後白河法皇が戒を受けるときにここを宿にしたことから、浄土宗に変わったと伝えています。",
    },
    {
      title: "明治の終わりに建てなおされた",
      body: "駒札によると、何度も火事にあい、今の建物は1911年（明治44年）に建てなおされたものです。駒札では、1585年（天正13年）に豊臣秀吉によって今の場所に移されたとされています。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "860年の始まり" },
    { key: "文化財", score: 5, why: "国宝の阿弥陀三尊像と重要文化財の絵巻" },
    { key: "歴史の舞台", score: 4, why: "御所の中の道場が始まり" },
    { key: "技", score: 3, why: "大きな屋根の大殿" },
    { key: "影響", score: 4, why: "浄土宗の大本山の一つ" },
  ],
  compare: [
    {
      id: "rozanji",
      text: "廬山寺も、同じ寺町通の御所の東にある寺です。2つの寺をあわせて歩けます。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "手水舎の額に書かれている2文字は？",
      choices: ["華水", "清水", "浄水", "花水"],
      answer: 0,
      reveal: "「華水」です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "清浄華院の始まりを願った天皇は？",
      choices: ["清和天皇", "桓武天皇", "嵯峨天皇", "後白河天皇"],
      answer: 0,
      reveal: "清和天皇です（京都観光Navi・駒札）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "清浄華院の宗派は？",
      choices: ["浄土宗", "天台宗", "真言宗", "臨済宗"],
      answer: 0,
      reveal: "浄土宗です。大本山の一つです（京都観光Navi・駒札）。",
    },
  ],
  quiz: [
    {
      q: "清浄華院が始まったのは何年ですか。",
      a: "860年（貞観2年）",
      why: "京都観光Navi、駒札による。",
    },
    {
      q: "清浄華院にある国宝の絵は何ですか。",
      a: "阿弥陀三尊像（普悦筆）",
      why: "京都観光Naviによる。",
    },
    {
      q: "今の建物が建てなおされたのは何年ですか。",
      a: "1911年（明治44年）",
      why: "駒札による。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「浄土宗 大本山 清浄華院」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=325",
    },
    {
      label: "京都観光Navi 駒札「清浄華院」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=73",
    },
  ],
  checkedAt: "2026-12-06",
};
