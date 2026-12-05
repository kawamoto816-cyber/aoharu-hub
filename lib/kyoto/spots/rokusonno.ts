import type { KyotoSpot } from "../types";

// 六孫王神社（京都市南区壬生通八条角）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 公式サイトは自動では読めなかったので、JR東海「トレたび」（2025年）、ウォーカープラス（2020年）、ジョルダン「お花見」で確かめた（2026-12-05）。
// 創建の年、「六孫王」という名前の意味、龍の伝説のくわしい中身は読んだ資料にないので書かない。
// 「経基の邸宅跡とされる」は資料の言い方どおり（学術論文で疑問も出されているため、言い切らない）。料金・時間は書かない。

export const ROKUSONNO: KyotoSpot = {
  id: "rokusonno",
  kind: "jinja",
  name: "六孫王神社",
  reading: "ろくそんのうじんじゃ",
  hitokoto:
    "京都駅から歩いて行ける、「清和源氏」の祖・源経基をまつる神社。源氏が始まった宮として知られ、源氏三神社の1つとされる。春は桜の名所。",
  data: [
    ["まつる神", "源経基（清和源氏の祖）"],
    ["本殿・拝殿", "江戸時代、5代将軍・綱吉のころに建て直された"],
    ["名所", "約30本の桜（ソメイヨシノ・しだれ桜・鬱金桜 など）"],
    ["場所", "京都市南区壬生通八条角"],
  ],
  image: {
    src: "/media/kyoto/rokusonno.jpg",
    width: 1280,
    height: 960,
    alt: "雪がつもった、かざりのある門",
    credit: {
      via: "Wikimedia Commons",
      author: "Yanajin33",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E5%85%AD%E5%AD%AB%E7%8E%8B%E7%A5%9E%E7%A4%BE_-_%E5%94%90%E9%96%80.jpg",
    },
  },
  official: {
    label: "JR東海「トレたび」京都駅付近エリアの見どころ",
    url: "https://www.toretabi.jp/travel_info/entry-23650.html",
  },
  tour: [
    {
      src: "/media/kyoto/rokusonno-t1.jpg",
      width: 1280,
      height: 960,
      alt: "雪の参道にたつ、石の鳥居",
      caption: "石鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "Yanajin33",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E5%85%AD%E5%AD%AB%E7%8E%8B%E7%A5%9E%E7%A4%BE_-_%E7%9F%B3%E9%B3%A5%E5%B1%851.jpg",
      },
    },
    {
      src: "/media/kyoto/rokusonno-t2.jpg",
      width: 1280,
      height: 960,
      alt: "雪がつもった屋根の本殿",
      caption: "本殿",
      credit: {
        via: "Wikimedia Commons",
        author: "Yanajin33",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E5%85%AD%E5%AD%AB%E7%8E%8B%E7%A5%9E%E7%A4%BE_-_%E6%9C%AC%E6%AE%BF.jpg",
      },
    },
  ],
  points: [
    {
      title: "神龍池と龍神の伝説",
      body: "トレたびによると、境内には龍神の伝説を伝える「神龍池」があります。池には朱色の太鼓橋がかかっています。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/rokusonno-p0.jpg",
        width: 1280,
        height: 960,
        alt: "雪の中の池と、石の橋",
        caption: "神龍池",
        credit: {
          via: "Wikimedia Commons",
          author: "Yanajin33",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:%E5%85%AD%E5%AD%AB%E7%8E%8B%E7%A5%9E%E7%A4%BE_-_%E7%A5%9E%E9%BE%8D%E6%B1%A0.jpg",
        },
      },
    },
    {
      title: "源経基のお墓",
      body: "トレたびによると、ここは経基の屋敷のあとといわれ、本殿の後ろには経基の墓石があります。",
      kata: ["ricchi"],
    },
    {
      title: "かくれた桜の名所",
      body: "ウォーカープラスによると、境内には約30本の桜があり、ソメイヨシノやしだれ桜のほか、鬱金桜や御衣黄など、いろいろな種類があります。太鼓橋や朱色の灯籠と桜がよくにあいます。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "源氏の始まりの宮",
      body: "源経基は「清和源氏」の祖とされます。六孫王神社は「清和源氏発祥の宮」として知られます。",
    },
    {
      title: "満仲の誕生水",
      body: "トレたびによると、境内には、源満仲（みつなか）の「誕生水」とよばれる霊泉があります。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "源経基の屋敷あとといわれる" },
    { key: "文化財", score: 2, why: "指定文化財は資料で確かめられなかった" },
    { key: "歴史の舞台", score: 4, why: "清和源氏発祥の宮" },
    { key: "技", score: 2, why: "資料で確かめられた技の話は少ない" },
    { key: "影響", score: 3, why: "源氏三神社の1つ。桜の名所" },
  ],
  compare: [
    {
      id: "toji",
      text: "東寺も京都駅の近くにある名所です。京都駅から歩いて行ける2つの寺社を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "六孫王神社にまつられている「清和源氏の祖」はだれ？",
      choices: ["源経基", "源頼朝", "源義経", "平清盛"],
      answer: 0,
      reveal: "源経基。清和源氏の祖とされます。",
    },
    {
      id: "m2",
      kind: "find",
      task: "境内の池をさがそう。何という池？",
      choices: ["神龍池", "鏡池", "放生池", "鶴池"],
      answer: 0,
      reveal: "神龍池。龍神の伝説を伝えます。",
    },
    {
      id: "m3",
      kind: "find",
      task: "池にかかる橋は、どんな形？",
      choices: ["太鼓のように丸い", "まっすぐ平ら", "つり橋", "石の飛び石"],
      answer: 0,
      reveal: "太鼓橋。朱色の橋です。",
    },
  ],
  quiz: [
    {
      q: "六孫王神社は、何の発祥の宮として知られますか。",
      a: "清和源氏",
      why: "清和源氏の祖・源経基をまつる。",
    },
    {
      q: "境内の霊泉「誕生水」は、だれの誕生にちなみますか。",
      a: "源満仲",
      why: "トレたびによる。",
    },
    {
      q: "六孫王神社の境内には、桜が約何本ありますか。",
      a: "約30本",
      why: "ウォーカープラスによる。",
    },
  ],
  sources: [
    {
      label: "JR東海「トレたび」京都駅付近エリアの見どころ（2025年）",
      url: "https://www.toretabi.jp/travel_info/entry-23650.html",
    },
    {
      label: "ウォーカープラス「京都駅周辺の桜スポット」（2020年）",
      url: "https://www.walkerplus.com/article/226132/",
    },
    {
      label: "ジョルダン「お花見 六孫王神社」",
      url: "https://sp.jorudan.co.jp/hanami/spot_821.html",
    },
  ],
  checkedAt: "2026-12-05",
};
