import type { KyotoSpot } from "../types";

// 永観堂（禅林寺）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は観光庁 多言語解説文「永観律師」「みかえり阿弥陀」、GOOD LUCK TRIP（監修：永観堂）、京都観光Navi（京都市観光協会）の紅葉情報で確認（2026-12-03）。
// みかえり阿弥陀は言い伝えとして書く。仏像の写真は使わない。永観が住職になった年は資料で1072/1073と分かれるので書かない。

export const EIKANDO: KyotoSpot = {
  id: "eikando",
  kind: "tera",
  name: "永観堂",
  reading: "えいかんどう",
  formal: "禅林寺（ぜんりんじ）",
  hitokoto:
    "ふり返る姿の阿弥陀如来「みかえり阿弥陀」と、約3000本のもみじで知られる浄土宗の寺。",
  data: [
    ["宗派", "浄土宗西山禅林寺派の総本山"],
    ["はじまり", "853年、空海の弟子・真紹が真言宗の道場として開いた"],
    ["名前の由来", "寺の歴史の中心になった僧・永観律師から"],
    ["本尊", "阿弥陀如来立像（みかえり阿弥陀）"],
    ["紅葉", "約3000本。例年11月中旬〜下旬が見ごろ"],
    ["場所", "京都市左京区"],
  ],
  image: {
    src: "/media/kyoto/eikando.jpg",
    width: 1280,
    height: 853,
    alt: "永観堂の池と、色づいたもみじ",
    credit: {
      via: "Wikimedia Commons",
      author: "Martin Falbisoner",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Eikan-do_Zenrin-ji,_November_2016_-03.jpg",
    },
  },
  official: {
    label: "永観堂 公式サイト（拝観の案内はこちら）",
    url: "https://www.eikando.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/eikando-t1.jpg",
      width: 1280,
      height: 960,
      alt: "山の木々のあいだに立つ多宝塔",
      caption: "山の中腹の多宝塔",
      credit: {
        via: "Wikimedia Commons",
        author: "Zairon",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kyoto_Eikan-do_Zenrin-ji_Pagode_1.jpg",
      },
    },
    {
      src: "/media/kyoto/eikando-t2.jpg",
      width: 1280,
      height: 853,
      alt: "雲のあいだから光がさす空と、遠くに広がる京都の町",
      caption: "多宝塔から見た京都の町",
      credit: {
        via: "Wikimedia Commons",
        author: "KimonBerlin",
        license: "CC BY-SA 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kyoto_from_Eikan-do_pagoda_(2639560683).jpg",
      },
    },
    {
      src: "/media/kyoto/eikando-t3.jpg",
      width: 1280,
      height: 899,
      alt: "若葉のもみじにかこまれた、白いかべの建物",
      caption: "入口のあたり",
      credit: {
        via: "Wikimedia Commons",
        author: "Zairon",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Kyoto_Eikan-do_Zenrin-ji_Eingangsbereich_2.jpg",
      },
    },
  ],
  points: [
    {
      title: "ふり返る阿弥陀",
      body: "本尊の阿弥陀如来は、顔を斜め後ろに向けて立つ珍しい姿で、「みかえり阿弥陀」とよばれます。現地では、顔がどちらを向いているかを確かめてみましょう。",
      kata: ["butsuzo"],
    },
    {
      title: "もみじの永観堂",
      body: "境内には約3000本のオオモミジやイロハモミジがあり、「モミジの永観堂」ともよばれます。境内の中心の放生池のまわりにももみじが植えられ、水面に紅葉が映ります。山の中腹には多宝塔があります。",
      kata: ["niwa", "ricchi"],
    },
    {
      title: "国宝の山越阿弥陀図",
      body: "寺には国宝「山越阿弥陀図」など多くの寺宝が伝わり、毎年11月に寺宝展が開かれます。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "1082年の夜明け前",
      body: "1082年2月15日の夜明け前、永観が阿弥陀堂で、ふり返る阿弥陀如来の姿を見たと伝えられます。これが「みかえり阿弥陀」の言い伝えです。",
    },
    {
      title: "1日6万回の念仏",
      body: "永観律師（1033〜1111年）は10歳でこの寺に入り、のちに寺の中心人物になりました。1日に6万回の念仏を唱えたといわれます。",
    },
    {
      title: "東大寺から来た像",
      body: "言い伝えでは、像はもと奈良の東大寺にあり、白河天皇から永観に贈られました。東大寺の僧が返してほしいと求めても、像は永観の背中から離れなかったといいます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "853年に開かれた" },
    { key: "文化財", score: 4, why: "国宝の山越阿弥陀図など" },
    { key: "歴史の舞台", score: 3, why: "永観律師と念仏の広まり" },
    { key: "技", score: 4, why: "ふり返る姿の阿弥陀如来" },
    { key: "影響", score: 4, why: "浄土宗西山禅林寺派の総本山" },
  ],
  compare: [
    {
      id: "nanzenji",
      text: "臨済宗の南禅寺と、浄土宗の永観堂。どちらも左京区の寺です。宗派のちがう寺の、お堂と庭のちがいを比べましょう。",
    },
    {
      id: "tofukuji",
      text: "東福寺も永観堂も紅葉で知られます。谷を橋から見下ろす東福寺と、池のまわりの永観堂。紅葉の見せ方を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "本尊の阿弥陀如来の前に立とう。顔はどちらを向いている？",
      choices: ["正面", "斜め後ろ", "真上", "真下"],
      answer: 1,
      reveal: "斜め後ろ。ふり返る姿から「みかえり阿弥陀」とよばれます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。永観堂の正式な名前は？",
      choices: ["禅林寺", "南禅寺", "法然院", "知恩院"],
      answer: 0,
      reveal: "禅林寺。永観律師の名前から「永観堂」とよばれます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "境内のもみじは、およそ何本？",
      choices: ["約300本", "約1000本", "約3000本", "約1万本"],
      answer: 2,
      reveal: "約3000本。「モミジの永観堂」ともよばれます。",
    },
  ],
  quiz: [
    {
      q: "永観堂の本尊の阿弥陀如来は、どんな姿をしていますか。",
      a: "顔を斜め後ろに向けて、ふり返っている",
      why: "「みかえり阿弥陀」とよばれる。",
    },
    {
      q: "永観律師は、1日に何回の念仏を唱えたといわれますか。",
      a: "6万回",
      why: "永観は念仏を広めた僧で、寺の名前のもとになった。",
    },
    {
      q: "永観堂の正式な名前は何ですか。",
      a: "禅林寺",
      why: "「永観堂」は、永観律師にちなむよび名。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「永観律師」",
      url: "https://www.mlit.go.jp/tagengo-db/R1-01623.html",
    },
    {
      label: "観光庁 多言語解説文データベース「みかえり阿弥陀」",
      url: "https://www.mlit.go.jp/tagengo-db/R1-01622.html",
    },
    {
      label: "GOOD LUCK TRIP「永観堂（禅林寺）」（監修：永観堂）",
      url: "https://www.gltjp.com/ja/directory/item/14163/",
    },
    {
      label: "京都観光Navi（京都市観光協会）紅葉情報「永観堂」",
      url: "https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1192",
    },
  ],
  checkedAt: "2026-12-03",
};
