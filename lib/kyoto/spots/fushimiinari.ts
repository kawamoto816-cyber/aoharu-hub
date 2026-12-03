import type { KyotoSpot } from "../types";

// 伏見稲荷大社。世界遺産「古都京都の文化財」の17か所には入っていない（人気ランキングの外）。
// 事実は伏見稲荷大社の公式サイト（英語版：歴史・ご祭神・祭礼・千本鳥居）と、国立国会図書館のコラムで確認（2026-12-03）。
// 鳥居の数は資料によってちがうため書かない。

export const FUSHIMIINARI: KyotoSpot = {
  id: "fushimiinari",
  kind: "jinja",
  name: "伏見稲荷大社",
  reading: "ふしみいなりたいしゃ",
  hitokoto:
    "全国に約3万ある稲荷神社の総本宮。朱色の鳥居が、本殿のうしろの稲荷山へ連なる。",
  data: [
    ["まつる神", "稲荷大神（本殿に五柱の神をまつる）"],
    ["はじまり", "711年、2月の最初の午の日に稲荷山にまつられたと伝わる"],
    ["全国の稲荷神社", "約3万社。伏見稲荷大社はその総本宮"],
    ["本殿", "1499年に再建。重要文化財"],
    ["稲荷山", "標高233メートル。東山三十六峰の最も南の峰の1つ"],
    ["場所", "京都市伏見区"],
  ],
  image: {
    src: "/media/kyoto/fushimiinari.jpg",
    width: 1280,
    height: 1234,
    alt: "伏見稲荷大社の朱塗りの楼門。左右に回廊がのびる",
    credit: {
      via: "Wikimedia Commons",
      author: "Jakub Hałun",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Romon,_Fushimi_Inari-taisha,_Kyoto,_20240818_1455_4572.jpg",
    },
  },
  official: {
    label: "伏見稲荷大社 公式サイト（参拝の案内はこちら）",
    url: "https://inari.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/fushimiinari-t1.jpg",
      width: 1280,
      height: 1234,
      alt: "朱色の2階建ての楼門",
      caption: "楼門",
      credit: {
        via: "Wikimedia Commons",
        author: "Jakub Hałun",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Romon,_Fushimi_Inari-taisha,_Kyoto,_20240818_1455_4572.jpg",
      },
    },
    {
      src: "/media/kyoto/fushimiinari-t2.jpg",
      width: 1280,
      height: 960,
      alt: "大きく反った屋根の本殿を横から見たところ",
      caption: "本殿（横から）",
      credit: {
        via: "Wikimedia Commons",
        author: "そらみみ",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Honden_of_Fushimi_Inari_Grand_Shrine.JPG",
      },
    },
    {
      src: "/media/kyoto/fushimiinari-t3.jpg",
      width: 1280,
      height: 853,
      alt: "朱色の鳥居がすき間なく並ぶ、ゆるく曲がった道",
      caption: "千本鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "ot0rip 604 from Japan",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Senbon_Torii_at_Fushimi_Inari_Taisha,_Kyoto%3B_September_2014.jpg",
      },
    },
    {
      src: "/media/kyoto/fushimiinari-t4.jpg",
      width: 1280,
      height: 960,
      alt: "石の鳥居や小さなほこらが並ぶ山の道",
      caption: "稲荷山のほこら",
      credit: {
        via: "Wikimedia Commons",
        author: "そらみみ",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Shrines_in_Mount_Inariyama_of_Fushimi_Inari_Grand_Shrine_4.JPG",
      },
    },
  ],
  points: [
    {
      title: "山全体が境内",
      body: "本殿のうしろの稲荷山は、山全体が神社の境内です。山には小さなほこらや、神の名を刻んだ石（お塚）、鳥居が点在します。山をめぐってお参りすることを「お山めぐり」といい、平安時代から行われていたとされます。",
      kata: ["ricchi"],
    },
    {
      title: "鳥居は「お礼」と「願い」",
      body: "江戸時代から、参拝した人が願いごとやお礼の気持ちをこめて鳥居を奉納してきました。こうして並んだ鳥居が「千本鳥居」です。朱色は、明るさや希望を表す色とされています。",
      kata: ["tatemono", "kurashi"],
    },
    {
      title: "本殿の5つの座",
      body: "本殿には、中央の宇迦之御魂大神（下社）をはじめ、佐田彦大神（中社）・大宮能売大神（上社）など五柱の神が、横にならんでまつられています。5つの神をまとめて「稲荷大神」とよびます。",
      kata: ["butsuzo"],
      image: {
        src: "/media/kyoto/fushimiinari-p2.jpg",
        width: 1280,
        height: 853,
        alt: "朱色の柱と白い壁の本殿を正面から見たところ",
        caption: "本殿",
        credit: {
          via: "Wikimedia Commons",
          author: "Hyppolyte de Saint-Rambert",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Fushimi_Inari-taisha_le_Honden_du_sanctuaire.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "餅が白い鳥になった",
      body: "古い言い伝え（山城国風土記）では、秦氏の祖先が餅を的にして矢を射ると、餅が白い鳥になって飛び去り、鳥が降りた山の峰に稲が生えたといいます。「いなり」は「稲がなる」から来た名前とされます。",
    },
    {
      title: "東寺の材木と稲荷の神",
      body: "827年、東寺の建物のために稲荷山の木が切られ、神のたたりがあったとして、朝廷が稲荷の神に位を授けました。東寺と伏見稲荷は、この話でもつながっています。",
    },
    {
      title: "清少納言も山を登った",
      body: "清少納言は『枕草子』に、2月の午の日に稲荷にお参りし、山道の登りがきつかったことを書いています。初午の参拝は、いまも2月の初午大祭として続いています。",
    },
    {
      title: "応仁の乱で焼け、秀吉が門を寄進",
      body: "応仁の乱のさなかの1468年、山の上と山のふもとの社殿が焼けました。本殿は1499年に再建され、楼門は1589年に豊臣秀吉の寄進で建てられたと伝わります。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "711年にまつられたと伝わる" },
    { key: "文化財", score: 3, why: "本殿が重要文化財" },
    {
      key: "歴史の舞台",
      score: 4,
      why: "枕草子に登場。応仁の乱で焼け、秀吉が楼門を寄進",
    },
    { key: "技", score: 3, why: "朱色の稲荷塗りの社殿と鳥居" },
    { key: "影響", score: 5, why: "全国約3万社の稲荷神社の総本宮" },
  ],
  compare: [
    {
      id: "toji",
      text: "東寺を建てるために稲荷山の木が切られたという話があります。2つを続けて訪ねると、平安京の南の寺と神社のつながりが見えます。",
    },
    {
      id: "kamigamo",
      text: "上賀茂神社は神が降りた山（神山）を、伏見稲荷は神がまつられた稲荷山を、どちらも大事にしています。山と神社の関係を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "楼門の前で、神社を守るように座っている動物をさがそう。",
      choices: ["キツネ", "犬", "鹿", "猿"],
      answer: 0,
      reveal: "キツネです。",
    },
    {
      id: "m2",
      kind: "read",
      task: "本殿の案内を読もう。まつられている神は、全部で何柱？",
      choices: ["一柱", "三柱", "五柱", "七柱"],
      answer: 2,
      reveal: "五柱。まとめて「稲荷大神」とよびます。",
    },
    {
      id: "m3",
      kind: "find",
      task: "千本鳥居をくぐろう。この鳥居は、だれが奉納したもの？",
      choices: ["参拝した人びと", "江戸幕府", "天皇", "神社の神職"],
      answer: 0,
      reveal: "願いごとやお礼の気持ちをこめて、参拝した人が奉納してきました。",
    },
  ],
  quiz: [
    {
      q: "楼門の前で、神社を守るように座っている動物は何ですか。",
      a: "キツネ",
      why: "キツネは稲荷の神の使いとされる。左右のキツネを見くらべてみよう。",
    },
    {
      q: "本殿にまつられている神は、全部で何柱ですか。",
      a: "五柱",
      why: "宇迦之御魂大神を中心に5つの神がならぶ。まとめて稲荷大神とよぶ。",
    },
    {
      q: "稲荷山の標高は何メートルですか。",
      a: "233メートル",
      why: "東山三十六峰の最も南の峰の1つ。山全体が神社の境内。",
    },
  ],
  sources: [
    {
      label: "伏見稲荷大社 公式サイト（英語）History",
      url: "https://inari.jp/en/history/",
    },
    {
      label: "伏見稲荷大社 公式サイト（英語）Deity",
      url: "https://inari.jp/en/saijin/",
    },
    {
      label: "伏見稲荷大社 公式サイト（英語）千本鳥居",
      url: "https://inari.jp/en/map/spot_07/",
    },
    {
      label: "伏見稲荷大社 公式サイト（英語）Rites and Festivals",
      url: "https://inari.jp/en/rite/",
    },
    {
      label: "国立国会図書館 コラム「伏見稲荷」",
      url: "https://www.ndl.go.jp/landmarks/column/fushimiinari",
    },
  ],
  checkedAt: "2026-12-03",
};
