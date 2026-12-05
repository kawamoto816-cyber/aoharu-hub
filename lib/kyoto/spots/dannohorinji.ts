import type { KyotoSpot } from "../types";

// 檀王法林寺（だん王さん。京都市左京区法林寺門前町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、じゃらん「檀王法林寺」（編集の説明だけ）と、まっぷる「京都の猫に会えるHAPPYスポット7選」の檀王法林寺の項で確かめた（2026-12-05）。
// 「日本最古の招き猫」は、どちらの資料も「伝説」「伝わる」と書いているので、伝えとして書く。
// 創建の年は資料にないので「400年をこえる歴史」とだけ書く。座標が確かめられないので geo.ts には入れない。料金・時間は書かない。

export const DANNOHORINJI: KyotoSpot = {
  id: "dannohorinji",
  kind: "tera",
  name: "檀王法林寺",
  reading: "だんのうほうりんじ",
  hitokoto:
    "三条大橋のたもとにある浄土宗の寺。「だん王さん」とよばれる。夜を守る神さま「主夜神」のそばの黒猫の像は、日本でいちばん古い招き猫と伝わる。",
  data: [
    ["正式な名前", "朝陽山 栴檀王院 無上法林寺"],
    ["宗派", "浄土宗（本尊は阿弥陀如来）"],
    ["歴史", "400年をこえる"],
    ["場所", "京都市左京区法林寺門前町（三条大橋の東）"],
  ],
  image: {
    src: "/media/kyoto/dannohorinji.jpg",
    width: 1280,
    height: 960,
    alt: "2階建ての大きな木の門",
    credit: {
      via: "Wikimedia Commons",
      author: "KENPEI",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Dannohhorinji_romon.jpg",
    },
  },
  official: {
    label: "じゃらん「檀王法林寺」",
    url: "https://www.jalan.net/kankou/spt_guide000000211786/",
  },
  tour: [
    {
      src: "/media/kyoto/dannohorinji-t1.jpg",
      width: 960,
      height: 1280,
      alt: "「浄土宗 だん王」と書かれた大きな木の看板と門",
      caption: "三条門",
      credit: {
        via: "Wikimedia Commons",
        author: "そらみみ",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Sanjomon_of_Danno_Horinji_Temple.jpg",
      },
    },
    {
      src: "/media/kyoto/dannohorinji-t2.jpg",
      width: 1280,
      height: 960,
      alt: "朱色の扉の門",
      caption: "川端門",
      credit: {
        via: "Wikimedia Commons",
        author: "KENPEI",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Dannohhorinji_kawabatamon.jpg",
      },
    },
  ],
  points: [
    {
      title: "主夜神と黒猫",
      body: "まっぷるによると、本尊の阿弥陀如来に向かって右がわには、夜の不安や危険、盗難や火事から守ってくれる、めずらしい神さま「主夜神」がまつられています。そのそばにより添う黒猫の像は、日本でいちばん古い招き猫と伝わります。",
      kata: ["butsuzo"],
    },
    {
      title: "全国の招き猫",
      body: "まっぷるによると、本堂の中の一角には、全国から集まった招き猫がかざられています。毎年12月の第1土曜日には「招福猫・主夜神大祭」があり、秘仏の主夜神像が開帳されます。",
      kata: ["kurashi"],
    },
    {
      title: "菊と葵の紋",
      body: "じゃらんの説明によると、東福門院（徳川秀忠の娘・和子）の位牌がまつられて菩提所となり、本堂を建てなおしたときには、皇室の菊の紋と、徳川家の三つ葉葵の紋の道具を使うことがゆるされたと伝わります。",
      kata: ["tatemono"],
      image: {
        src: "/media/kyoto/dannohorinji-p2.jpg",
        width: 1280,
        height: 960,
        alt: "大きな瓦屋根の本堂",
        caption: "本堂",
        credit: {
          via: "Wikimedia Commons",
          author: "KENPEI",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Dannohhorinji_hondo.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "黒猫と船の旅",
      body: "まっぷるによると、この寺を開いた袋中上人は、琉球国（いまの沖縄）にわたるとき、船に黒猫を乗せていっしょに旅をした、という話が伝わっています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "400年をこえる歴史" },
    { key: "文化財", score: 3, why: "日本最古と伝わる招き猫の像" },
    { key: "歴史の舞台", score: 4, why: "東福門院の菩提所、菊と葵の紋" },
    { key: "技", score: 3, why: "三条大橋のたもとの本堂と門" },
    { key: "影響", score: 4, why: "招き猫の寺「だん王さん」として知られる" },
  ],
  compare: [
    {
      id: "chionin",
      text: "知恩院は浄土宗の総本山です。同じ浄土宗の寺を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "主夜神のそばにより添っている動物は？",
      choices: ["黒猫", "白い犬", "きつね", "ねずみ"],
      answer: 0,
      reveal: "黒猫。日本でいちばん古い招き猫と伝わります。",
    },
    {
      id: "m2",
      kind: "read",
      task: "主夜神は、何から守ってくれる神さま？",
      choices: ["夜の不安や危険", "大雨", "地震", "病気だけ"],
      answer: 0,
      reveal: "夜の不安や危険、盗難や火事から守ってくれます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "檀王法林寺の宗派は？",
      choices: ["浄土宗", "臨済宗", "日蓮宗", "真言宗"],
      answer: 0,
      reveal: "浄土宗。本尊は阿弥陀如来です。",
    },
  ],
  quiz: [
    {
      q: "檀王法林寺を開いた僧はだれですか。",
      a: "袋中上人",
      why: "まっぷるによる。",
    },
    {
      q: "招き猫の大祭が開かれるのは、毎年いつですか。",
      a: "12月の第1土曜日",
      why: "秘仏の主夜神像が開帳される（まっぷる）。",
    },
    {
      q: "檀王法林寺は、どの橋のたもとにありますか。",
      a: "三条大橋",
      why: "まっぷるによる。",
    },
  ],
  sources: [
    {
      label: "じゃらん「檀王法林寺」（編集の説明）",
      url: "https://www.jalan.net/kankou/spt_guide000000211786/",
    },
    {
      label: "まっぷる「京都の猫に会えるHAPPYスポット7選」（檀王法林寺）",
      url: "https://www.mapple.net/original/286783/",
    },
  ],
  checkedAt: "2026-12-05",
};
