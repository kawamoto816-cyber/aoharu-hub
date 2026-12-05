import type { KyotoSpot } from "../types";

// 本満寺（京都市上京区寺町通今出川上ル。出町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、日蓮宗の寺院ページ「本満寺」（公式）、京都観光Navi（しだれ桜ライトアップ観賞会 2026年）、OZmall（2022年）で確かめた（2026-12-05）。
// 正式な名は、公式ページに「広布山 本満寺」と「広宣流布山 本願満足寺」の2つの書き方があるので、表の「広布山 本満寺」を使い、もう1つも書く。
// 創建した人・最初の場所は資料にないので書かない。円山公園の桜との「姉妹樹」・重要文化財・本尊は OZmall だけなので出典名をつける。
// 山脇東洋の墓は、読んだ資料にないので書かない。しだれ桜の写真は Commons で見つからなかったので、門と境内の写真にする。
// 「京都人の密かな愉しみ」第1シリーズのロケ地一覧からリンクする。料金・時間は書かない。

export const HONMANJI: KyotoSpot = {
  id: "honmanji",
  kind: "tera",
  name: "本満寺",
  reading: "ほんまんじ",
  formal: "広布山 本満寺（広宣流布山 本願満足寺とも）",
  hitokoto:
    "出町の寺町通にある日蓮宗の寺。樹齢90年におよぶ、大きなしだれ桜で知られ、春には京都の春を告げる桜として多くの人がおとずれる。",
  data: [
    ["宗派", "日蓮宗"],
    ["始まり", "1410年（応永17年、室町時代）"],
    ["いまの場所へ", "1539年（天文8年）"],
    ["しだれ桜", "樹齢90年におよぶ"],
    ["場所", "京都市上京区（寺町通今出川上ル。出町）"],
  ],
  image: {
    src: "/media/kyoto/honmanji.jpg",
    width: 1280,
    height: 850,
    alt: "瓦屋根の山門と、その奥の境内",
    credit: {
      via: "Wikimedia Commons",
      author: "Bittercup",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Honmanji.jpg",
    },
  },
  official: {
    label: "日蓮宗 寺院ページ「本満寺」",
    url: "https://temple.nichiren.or.jp/5011024-honmanji/",
  },
  tour: [
    {
      src: "/media/kyoto/honmanji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "木々と植えこみ、石灯籠のある境内",
      caption: "境内の木々",
      credit: {
        via: "Wikimedia Commons",
        author: "Brakeet",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Honman-ji_Kyoto_005.jpg",
      },
    },
    {
      src: "/media/kyoto/honmanji-t2.jpg",
      width: 1280,
      height: 960,
      alt: "瓦屋根の大きなお堂",
      caption: "境内のお堂",
      credit: {
        via: "Wikimedia Commons",
        author: "Brakeet",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Honman-ji_Kyoto_008.jpg",
      },
    },
  ],
  points: [
    {
      title: "京の春を告げるしだれ桜",
      body: "庭には、樹齢90年におよぶ大きなしだれ桜があります。京都観光Naviは、京都の春を告げる桜として紹介しています。OZmallによると、円山公園の有名なしだれ桜の「姉妹樹」とされ、寺のシンボルになっています。",
      kata: ["niwa"],
    },
    {
      title: "出町の妙見さん",
      body: "OZmallによると、本満寺は、京都の十二支の妙見さんをめぐる「洛陽十二支妙見めぐり」の1つで、「出町の妙見さん」とよばれます。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/honmanji-p1.jpg",
        width: 1280,
        height: 960,
        alt: "通りぞいの白いへいと、寺の名をきざんだ石の柱",
        caption: "寺町通ぞいの入り口",
        credit: {
          via: "Wikimedia Commons",
          author: "Brakeet",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Honman-ji_Kyoto_001.jpg",
        },
      },
    },
    {
      title: "寺町通の門",
      body: "寺町通に面した門をくぐると、木々のしげる境内が広がります。しだれ桜のほか、ソメイヨシノや八重桜、牡丹、秋の紅葉も見られます。",
      kata: ["ricchi"],
      image: {
        src: "/media/kyoto/honmanji-p2.jpg",
        width: 1280,
        height: 960,
        alt: "緑の木々の向こうに立つ門",
        caption: "門",
        credit: {
          via: "Wikimedia Commons",
          author: "Brakeet",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Honman-ji_Kyoto_003.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "争いをのがれて堺へ",
      body: "公式ページによると、本満寺は1410年に建てられました。1536年、宗派どうしの争い（天文法難）で大阪の堺へのがれ、1539年にいまの場所に移って建て直されました。そのあと後奈良天皇の勅願寺となり、大いに栄えました。",
    },
    {
      title: "将軍の病気がなおるように",
      body: "1751年、8代将軍・徳川吉宗の病気がなおるようにいのり、効きめがあったとされます。それから、将軍家の祈願所になりました。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1410年に建てられた" },
    {
      key: "文化財",
      score: 3,
      why: "OZmallによると、寺宝のお経が国の重要文化財",
    },
    {
      key: "歴史の舞台",
      score: 4,
      why: "天文法難、後奈良天皇の勅願寺、将軍家の祈願所",
    },
    { key: "技", score: 3, why: "樹齢90年のしだれ桜の庭" },
    {
      key: "影響",
      score: 4,
      why: "京都の春を告げる桜として多くの人がおとずれる",
    },
  ],
  compare: [
    {
      id: "bishamondo",
      text: "毘沙門堂にも、樹齢150年をこえるしだれ桜があります。2つの寺のしだれ桜を比べましょう。",
    },
    {
      id: "honpoji",
      text: "本法寺も日蓮宗の寺です。同じ宗派の2つの寺の、歴史と境内を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "庭の大きな桜を見よう。どんな形の桜？",
      choices: [
        "枝が下にたれるしだれ桜",
        "まっすぐ上にのびる桜",
        "小さな鉢植えの桜",
        "花のない桜",
      ],
      answer: 0,
      reveal: "しだれ桜。樹齢90年におよぶ大きな桜です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "寺の前の通りの名前をさがそう。",
      choices: ["寺町通", "河原町通", "烏丸通", "堀川通"],
      answer: 0,
      reveal: "寺町通。今出川通から少し北にあります。",
    },
    {
      id: "m3",
      kind: "read",
      task: "本満寺は何という宗派の寺？",
      choices: ["日蓮宗", "浄土宗", "臨済宗", "真言宗"],
      answer: 0,
      reveal: "日蓮宗。",
    },
  ],
  quiz: [
    {
      q: "本満寺が建てられたのは、何年ですか。",
      a: "1410年（応永17年）",
      why: "室町時代。1539年にいまの場所に移った。",
    },
    {
      q: "1751年、本満寺が病気がなおるようにいのった将軍はだれですか。",
      a: "徳川吉宗（8代将軍）",
      why: "それから将軍家の祈願所になった。",
    },
    {
      q: "本満寺のしだれ桜の樹齢は、およそ何年ですか。",
      a: "約90年",
      why: "公式ページに「樹齢90年におよぶしだれ桜」とある。",
    },
  ],
  sources: [
    {
      label: "日蓮宗 寺院ページ「本満寺」",
      url: "https://temple.nichiren.or.jp/5011024-honmanji/",
    },
    {
      label: "京都観光Navi「しだれ桜ライトアップ観賞会【本満寺】」（2026年）",
      url: "https://ja.kyoto.travel/event/single.php?event_id=14131",
    },
    {
      label: "OZmall「本満寺」（2022年）",
      url: "https://www.ozmall.co.jp/travel/kyoto/kyoto/kamigyo/29782/",
    },
  ],
  checkedAt: "2026-12-05",
};
