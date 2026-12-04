import type { KyotoSpot } from "../types";

// 赤山禅院（京都市左京区修学院）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は観光庁 多言語解説文「赤山宮 立て看板」（2018年、比叡山延暦寺）、京都観光Navi（紅葉情報）、るるぶ&more.で確認（2026-12-03）。
// 公式サイトは今回の資料で確かめられなかったので、official は京都観光Navi。ご利益の効き目は書かない。

export const SEKIZANZENIN: KyotoSpot = {
  id: "sekizanzenin",
  kind: "tera",
  name: "赤山禅院",
  reading: "せきざんぜんいん",
  hitokoto:
    "比叡山のふもとの延暦寺の塔頭。御所の北東（鬼門）にあたり、本殿に「皇城表鬼門」と大きく書かれている。",
  data: [
    ["はじまり", "888年（仁和4年）、円仁の遺命により安慧らが建てた"],
    ["寺の位置づけ", "比叡山延暦寺の塔頭"],
    ["まつる神", "赤山明神"],
    ["方角", "御所から北東＝鬼門にあたる"],
    ["都七福神", "福禄寿の寺"],
    ["場所", "京都市左京区修学院"],
  ],
  image: {
    src: "/media/kyoto/sekizanzenin.jpg",
    width: 1280,
    height: 961,
    alt: "赤山禅院のお堂と、咲きはじめの桜",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Sekizanzenin_(Sakyo-ku_Kyoto)_Tacchu_hdsr_S5_11.jpg",
    },
  },
  official: {
    label: "赤山禅院の紹介（京都観光Navi）",
    url: "https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1176",
  },
  points: [
    {
      title: "都の鬼門を守る",
      body: "赤山禅院は御所から見て北東にあり、鬼門にあたります。そのため古くから、方除け・厄除けを祈る場所として御所を守ってきたとされます。本殿には「皇城表鬼門」と大きく書かれています。",
      kata: ["ricchi"],
      image: {
        src: "/media/kyoto/sekizanzenin-p0.jpg",
        width: 1280,
        height: 960,
        alt: "石段の上の本殿。入口に大きな数珠の形の輪がかかる",
        caption: "本殿",
        credit: {
          via: "Wikimedia Commons",
          author: "Wikiwikiyarou",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:SekizanZen%27in_Main_Hall.jpg",
        },
      },
    },
    {
      title: "屋根の上の猿",
      body: "拝殿の屋根の上には、比叡山を守る日吉大社の神猿の像がすわっています。見上げて探してみましょう。",
      kata: ["butsuzo", "tatemono"],
      image: {
        src: "/media/kyoto/sekizanzenin-p1.jpg",
        width: 1280,
        height: 960,
        alt: "かわら屋根の上に、金あみにかこまれた猿の像がすわっている",
        caption: "屋根の上の猿の像",
        credit: {
          via: "Wikimedia Commons",
          author: "Wikiwikiyarou",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:SekizanZen%27in_Monkey.jpg",
        },
      },
    },
    {
      title: "比叡山のふもとの紅葉",
      body: "比叡山の西のふもとにあり、紅葉の名所として知られます。例年の見ごろは11月中旬から下旬です。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "円仁の誓い",
      body: "円仁は838年に唐へ渡る前、赤山の神に守りを願い、無事に帰れたら禅院を建てると誓ったとされます。9年の旅から帰ったものの、禅院を建てる前に亡くなりました。その誓いを果たすため、弟子の安慧たちが888年に赤山禅院を建てました。",
    },
    {
      title: "福禄寿のおみくじ",
      body: "赤山禅院は都七福神の福禄寿の寺で、福禄寿の姿をしたおみくじがあります。",
      image: {
        src: "/media/kyoto/sekizanzenin-s1.jpg",
        width: 1280,
        height: 960,
        alt: "木立の中のお堂。のき先に赤いちょうちんがならぶ",
        caption: "福禄寿殿",
        credit: {
          via: "Wikimedia Commons",
          author: "Wikiwikiyarou",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:SekizanZen%27in_Fukurokuju.jpg",
        },
      },
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "888年に建てられた" },
    {
      key: "文化財",
      score: 2,
      why: "今回の出典では文化財の指定は確かめられなかった",
    },
    { key: "歴史の舞台", score: 4, why: "円仁の唐への旅と誓い" },
    { key: "技", score: 2, why: "屋根の神猿の像" },
    { key: "影響", score: 3, why: "都の鬼門を守る寺として信仰された" },
  ],
  compare: [
    {
      id: "enryakuji",
      text: "赤山禅院は延暦寺の塔頭。比叡山の上の延暦寺と、ふもとの赤山禅院を比べましょう。",
    },
    {
      id: "jonangu",
      text: "城南宮は平安城の南を、赤山禅院は御所の北東（鬼門）を守るとされます。都を守る寺社を地図で確かめましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "拝殿の屋根の上を見上げよう。すわっている動物は？",
      choices: ["猿", "鳩", "龍", "鹿"],
      answer: 0,
      reveal: "猿。比叡山を守る日吉大社の神猿の像です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "本殿に大きく書かれた5文字を読もう。何と書いてある？",
      choices: ["皇城表鬼門", "赤山大明神", "比叡山延暦寺", "都七福神社"],
      answer: 0,
      reveal: "皇城表鬼門。御所から見て北東の鬼門を守ってきたとされます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "赤山禅院は、都七福神のどの神の寺？",
      choices: ["大黒天", "弁財天", "福禄寿", "布袋"],
      answer: 2,
      reveal: "福禄寿。福禄寿の姿をしたおみくじがあります。",
    },
  ],
  quiz: [
    {
      q: "赤山禅院の本殿に大きく書かれている5文字の言葉は何ですか。",
      a: "皇城表鬼門",
      why: "御所から見て北東（鬼門）にあたるため。",
    },
    {
      q: "拝殿の屋根の上にいる動物は何ですか。",
      a: "猿（日吉大社の神猿）",
      why: "比叡山を守る神の使い。",
    },
    {
      q: "赤山禅院は、だれの遺命で建てられましたか。",
      a: "円仁",
      why: "唐へ渡る前の誓いを、弟子の安慧たちが果たした。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「赤山宮 立て看板」",
      url: "https://www.mlit.go.jp/tagengo-db/H30-00772.html",
    },
    {
      label: "京都観光Navi（京都市観光協会）紅葉情報「赤山禅院」",
      url: "https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1176",
    },
    {
      label: "るるぶ&more.「赤山禅院」",
      url: "https://rurubu.jp/andmore/spot/80026220/",
    },
  ],
  checkedAt: "2026-12-03",
};
