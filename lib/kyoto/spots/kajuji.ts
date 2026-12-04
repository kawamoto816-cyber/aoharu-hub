import type { KyotoSpot } from "../types";

// 勧修寺（京都市山科区）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は るるぶ&more.（基本情報・紅葉）、ウォーカープラス紅葉情報（2026年10月時点）で確認（2026-12-03）。
// 寺の公式サイトは今回の資料で確かめられなかったので、official は るるぶ の紹介にする。灯籠の寄進者は「という」で書く。

export const KAJUJI: KyotoSpot = {
  id: "kajuji",
  kind: "tera",
  name: "勧修寺",
  reading: "かじゅうじ",
  hitokoto:
    "醍醐天皇が母をとむらうために開いた、真言宗山階派の大本山。氷室池の庭と、樹齢約750年のハイビャクシンが広がる。",
  data: [
    ["宗派", "真言宗山階派の大本山"],
    ["はじまり", "900年（昌泰3年）、醍醐天皇が母・胤子の供養のために開いた"],
    ["寺のかたち", "天皇家や藤原家の帰依を受けた門跡寺院"],
    ["書院", "江戸時代はじめの建物。重要文化財"],
    ["庭", "氷室池を中心にした池の庭"],
    ["場所", "京都市山科区"],
  ],
  image: {
    src: "/media/kyoto/kajuji.jpg",
    width: 1280,
    height: 960,
    alt: "勧修寺の池。水面一面に葉が広がり、花がさく",
    credit: {
      via: "Wikimedia Commons",
      author: "KATSURA Roen",
      license: "CC BY 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Kaju-ji_02.jpg",
    },
  },
  official: {
    label: "勧修寺の紹介（るるぶ&more.）",
    url: "https://rurubu.jp/andmore/spot/80027361/",
  },
  tour: [
    {
      src: "/media/kyoto/kajuji-t1.jpg",
      width: 1280,
      height: 852,
      alt: "広い庭のおくに立つ、瓦屋根の横に長い建物",
      caption: "境内の建物",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:101229_Kaju-ji_Kyoto_Japan03s3.jpg",
      },
    },
    {
      src: "/media/kyoto/kajuji-t2.jpg",
      width: 1280,
      height: 852,
      alt: "そり返った屋根の門と、白いかべの建物",
      caption: "境内の門",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:101229_Kaju-ji_Kyoto_Japan13s3.jpg",
      },
    },
    {
      src: "/media/kyoto/kajuji-t3.jpg",
      width: 1280,
      height: 852,
      alt: "竹林を背にした、かやぶき屋根の建物",
      caption: "かやぶき屋根の建物",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:101229_Kaju-ji_Kyoto_Japan07s3.jpg",
      },
    },
  ],
  points: [
    {
      title: "氷で占った池",
      body: "庭の中心の氷室池は、平安時代、池に張る氷の厚さで、その年の作物のでき具合を占ったと伝わります。いまはスイレンや花菖蒲がさき、水鳥も見られます。",
      kata: ["niwa", "kurashi"],
    },
    {
      title: "背の低い勧修寺型灯籠",
      body: "前庭には、背が低く大きな笠をのせた「勧修寺型」の灯籠があります。水戸光圀が寄進したものだといいます。そのまわりに、樹齢約750年と推定されるハイビャクシンが広がっています。",
      kata: ["niwa", "sakuhin"],
    },
    {
      title: "学校だった宸殿",
      body: "境内の宸殿は、明治時代には勧修小学校の校舎として使われていました。寺の建物が、地域の学びの場にもなっていたのです。",
      kata: ["tatemono", "kurashi"],
    },
  ],
  stories: [
    {
      title: "母のための寺",
      body: "勧修寺は、醍醐天皇が母の胤子をとむらうために開いた寺です。そのあとも天皇家や藤原家に大切にされ、門跡寺院として栄えました。",
    },
    {
      title: "秋の観音堂",
      body: "秋は観音堂のあたりで、赤や黄色の落ち葉と、緑の杉苔の取り合わせが見られます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "900年に開かれた" },
    { key: "文化財", score: 3, why: "書院が重要文化財" },
    { key: "歴史の舞台", score: 4, why: "醍醐天皇と藤原家の寺" },
    { key: "技", score: 3, why: "勧修寺型灯籠と氷室池の庭" },
    { key: "影響", score: 3, why: "真言宗山階派の大本山" },
  ],
  compare: [
    {
      id: "daigoji",
      text: "醍醐寺は醍醐天皇ゆかりの寺、勧修寺は醍醐天皇が母のために開いた寺。同じ天皇とつながる2つの寺を比べましょう。",
    },
    {
      id: "bishamondo",
      text: "毘沙門堂と勧修寺は、どちらも山科の門跡寺院。庭と建物のちがいを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "前庭で「勧修寺型」の灯籠を見つけよう。どんな形？",
      choices: [
        "背が低く、笠が大きい",
        "背が高く、細い",
        "丸い玉の形",
        "屋根が2つある",
      ],
      answer: 0,
      reveal:
        "背が低く、大きな笠をのせた形。水戸光圀が寄進したものだといいます。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。平安時代、氷室池の氷の厚さで占ったものは？",
      choices: [
        "その年の作物のでき具合",
        "戦いの勝ち負け",
        "天皇の寿命",
        "雨の量",
      ],
      answer: 0,
      reveal: "その年の作物のでき具合。いまはスイレンや花菖蒲がさきます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "明治時代、宸殿は何に使われていた？",
      choices: ["小学校の校舎", "病院", "役場", "倉庫"],
      answer: 0,
      reveal:
        "勧修小学校の校舎。寺の建物が、地域の学びの場にもなっていました。",
    },
  ],
  quiz: [
    {
      q: "平安時代、氷室池の氷の厚さで何を占いましたか。",
      a: "その年の作物のでき具合",
      why: "いまはスイレンや花菖蒲が見られる池。",
    },
    {
      q: "「勧修寺型」の灯籠を寄進したといわれる人はだれですか。",
      a: "水戸光圀",
      why: "背が低く、大きな笠をのせた形。",
    },
    {
      q: "明治時代、勧修寺の宸殿は何に使われていましたか。",
      a: "小学校の校舎（勧修小学校）",
      why: "寺の建物が地域の学校になっていた。",
    },
  ],
  sources: [
    {
      label: "るるぶ&more.「勧修寺」",
      url: "https://rurubu.jp/andmore/spot/80027361/",
    },
    {
      label: "るるぶ&more.「勧修寺」紅葉",
      url: "https://rurubu.jp/andmore/spot/80027361/koyo",
    },
    {
      label: "ウォーカープラス紅葉情報「勧修寺」",
      url: "https://koyo.walkerplus.com/detail/ar0726e446329/",
    },
  ],
  checkedAt: "2026-12-03",
};
