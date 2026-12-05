import type { KyotoSpot } from "../types";

// 厭離庵（京都市右京区嵯峨二尊院門前善光寺山町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「厭離庵」と、京都観光Navi「秋の特別公開【厭離庵】」で確かめた（2026-12-05）。
// ふだんは非公開なので、そのことを先に書き、ミッションは「読む」だけにする。
// 江戸時代中期のことは、寺院の案内は「冷泉家が修復」、特別公開の案内は「建立」と書くので、出典名をつけて書く。
// 座標が確かめられないので geo.ts には入れない。料金・時間は書かない。

export const ENRIAN: KyotoSpot = {
  id: "enrian",
  kind: "tera",
  name: "厭離庵",
  reading: "えんりあん",
  hitokoto:
    "嵯峨にある寺。藤原定家の山荘（小倉山荘）の跡で、定家が「百人一首」を選んだ所と伝わる。ふだんは非公開で、秋に特別公開される。",
  data: [
    ["ゆかり", "藤原定家の小倉山荘の跡"],
    ["寺の名前", "霊元天皇（法皇）からさずかる"],
    ["拝観", "ふだんは非公開（秋に特別公開）"],
    ["場所", "京都市右京区嵯峨二尊院門前善光寺山町"],
  ],
  image: {
    src: "/media/kyoto/enrian.jpg",
    width: 1280,
    height: 827,
    alt: "木々にかこまれた、閉じた木の門",
    credit: {
      via: "Wikimedia Commons",
      author: "Braveheart",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:%E5%8E%AD%E9%9B%A2%E5%BA%B5,_Kyoto_03.jpg",
    },
  },
  official: {
    label: "京都観光Navi「厭離庵」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=512",
  },
  tour: [
    {
      src: "/media/kyoto/enrian-t1.jpg",
      width: 853,
      height: 1280,
      alt: "細い道の入口に立つ、寺の名をきざんだ石柱",
      caption: "道の入口",
      credit: {
        via: "Wikimedia Commons",
        author: "Braveheart",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E5%8E%AD%E9%9B%A2%E5%BA%B5,_Kyoto_01.jpg",
      },
    },
    {
      src: "/media/kyoto/enrian-t2.jpg",
      width: 853,
      height: 1280,
      alt: "竹の垣にはさまれた、細い石の道",
      caption: "竹の道",
      credit: {
        via: "Wikimedia Commons",
        author: "Braveheart",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:%E5%8E%AD%E9%9B%A2%E5%BA%B5,_Kyoto_02.jpg",
      },
    },
  ],
  points: [
    {
      title: "百人一首のふるさと",
      body: "京都観光Naviによると、厭離庵は藤原定家の小倉山荘の跡で、定家が百人一首を選んだ所と伝えられます。秋の特別公開の案内では、百人一首は、この山荘の襖をかざっていた「小倉山荘色紙和歌」がもとになっていると書かれています。",
      kata: ["sakuhin"],
    },
    {
      title: "茶室「時雨亭」と定家塚",
      body: "京都観光Naviによると、境内には書院のほか、茶席の「時雨亭」や「定家塚」があります。特別公開の案内によると、時雨亭は大正時代に、定家の山荘の名前をとって建てられました。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "荒れては、よみがえる",
      body: "京都観光Naviによると、定家の山荘の跡は、のちに荒れはて、江戸時代中期に冷泉家が修復し、霊元法皇から「厭離庵」の名をさずかりました（特別公開の案内では「江戸中期に建立」）。その後ふたたびおとろえ、明治時代に復興しました。",
    },
    {
      title: "尼寺になる",
      body: "京都観光Naviによると、1910年（明治43年）に仏堂と庫裏が建てられ、山岡鉄舟の娘・素心尼が住職となってから、尼寺になりました。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "藤原定家の山荘の跡" },
    { key: "文化財", score: 3, why: "定家塚と時雨亭" },
    { key: "歴史の舞台", score: 5, why: "百人一首を選んだ所と伝わる" },
    { key: "技", score: 3, why: "茶室の時雨亭と書院" },
    { key: "影響", score: 4, why: "百人一首ゆかりの寺として知られる" },
  ],
  compare: [
    {
      id: "nisonin",
      text: "二尊院も嵯峨の、厭離庵の近くにある寺です。",
    },
    {
      id: "jojakkoji",
      text: "常寂光寺も嵯峨にある寺です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "厭離庵は、だれの山荘の跡？",
      choices: ["藤原定家", "紫式部", "清少納言", "西行"],
      answer: 0,
      reveal: "藤原定家。小倉山荘の跡です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "定家が選んだと伝わる歌の集まりは？",
      choices: ["百人一首", "万葉集", "古今和歌集", "源氏物語"],
      answer: 0,
      reveal: "百人一首です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "大正時代に建てられた茶室の名前は？",
      choices: ["時雨亭", "観月亭", "図南亭", "待庵"],
      answer: 0,
      reveal: "時雨亭。定家の山荘の名前からとられました。",
    },
  ],
  quiz: [
    {
      q: "厭離庵の名前をさずけたのはだれですか。",
      a: "霊元天皇（法皇）",
      why: "京都観光Naviによる。",
    },
    {
      q: "1910年に住職となり、厭離庵を尼寺にしたのはだれですか。",
      a: "素心尼（山岡鉄舟の娘）",
      why: "京都観光Naviによる。",
    },
    {
      q: "厭離庵がふだんと違って見られるのは、どの季節ですか。",
      a: "秋（特別公開）",
      why: "ふだんは非公開。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「厭離庵」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=512",
    },
    {
      label: "京都観光Navi「秋の特別公開【厭離庵】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=12715",
    },
  ],
  checkedAt: "2026-12-05",
};
