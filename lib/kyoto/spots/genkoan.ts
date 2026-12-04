import type { KyotoSpot } from "../types";

// 源光庵（京都市北区鷹峯北鷹峯町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は るるぶ&more.、GOOD LUCK TRIP（2025年9月更新）、skyticket の記事（2026年5月更新）、Walkerplus の紅葉の記事（2023年）、たびねす（2015年）で確かめた（2026-12-04）。
// 公式サイトの URL は確かめられなかったので、official は るるぶ&more. のページ。
// 卍山禅師の名は「卍山」とだけ書く（下の名は読めた資料にない）。徹翁国師が隠居所として開いた、という話も資料にないので書かない。
// 山号・正式名は GOOD LUCK TRIP だけ、本堂の建立年（1694年）は たびねす だけ、寄進した人は skyticket だけ。そのことがわかる書き方にする。
// 血天井は、子どもむけに、できごとをしずかに書く。人数（討ち死に1,800人など）は1つの資料だけなので書かない。写真ものせない。
// 拝観料・時間・バスの所要時間は書かない（バス停の名前だけ）。

export const GENKOAN: KyotoSpot = {
  id: "genkoan",
  kind: "tera",
  name: "源光庵",
  reading: "げんこうあん",
  hitokoto:
    "鷹峯にある禅の寺。本堂にならぶ丸い「悟りの窓」と四角い「迷いの窓」から、同じ庭をながめて、自分の心を見つめる。",
  data: [
    [
      "はじまり",
      "1346年（貞和2年）、大徳寺の徹翁国師が開いた。はじめは臨済宗の寺",
    ],
    ["宗派", "1694年（元禄7年）、卍山禅師が住職となり、曹洞宗に改めた"],
    ["本尊", "釈迦牟尼仏"],
    ["正式な名前", "鷹峰山 宝樹林 源光庵"],
    ["場所", "京都市北区鷹峯北鷹峯町。バス停「鷹峯源光庵前」のすぐそば"],
  ],
  image: {
    src: "/media/kyoto/genkoan.jpg",
    width: 1280,
    height: 960,
    alt: "植えこみと石の灯ろうのある庭のむこうに、大きな屋根の本堂",
    credit: {
      via: "Wikimedia Commons",
      author: "Naokijp",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Genk%C5%8D-an,_Main_Hall_01.jpg",
    },
  },
  official: {
    label: "るるぶ&more.「源光庵」",
    url: "https://rurubu.jp/andmore/spot/80026009/",
  },
  tour: [
    {
      src: "/media/kyoto/genkoan-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石段と石の柱のある入口。石だたみの道がおくの門へつづく",
      caption: "境内の入口と参道",
      credit: {
        via: "Wikimedia Commons",
        author: "Naokijp",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Genk%C5%8D-an,_Sand%C5%8D_01.jpg",
      },
    },
    {
      src: "/media/kyoto/genkoan-t2.jpg",
      width: 1280,
      height: 960,
      alt: "松の木のあいだに立つ2階建ての門。2階の左右に丸い窓がある",
      caption: "丸い窓のついた山門",
      credit: {
        via: "Wikimedia Commons",
        author: "Naokijp",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Genk%C5%8D-an,_Central_Gate_02.jpg",
      },
    },
    {
      src: "/media/kyoto/genkoan-t3.jpg",
      width: 1280,
      height: 854,
      alt: "うす暗いたたみの部屋から見た、丸い窓と四角い窓。窓のむこうに庭の木が見える",
      caption: "本堂の中から見た2つの窓",
      credit: {
        via: "Wikimedia Commons",
        author: "Fg2",
        license: "Public domain",
        source: "https://commons.wikimedia.org/wiki/File:Genkoan-Windows.jpg",
      },
    },
  ],
  points: [
    {
      title: "丸い「悟りの窓」",
      body: "本堂には、丸い窓と四角い窓がならんでいます。丸い窓は「悟りの窓」。禅と「円通」の心をあらわし、円は大宇宙をあらわすといいます。",
      kata: ["tatemono", "niwa"],
      image: {
        src: "/media/kyoto/genkoan-p0.jpg",
        width: 1280,
        height: 960,
        alt: "たたみの部屋の白い壁に、丸い窓と四角い窓がならぶ。どちらの窓にも青もみじの緑が見える",
        caption: "左が丸い「悟りの窓」、右が四角い「迷いの窓」",
        credit: {
          via: "Wikimedia Commons",
          author: "Naokijp",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Genk%C5%8D-an,_Round_and_Square_Windows_01.jpg",
        },
      },
    },
    {
      title: "四角い「迷いの窓」",
      body: "四角い窓は「迷いの窓」。人間の一生をあらわし、生まれること・老いること・病気になること・死ぬことなど、のがれられない苦しみ（四苦八苦）をあらわすといいます。まず迷いの窓の前にすわり、それから悟りの窓へうつって、同じ庭がどう見えるかをくらべてみましょう。",
      kata: ["tatemono", "niwa"],
    },
    {
      title: "窓のむこうの庭",
      body: "2つの窓のむこうには、庭が広がっています。春から夏は青もみじ、秋は紅葉、冬は雪。窓が額ぶちになって、季節ごとにちがう絵を見せてくれます。紅葉の見ごろは、例年11月の中ごろから12月の下旬ごろと紹介されています。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "臨済宗から曹洞宗へ",
      body: "源光庵は、1346年に臨済宗の大徳寺の徹翁国師が開きました。それから約350年たった1694年、加賀の大乗寺から来た卍山禅師が住職となり、同じ禅でも別の宗派である曹洞宗の寺に改めました。",
    },
    {
      title: "本堂を建てた人",
      body: "たびねすの記事によると、いまの本堂は1694年（元禄7年）に建てられたものです。skyticket の記事は、金沢の商人・中田静家の寄進で建てられたと紹介しています。",
    },
    {
      title: "伏見城から来た天井",
      body: "本堂の天井には、伏見城の床板が使われていると伝わります。1600年、伏見城で、徳川家康の家臣・鳥居元忠たちが、石田三成の軍に攻められて命を落としました。そのときの床板を、亡くなった人たちをとむらうために、寺の天井にしたといいます。",
    },
    {
      title: "鷹峯という土地",
      body: "源光庵のある鷹峯には、近くに光悦寺や常照寺があります。光悦寺は、本阿弥光悦が芸術の村をひらいた場所のあとです。常照寺は、吉野太夫ゆかりの寺として知られ、「吉野窓」とよばれる窓があります。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1346年に開かれた" },
    {
      key: "文化財",
      score: 2,
      why: "今回の出典では文化財の指定は確かめられなかった",
    },
    { key: "歴史の舞台", score: 3, why: "伏見城の床板と伝わる天井がのこる" },
    { key: "技", score: 5, why: "丸と四角の窓で、同じ庭を2通りに見せるくふう" },
    { key: "影響", score: 4, why: "「悟りの窓・迷いの窓」として広く知られる" },
  ],
  compare: [
    {
      id: "daitokuji",
      text: "大徳寺も源光庵も禅の寺。源光庵を開いたのは大徳寺の僧でした。臨済宗と曹洞宗、いまの宗派を比べましょう。",
    },
    {
      id: "ryoanji",
      text: "龍安寺の石庭も源光庵の窓も、すわって庭をながめて考える場所。「何を見せるためのくふうか」を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "本堂の2つの窓を見よう。「悟りの窓」はどんな形？",
      choices: ["丸", "四角", "三角", "八角"],
      answer: 0,
      reveal: "丸い窓が悟りの窓。円は大宇宙をあらわすといいます。",
    },
    {
      id: "m2",
      kind: "find",
      task: "四角い「迷いの窓」は、何をあらわしている？",
      choices: ["人間の一生", "四つの季節", "東西南北", "田んぼ"],
      answer: 0,
      reveal: "生・老・病・死など、人間の一生の苦しみをあらわすといいます。",
    },
    {
      id: "m3",
      kind: "find",
      task: "山門を見上げよう。門の2階には、どんな形の窓がある？",
      choices: ["丸い窓", "四角い窓", "星の形の窓", "窓はない"],
      answer: 0,
      reveal: "山門にも、丸い窓がついています。",
    },
  ],
  quiz: [
    {
      q: "源光庵の本堂にある、丸い窓の名前は何ですか。",
      a: "悟りの窓",
      why: "禅と円通の心をあらわし、円は大宇宙をあらわすという。",
    },
    {
      q: "1694年に源光庵を曹洞宗に改めた僧はだれですか。",
      a: "卍山禅師",
      why: "それまでは臨済宗の寺だった。",
    },
    {
      q: "源光庵の本堂の天井には、どこの城の床板が使われていると伝わりますか。",
      a: "伏見城",
      why: "1600年の戦いで亡くなった人たちをとむらうためという。",
    },
  ],
  sources: [
    {
      label: "るるぶ&more.「源光庵」",
      url: "https://rurubu.jp/andmore/spot/80026009/",
    },
    {
      label: "GOOD LUCK TRIP「源光庵」（2025年9月更新）",
      url: "https://www.gltjp.com/ja/directory/item/15010/",
    },
    {
      label: "skyticket「源光庵の見どころと歴史」（2026年5月更新）",
      url: "https://skyticket.jp/guide/541711/",
    },
    {
      label: "Walkerplus 紅葉の記事「源光庵」（2023年）",
      url: "https://koyo.walkerplus.com/topics/article/1158405/",
    },
    {
      label: "たびねす「悟りの窓・迷いの窓」の記事（2015年）",
      url: "https://www.travel.co.jp/guide/article/11884/",
    },
  ],
  checkedAt: "2026-12-04",
};
