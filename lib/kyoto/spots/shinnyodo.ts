import type { KyotoSpot } from "../types";

// 真如堂（真正極楽寺）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は真如堂 公式サイト、るるぶ&more.（基本情報・紅葉）、ウォーカープラス紅葉情報で確認（2026-12-03）。
// 本堂の再建年は今回の資料にないので「江戸時代中期の再建」とだけ書く。紅葉の本数は資料にないので書かない。

export const SHINNYODO: KyotoSpot = {
  id: "shinnyodo",
  kind: "tera",
  name: "真如堂",
  reading: "しんにょどう",
  formal: "鈴聲山 真正極楽寺",
  hitokoto:
    "比叡山の僧が開いた天台宗の寺。「うなずきの弥陀」とよばれる本尊と、三重塔と紅葉で知られる。",
  data: [
    ["宗派", "天台宗（本山は比叡山延暦寺）"],
    ["はじまり", "984年（永観2年）、比叡山の戒算上人が開いた"],
    ["いまの場所", "1693年（元禄6年）に落ち着いた"],
    ["本尊", "阿弥陀如来立像（重要文化財）。11月15日に年に1度の特別拝観"],
    ["本堂", "江戸時代中期の再建。重要文化財"],
    ["場所", "京都市左京区"],
  ],
  image: {
    src: "/media/kyoto/shinnyodo.jpg",
    width: 1280,
    height: 960,
    alt: "真如堂の本堂。大きな瓦屋根のお堂",
    credit: {
      via: "Wikimedia Commons",
      author: "KENPEI",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Shinshō-gokuraku-ji_hondo.jpg",
    },
  },
  official: {
    label: "真如堂 公式サイト（拝観の案内はこちら）",
    url: "https://shin-nyo-do.jp/",
  },
  points: [
    {
      title: "うなずきの弥陀",
      body: "本尊の阿弥陀如来立像は、比叡山の常行堂にあった像を戒算上人が本尊にしたもので、慈覚大師円仁の作と伝えられます。「うなずきの弥陀」ともよばれる秘仏で、11月15日に年に1度だけ特別に拝観できます。",
      kata: ["butsuzo"],
    },
    {
      title: "三重塔と紅葉",
      body: "石畳の参道の両側にカエデが並び、その奥に三重塔が見えます。境内には本堂・三重塔・大師堂・鐘楼堂が建ち、秋は紅葉の名所として知られます。",
      kata: ["tatemono", "niwa"],
      image: {
        src: "/media/kyoto/shinnyodo-p1.jpg",
        width: 1280,
        height: 960,
        alt: "青もみじのあいだから見上げた三重塔の屋根",
        caption: "三重塔",
        credit: {
          via: "Wikimedia Commons",
          author: "Hikomi Moneru",
          license: "CC BY 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E7%9C%9F%E6%AD%A3%E6%A5%B5%E6%A5%BD%E5%AF%BA_(%E7%9C%9F%E5%A6%82%E5%A0%82)%E4%B8%89%E9%87%8D%E5%A1%94_Shinsh%C5%8Dgokuraku-ji_(Shinnyo-d%C5%8D)_-_panoramio.jpg",
        },
      },
    },
    {
      title: "春の大涅槃図",
      body: "寺宝の大涅槃図は、3月1日から4月の第1日曜まで公開されます。ほかに「観経曼荼羅」や「真如堂縁起」も伝わります。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "比叡山から来た仏",
      body: "984年、比叡山の戒算上人が、山の常行堂にあった阿弥陀如来像を本尊として寺を開きました。そのあと場所を移り、1693年にいまの場所に落ち着きました。",
    },
    {
      title: "お十夜",
      body: "11月5日から15日まで、十夜の大法要が行われます。最後の日の15日には、本尊が開かれます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "984年に開かれた" },
    { key: "文化財", score: 4, why: "本尊と本堂が重要文化財" },
    { key: "歴史の舞台", score: 3, why: "比叡山から仏を迎えた寺" },
    { key: "技", score: 3, why: "三重塔と参道の紅葉" },
    { key: "影響", score: 3, why: "比叡山延暦寺を本山とする天台宗の寺" },
  ],
  compare: [
    {
      id: "eikando",
      text: "永観堂は「みかえり阿弥陀」、真如堂は「うなずきの弥陀」。どちらも左京区の紅葉の寺です。2つの阿弥陀の言い伝えを比べましょう。",
    },
    {
      id: "enryakuji",
      text: "真如堂の本尊は、比叡山の常行堂から来た阿弥陀如来。本山の延暦寺とのつながりを確かめましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "石畳の参道を歩こう。両側にならぶ木は？",
      choices: ["カエデ", "松", "竹", "杉"],
      answer: 0,
      reveal: "カエデ。そのおくに三重塔が見えます。秋は紅葉の名所です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。本尊の阿弥陀如来は何とよばれている？",
      choices: [
        "うなずきの弥陀",
        "みかえり阿弥陀",
        "山越阿弥陀",
        "ほほえみ阿弥陀",
      ],
      answer: 0,
      reveal: "うなずきの弥陀。慈覚大師円仁の作と伝えられる秘仏です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "本尊を年に1度、特別に拝観できるのは何月何日？",
      choices: ["3月1日", "8月16日", "11月15日", "12月31日"],
      answer: 2,
      reveal: "11月15日。十夜の大法要の最後の日です。",
    },
  ],
  quiz: [
    {
      q: "真如堂の本尊は、何とよばれていますか。",
      a: "うなずきの弥陀",
      why: "比叡山の常行堂から迎えた阿弥陀如来立像。",
    },
    {
      q: "真如堂を開いたのはどこの僧ですか。",
      a: "比叡山（戒算上人）",
      why: "984年に開いた。",
    },
    {
      q: "本尊が年に1度、特別に拝観できるのは何月何日ですか。",
      a: "11月15日",
      why: "十夜の大法要の最後の日。",
    },
  ],
  sources: [
    { label: "真如堂 公式サイト", url: "https://shin-nyo-do.jp/" },
    {
      label: "るるぶ&more.「真正極楽寺（真如堂）」",
      url: "https://rurubu.jp/andmore/spot/80026228/",
    },
    {
      label: "るるぶ&more.「真正極楽寺（真如堂）」紅葉",
      url: "https://rurubu.jp/andmore/spot/80026228/koyo",
    },
    {
      label: "ウォーカープラス紅葉情報「真如堂（真正極楽寺）」",
      url: "https://koyo.walkerplus.com/detail/ar0726e13138/",
    },
  ],
  checkedAt: "2026-12-03",
};
