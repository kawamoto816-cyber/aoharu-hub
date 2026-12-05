import type { KyotoSpot } from "../types";

// 建勲神社（京都市北区紫野北舟岡町49）。船岡山にある、織田信長をまつる神社。
// 事実は、京都観光Navi「建勲神社」・京都観光Navi 駒札「建勲神社」、タビマグ「建勲神社」、
// るるぶ&more.「建勲神社」・「船岡大祭」で確かめた（2026-12-05）。クチコミは使わない。
// 創建は「明治2年、明治天皇」（京都観光Navi）と「明治3年に東京と天童に創建」（タビマグ）で書き方がちがうので、出典名をつけて書く。
// 合戦や、信長の死にかかわることは書かない。料金・時間は書かない。人が写る写真は使わない。

export const KENKUN: KyotoSpot = {
  id: "kenkun",
  kind: "jinja",
  name: "建勲神社",
  reading: "けんくんじんじゃ",
  hitokoto:
    "紫野の船岡山にある、織田信長をまつる神社。船岡山は、平安京をつくるときの北の基準になった山とされる。",
  data: [
    ["始まり", "1869年（明治2）、明治天皇が創建（京都観光Navi）"],
    ["まつる神", "織田信長"],
    [
      "山頂へ",
      "1910年（明治43）、船岡山の山腹から山頂へ移した（京都観光Navi）",
    ],
    ["場所", "京都市北区紫野北舟岡町49"],
  ],
  image: {
    src: "/media/kyoto/kenkun.jpg",
    width: 1280,
    height: 853,
    alt: "朱色の柵にかこまれた、壁のない拝殿",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Kyoto_Kenkun_Haiden.jpg",
    },
  },
  official: {
    label: "京都観光Navi「建勲神社」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=415",
  },
  tour: [
    {
      src: "/media/kyoto/kenkun-t1.jpg",
      width: 853,
      height: 1280,
      alt: "石段の下に立つ朱色の鳥居",
      caption: "朱色の鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:KyotoKenkunToriiSando.jpg",
      },
    },
  ],
  points: [
    {
      title: "平安京の北の基準・船岡山",
      body: "京都観光Naviの駒札によると、船岡山は平安京のまん中を南北に通る線を北にのばした先にあり、都の北を守る「玄武」に見立てられ、都をつくるときの基準点になったとされます。船岡山は国の史跡です（京都観光Navi）。",
      kata: ["ricchi"],
      image: {
        src: "/media/kyoto/kenkun-p0.jpg",
        width: 1280,
        height: 853,
        alt: "石段の上から、木々のあいだに見える京都の町",
        caption: "船岡山の上からのながめ",
        credit: {
          via: "Wikimedia Commons",
          author: "Hyppolyte de Saint-Rambert",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:KyotoKenkunVueVille.jpg",
        },
      },
    },
    {
      title: "山の上の社殿",
      body: "京都観光Naviによると、社は1910年（明治43）に山腹から山頂に移されました。タビマグによると、本殿・拝殿・神門などは国の登録有形文化財です。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/kenkun-p1.jpg",
        width: 1280,
        height: 960,
        alt: "朱色の柵の奥にある本殿",
        caption: "本殿",
        credit: {
          via: "Wikimedia Commons",
          author: "Yanajin33",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Takeisao-jinja_Honden.jpg",
        },
      },
    },
    {
      title: "『信長公記』などの宝物",
      body: "京都観光Naviの駒札やるるぶ&more.によると、信長の家臣・太田牛一が自分で書いた『信長公記』などが、国の重要文化財になっています。",
      kata: ["sakuhin"],
    },
  ],
  stories: [
    {
      title: "明治天皇がつくった神社",
      body: "京都観光Naviによると、1869年（明治2）に明治天皇が創建し、1875年（明治8）に別格官幣社になりました。タビマグでは、1870年（明治3）に東京と山形県天童に「建勲社」がつくられたのが始まりで、1880年（明治13）に船岡山へ移った、と書かれています。",
    },
    {
      title: "10月19日の船岡大祭",
      body: "京都観光Naviなどによると、毎年10月19日に船岡大祭（船岡祭）が行われます。この日付は、1568年（永禄11）に信長がはじめて京都に入った日を記念したものです（京都観光Navi 駒札）。信長ゆかりの仕舞「敦盛」などが奉納されます。",
    },
    {
      title: "大宮人が遊んだ山",
      body: "京都観光Naviによると、平安時代の船岡山は、宮中につかえる人々（大宮人）が出かけて楽しむ場所でした。",
    },
  ],
  values: [
    { key: "古さ", score: 2, why: "明治の初めに創建" },
    { key: "文化財", score: 4, why: "宝物が重要文化財、船岡山は史跡" },
    { key: "歴史の舞台", score: 4, why: "平安京の北の基準とされる山" },
    { key: "技", score: 2, why: "明治の社殿" },
    { key: "影響", score: 3, why: "信長をまつる神社として知られる" },
  ],
  compare: [
    {
      id: "genbu",
      text: "玄武神社も、都の北を守る「玄武」の名をもつ紫野の神社です。建勲神社のある船岡山は、平安京の玄武に見立てられた山とされます（京都観光Navi 駒札）。",
    },
    {
      id: "imamiya",
      text: "今宮神社は、船岡山の北にある紫野の神社です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "建勲神社にまつられているのは、だれ？",
      choices: ["織田信長", "豊臣秀吉", "徳川家康", "菅原道真"],
      answer: 0,
      reveal: "織田信長です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "石段をのぼった山の上から、京都の町を見わたしてみよう。この山の名前は？",
      choices: ["船岡山", "比叡山", "大文字山", "愛宕山"],
      answer: 0,
      reveal: "船岡山です。平安京をつくるときの北の基準になったとされます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "船岡大祭（船岡祭）は毎年何月何日？",
      choices: ["10月19日", "5月15日", "7月17日", "10月22日"],
      answer: 0,
      reveal: "10月19日です。信長がはじめて京都に入った日を記念しています。",
    },
  ],
  quiz: [
    {
      q: "建勲神社を創建したのはだれですか（京都観光Naviによる）。",
      a: "明治天皇",
      why: "京都観光Naviと駒札による（1869年・明治2）。",
    },
    {
      q: "船岡山は、平安京の四神のうち何に見立てられましたか。",
      a: "玄武",
      why: "京都観光Navi、京都観光Navi 駒札による。",
    },
    {
      q: "船岡大祭で奉納される、信長ゆかりの仕舞は何ですか。",
      a: "敦盛",
      why: "京都観光Navi、タビマグ、るるぶ&more.による。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「建勲神社」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=415",
    },
    {
      label: "京都観光Navi 駒札「建勲神社」",
      url: "https://ja.kyoto.travel/tourism/single02.php?category_id=9&tourism_id=32",
    },
    {
      label: "タビマグ「建勲神社」",
      url: "https://tabi-mag.jp/ky0099/",
    },
    {
      label: "るるぶ&more.「建勲神社」",
      url: "https://rurubu.jp/andmore/spot/80026011",
    },
    {
      label: "るるぶ&more.「船岡大祭」",
      url: "https://rurubu.jp/andmore/spot/20000121",
    },
  ],
  checkedAt: "2026-12-05",
};
