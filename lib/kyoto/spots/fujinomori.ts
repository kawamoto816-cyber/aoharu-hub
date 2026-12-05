import type { KyotoSpot } from "../types";

// 藤森神社（京都市伏見区深草鳥居崎町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 公式サイトは読めなかったので、京都観光Navi（藤森祭 2026年・まち歩き 2025年）、京都府（緑陰講座 2026年）、nippon.com（2025年）で確かめた（2026-12-05）。
// まつる神の名前・文化財の指定・あじさい苑・不二の水は、読んだ資料にないので書かない。
// 始まりの「203年、神功皇后」は nippon.com だけなので出典名をつける。「菖蒲の節句発祥」は京都観光Navi「端午の節句発祥の地」の言い方で書く。
// 入口のリンクは、京都観光Navi の藤森祭のページにする。

export const FUJINOMORI: KyotoSpot = {
  id: "fujinomori",
  kind: "jinja",
  name: "藤森神社",
  reading: "ふじのもりじんじゃ",
  hitokoto:
    "伏見の深草にある、勝運と馬の神社。端午の節句の発祥の地とされ、5月5日の藤森祭では、走る馬の上で逆立ちなどの技を見せる「駈馬神事」が行われる。",
  data: [
    ["ご利益", "勝運と馬の神"],
    ["始まり", "平安京ができる前からある古い神社"],
    ["藤森祭", "5月5日（神輿巡行・武者行列・駈馬神事）"],
    ["場所", "京都市伏見区深草鳥居崎町"],
  ],
  image: {
    src: "/media/kyoto/fujinomori.jpg",
    width: 1280,
    height: 960,
    alt: "灯籠のならぶ参道の先の、本殿と拝殿",
    credit: {
      via: "Wikimedia Commons",
      author: "Naokijp",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Fujimori-jinja_Main_Sanctuary_002.jpg",
    },
  },
  official: {
    label: "京都観光Navi「藤森祭【藤森神社】」",
    url: "https://ja.kyoto.travel/event/single.php?event_id=4733",
  },
  tour: [
    {
      src: "/media/kyoto/fujinomori-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石の鳥居と、こま犬、社名の石柱",
      caption: "西門の鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "L26",
        license: "CC BY 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Fujinomori_Shrine_westgate.jpg",
      },
    },
    {
      src: "/media/kyoto/fujinomori-t2.jpg",
      width: 1280,
      height: 960,
      alt: "反りのある屋根の、横に長い拝殿",
      caption: "拝殿",
      credit: {
        via: "Wikimedia Commons",
        author: "L26",
        license: "CC BY 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Fujinomori_Shrine_haiden.jpg",
      },
    },
  ],
  points: [
    {
      title: "駈馬神事",
      body: "藤森祭の5月5日、参道の馬場を馬が駆けぬけるなかで、乗り手が馬の上で逆立ちをしたり、馬の胴にかくれたりする技を見せます。戦の場での馬術を再現したものとされます。nippon.com によると、平安時代から奉納され、当時の出陣式を再現しているとされます。",
      kata: ["kurashi"],
    },
    {
      title: "端午の節句の発祥の地",
      body: "京都観光Naviは、藤森神社を「端午の節句発祥の地」と紹介しています。nippon.com によると、藤森祭の武者行列が五月人形の由来とされ、「菖蒲」が「勝負」「尚武」に通じることから、勝負の神としてもお参りされます。",
      kata: ["kurashi"],
    },
    {
      title: "旗塚",
      body: "境内の「旗塚」は、nippon.com によると、神功皇后が軍旗を立ててまつりを行ったとされる場所です。",
      kata: ["ricchi"],
      image: {
        src: "/media/kyoto/fujinomori-p2.jpg",
        width: 1280,
        height: 960,
        alt: "しめなわをまいた石と、それをおおう屋根",
        caption: "旗塚",
        credit: {
          via: "Wikimedia Commons",
          author: "Naokijp",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Fujimori-jinja_Hta_Monument_001.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "勝ち馬の神さま",
      body: "nippon.com によると、京都競馬場では1982年から「藤森ステークス」が開かれています。1987年にこのレースで勝った馬の馬主がお参りし、その馬が次の年に天皇賞（春・秋）に勝ったことから、「勝ち馬の神社」として知られるようになりました。",
    },
    {
      title: "古い始まり",
      body: "藤森神社は、平安京ができる前からある古い神社です。nippon.com によると、203年に神功皇后がまつったのが始まりとされ、平安京にうつった桓武天皇が、都の南を守る神としました。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "平安京ができる前からある" },
    { key: "文化財", score: 2, why: "指定文化財は資料で確かめられなかった" },
    { key: "歴史の舞台", score: 4, why: "端午の節句の発祥の地とされる" },
    { key: "技", score: 4, why: "馬の上で逆立ちをする駈馬神事" },
    {
      key: "影響",
      score: 4,
      why: "勝運と馬の神として、競馬の関係者もお参りする",
    },
  ],
  compare: [
    {
      id: "gokonomiya",
      text: "御香宮神社も伏見にある神社です。同じ伏見の2つの神社の、祭りやご利益を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "藤森祭で、走る馬の上で逆立ちなどの技を見せる神事は何？",
      choices: ["駈馬神事", "流鏑馬", "競馬", "やぶさめ踊り"],
      answer: 0,
      reveal: "駈馬神事。参道の馬場で行われます。",
    },
    {
      id: "m2",
      kind: "find",
      task: "神功皇后が軍旗を立てたとされる場所をさがそう。何とよばれる？",
      choices: ["旗塚", "馬塚", "鎧塚", "弓塚"],
      answer: 0,
      reveal: "旗塚。境内にあります。",
    },
    {
      id: "m3",
      kind: "read",
      task: "藤森神社は、何の節句の発祥の地とされる？",
      choices: ["端午の節句", "桃の節句", "七夕", "重陽の節句"],
      answer: 0,
      reveal: "端午の節句（5月5日）。",
    },
  ],
  quiz: [
    {
      q: "藤森祭は、毎年何月何日に行われますか。",
      a: "5月5日",
      why: "神輿巡行や武者行列、駈馬神事がある。",
    },
    {
      q: "藤森神社は、何の神社として知られていますか。",
      a: "勝運と馬の神社",
      why: "競馬の関係者もお参りする。",
    },
    {
      q: "藤森神社は、どの節句の発祥の地とされていますか。",
      a: "端午の節句",
      why: "藤森祭の武者行列が五月人形の由来とされる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「藤森祭【藤森神社】」（2026年）",
      url: "https://ja.kyoto.travel/event/single.php?event_id=4733",
    },
    {
      label: "京都観光Navi「駈馬神事が行われる藤森神社…」（2025年）",
      url: "https://ja.kyoto.travel/event/single.php?event_id=11811",
    },
    {
      label: "京都府「緑陰講座『藤森神社』を開催しました」（2026年）",
      url: "https://www.pref.kyoto.jp/furusatokifu/20260307_ryokuin_fujinomorijinja.html",
    },
    {
      label: "nippon.com「勝利と成功へ導く『馬の神社』5選」（2025年）",
      url: "https://www.nippon.com/ja/articles/-/7825",
    },
  ],
  checkedAt: "2026-12-05",
};
