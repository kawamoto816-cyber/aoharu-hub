import type { KyotoSpot } from "../types";

// 西明寺（槙尾山西明寺。京都市右京区梅ケ畑槇尾町1）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、きょうと修学旅行ナビ「西明寺」、とっておきの京都「槙尾山 西明寺の紅葉」・「槙尾山 西明寺の桜」、
// まっぷる「高雄のおすすめ観光スポット」（西明寺の項）で確かめた（2026-12-05）。
// 本尊の作り手・時代は「運慶作と伝わる」（とっておきの京都）と「鎌倉時代の作」（まっぷる）で言い方がちがうので、出典名をつけて書く。
// 料金・時間は書かない。

export const SAIMYOJI: KyotoSpot = {
  id: "saimyoji",
  kind: "tera",
  name: "西明寺",
  reading: "さいみょうじ",
  hitokoto:
    "高雄・槇尾・栂尾の「三尾」のひとつ、槇尾にある真言宗の寺。清滝川にかかる朱色の指月橋をわたった先にあり、紅葉の名所として知られる。",
  data: [
    ["始まり", "平安時代の天長年間、空海の弟子・智泉が神護寺の別院として開く"],
    ["宗派", "真言宗大覚寺派"],
    ["本尊", "釈迦如来立像（重要文化財、清凉寺式）"],
    ["場所", "京都市右京区梅ケ畑槇尾町1"],
  ],
  image: {
    src: "/media/kyoto/saimyoji.jpg",
    width: 1280,
    height: 960,
    alt: "真っ赤な紅葉にかこまれた、白いかべの建物",
    credit: {
      via: "Wikimedia Commons",
      author: "lumoplank",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Takao,_Kyoto,_Part_I_-_TakaoKyoto6201.jpg",
    },
  },
  official: {
    label: "きょうと修学旅行ナビ「西明寺」",
    url: "https://shugakuryoko.kyoto.travel/spot/374/",
  },
  tour: [
    {
      src: "/media/kyoto/saimyoji-t1.jpg",
      width: 1280,
      height: 853,
      alt: "石灯ろうと、そのむこうを流れる清滝川",
      caption: "清滝川のほとり",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Saimyoji_Kyoto_Kyoto03n4500.jpg",
      },
    },
    {
      src: "/media/kyoto/saimyoji-t2.jpg",
      width: 1280,
      height: 852,
      alt: "石灯ろうがならぶ石段",
      caption: "参道の石段",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Saimyoji_Kyoto_Kyoto02n4592.jpg",
      },
    },
    {
      src: "/media/kyoto/saimyoji-t3.jpg",
      width: 1280,
      height: 848,
      alt: "青空の下の赤い紅葉",
      caption: "秋の紅葉",
      credit: {
        via: "Wikimedia Commons",
        author: "Nankou Oronain",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E8%A5%BF%E6%98%8E%E5%AF%BA%E3%81%AE%E3%82%82%E3%81%BF%E3%81%98_%E4%BA%AC%E9%83%BD%E5%B8%82%E5%8F%B3%E4%BA%AC%E5%8C%BA_Saimy%C5%8Dji_temple_2013.11.21_-_panoramio.jpg",
      },
    },
  ],
  points: [
    {
      title: "指月橋と清滝川",
      body: "とっておきの京都によると、清滝川にかかる朱ぬりの指月橋をわたった先に寺があります。秋には、この指月橋から紅葉が始まります。",
      kata: ["ricchi"],
      image: {
        src: "/media/kyoto/saimyoji-p0.jpg",
        width: 1280,
        height: 852,
        alt: "緑の木々の中にかかる朱色の橋",
        caption: "指月橋",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source:
            "https://commons.wikimedia.org/wiki/File:Saimyoji_Kyoto_Kyoto01n4592.jpg",
        },
      },
    },
    {
      title: "清凉寺式の釈迦如来",
      body: "きょうと修学旅行ナビによると、本尊の釈迦如来は、嵯峨の清凉寺にある宋からわたってきた釈迦如来像を手本に、約50体つくられたうちのひとつです。とっておきの京都では運慶の作と伝わるとされ、まっぷるでは鎌倉時代の作とされています。重要文化財です。",
      kata: ["butsuzo"],
    },
    {
      title: "桂昌院が寄進した本堂",
      body: "とっておきの京都によると、いまの本堂は、元禄年間に、徳川綱吉の母・桂昌院の寄進で建てなおされたものです。堂内には千手観音像（重要文化財）もあります。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "神護寺から独立",
      body: "とっておきの京都によると、後宇多法皇から「平等心王院」の名をさずかり、神護寺から独立しました。室町時代の終わりに戦乱であれましたが、1602年（慶長7）に明忍が再興しました。",
    },
    {
      title: "ヤマザクラとミツバツツジ",
      body: "とっておきの京都によると、4月には、裏山に自然に生えるヤマザクラと、ミツバツツジが、時期をずらして咲く「二つの花の競演」が見られます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "平安時代のはじめに始まる" },
    { key: "文化財", score: 4, why: "重要文化財の釈迦如来と千手観音" },
    { key: "歴史の舞台", score: 3, why: "神護寺の別院から独立" },
    { key: "技", score: 4, why: "清凉寺式の釈迦如来" },
    { key: "影響", score: 4, why: "三尾の紅葉の名所" },
  ],
  compare: [
    {
      id: "jingoji",
      text: "神護寺（高雄）も三尾のひとつで、西明寺はもとはその別院でした。",
    },
    {
      id: "kozanji",
      text: "高山寺（栂尾）も三尾のひとつです。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "寺の前の清滝川にかかる橋は何色？",
      choices: ["朱色", "白", "黒", "緑"],
      answer: 0,
      reveal: "朱色。指月橋です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "「三尾」にふくまれないのは？",
      choices: ["嵐山", "高雄", "槇尾", "栂尾"],
      answer: 0,
      reveal: "嵐山。三尾は高雄・槇尾・栂尾です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "いまの本堂を寄進したのはだれ？",
      choices: ["桂昌院", "北政所", "淀殿", "春日局"],
      answer: 0,
      reveal: "桂昌院。徳川綱吉の母です。",
    },
  ],
  quiz: [
    {
      q: "西明寺を開いたのはだれですか。",
      a: "空海の弟子・智泉",
      why: "神護寺の別院として（とっておきの京都）。",
    },
    {
      q: "本尊の釈迦如来は、どの寺の像を手本にしていますか。",
      a: "嵯峨の清凉寺",
      why: "きょうと修学旅行ナビによる。",
    },
    {
      q: "西明寺の紅葉の見ごろは、例年いつですか。",
      a: "11月上旬〜中旬",
      why: "とっておきの京都による。",
    },
  ],
  sources: [
    {
      label: "きょうと修学旅行ナビ「西明寺」",
      url: "https://shugakuryoko.kyoto.travel/spot/374/",
    },
    {
      label: "とっておきの京都「槙尾山 西明寺の紅葉」",
      url: "https://totteoki.kyoto.travel/43172/",
    },
    {
      label: "とっておきの京都「槙尾山 西明寺の桜」",
      url: "https://totteoki.kyoto.travel/47740/",
    },
    {
      label: "まっぷる「高雄のおすすめ観光スポット」",
      url: "https://www.mapple.net/article/38190/",
    },
  ],
  checkedAt: "2026-12-05",
};
