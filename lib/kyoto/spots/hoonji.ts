import type { KyotoSpot } from "../types";

// 報恩寺（京都市上京区小川通寺之内下ル射場町。鳴虎の寺）。千本釈迦堂の「大報恩寺（daihoonji）」とは別の寺。
// 世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、観光庁 多言語解説文「報恩寺」、京都観光Navi（除夜の鐘 2026年）、京都市の西陣地域の資料で確かめた（2026-12-05）。
// 公式サイトは資料にないので、観光庁の解説を入口にする。山号・創建の年・創建者は資料にないので書かない。
// 撞かずの鐘の言い伝えの中身は資料にないので書かない（「撞かずの鐘」と伝わる、まで）。鐘の写真は Commons になかった。
// 「京都人の密かな愉しみ」第1シリーズのロケ地一覧（位置からの推定、と注記ずみ）からリンクする。料金・時間は書かない。

export const HOONJI: KyotoSpot = {
  id: "hoonji",
  kind: "tera",
  name: "報恩寺",
  reading: "ほうおんじ",
  hitokoto:
    "上京区の小川通にある浄土宗の寺。秀吉が持ち帰ったら夜に鳴いたので返した、と伝わる虎の絵「鳴虎」で知られる。鐘は重要文化財。",
  data: [
    ["宗派", "浄土宗"],
    ["いまの場所", "16世紀の後半から"],
    ["寺宝", "鳴虎図（中国の宋の時代にえがかれたとされる虎の絵）"],
    ["文化財", "鐘が重要文化財"],
    ["場所", "京都市上京区（小川通寺之内下ル）"],
  ],
  image: {
    src: "/media/kyoto/hoonji.jpg",
    width: 1280,
    height: 960,
    alt: "瓦屋根の門と、その奥の石だたみ",
    credit: {
      via: "Wikimedia Commons",
      author: "Brakeet",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Houon-ji_Kamigyo-ku_002.jpg",
    },
  },
  official: {
    label: "観光庁 多言語解説文データベース「報恩寺」",
    url: "https://www.mlit.go.jp/tagengo-db/R2-01450.html",
  },
  tour: [
    {
      src: "/media/kyoto/hoonji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "瓦屋根の入り口と白いかべの建物",
      caption: "境内の建物",
      credit: {
        via: "Wikimedia Commons",
        author: "Brakeet",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Houon-ji_Kamigyo-ku_005.jpg",
      },
    },
    {
      src: "/media/kyoto/hoonji-t2.jpg",
      width: 1280,
      height: 960,
      alt: "木々にかこまれた、飛び石のある庭",
      caption: "境内の庭",
      credit: {
        via: "Wikimedia Commons",
        author: "Brakeet",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Houon-ji_Kamigyo-ku_004.jpg",
      },
    },
  ],
  points: [
    {
      title: "夜に鳴いた虎の絵",
      body: "いちばん大切な寺宝は、中国の宋の時代にえがかれたとされる虎の絵「鳴虎」です。1501年に後柏原天皇が寺におくりました。ほんものは、寅年の1月1日〜3日だけ、12年に1度公開されます。複製は、予約をすれば1年じゅう見られます。",
      kata: ["sakuhin"],
      image: {
        src: "/media/kyoto/hoonji-p0.jpg",
        width: 960,
        height: 1280,
        alt: "道ばたに立つ、寺の名をきざんだ石の柱",
        caption: "「鳴虎 報恩寺」ときざまれた石の柱",
        credit: {
          via: "Wikimedia Commons",
          author: "Brakeet",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Houon-ji_Kamigyo-ku_001.jpg",
        },
      },
    },
    {
      title: "重要文化財の鐘",
      body: "寺の鐘は国の重要文化財です。京都市の資料は「撞かずの鐘」の伝説がある鐘と紹介しています。京都観光Naviは、いまも使われている鐘として京都でいちばん古いと紹介していて、大みそかには除夜の鐘がつかれます。",
      kata: ["kurashi"],
    },
    {
      title: "小川通の寺",
      body: "寺は、上京区の小川通にあります。観光庁の解説によると、16世紀の後半から、いまの場所にあります。",
      kata: ["ricchi"],
    },
  ],
  stories: [
    {
      title: "秀吉と鳴虎",
      body: "観光庁の解説によると、虎の絵を気に入った豊臣秀吉は、絵を自分の屋敷に持ち帰りました。ところが、床の間にかけると、夜に虎がほえているように感じてねむれず、すぐに報恩寺へ返したと伝わります。京都市の資料は、絵が聚楽第で毎夜鳴いたと書いています。",
    },
    {
      title: "天皇がおくった絵",
      body: "1501年、後柏原天皇は鳴虎の絵を寺におくり、同じ年、寺を大きくするよう命じたとされます。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "16世紀の後半からいまの場所にある" },
    { key: "文化財", score: 4, why: "鐘が重要文化財。宋の時代の虎の絵" },
    { key: "歴史の舞台", score: 4, why: "後柏原天皇と豊臣秀吉の話がのこる" },
    { key: "技", score: 3, why: "宋の時代にえがかれたとされる虎の絵" },
    { key: "影響", score: 3, why: "12年に1度の公開と、除夜の鐘" },
  ],
  compare: [
    {
      id: "daihoonji",
      text: "千本釈迦堂の大報恩寺とは名前が似ていますが、別の寺です。2つの寺を比べましょう。",
    },
    {
      id: "chionin",
      text: "知恩院も浄土宗の寺で、大みそかの除夜の鐘で知られます。2つの寺の鐘を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "入り口の石の柱を見よう。寺の名前の上に、何ときざまれている？",
      choices: ["鳴虎", "鳴龍", "飛龍", "白虎"],
      answer: 0,
      reveal: "鳴虎。寺宝の虎の絵の名前です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "鳴虎の絵のほんものが公開されるのは、何年に1度？",
      choices: ["12年に1度", "毎年", "6年に1度", "100年に1度"],
      answer: 0,
      reveal: "12年に1度。寅年の1月1日〜3日だけです。",
    },
    {
      id: "m3",
      kind: "read",
      task: "鳴虎の絵を持ち帰ったけれど、ねむれずに返したと伝わる人はだれ？",
      choices: ["豊臣秀吉", "織田信長", "徳川家康", "足利義満"],
      answer: 0,
      reveal: "豊臣秀吉。夜に虎がほえているように感じたと伝わります。",
    },
  ],
  quiz: [
    {
      q: "報恩寺は何という宗派の寺ですか。",
      a: "浄土宗",
      why: "観光庁の解説による。",
    },
    {
      q: "1501年に鳴虎の絵を寺におくった天皇はだれですか。",
      a: "後柏原天皇",
      why: "同じ年、寺を大きくするよう命じたとされる。",
    },
    {
      q: "報恩寺で、国の重要文化財になっているものは何ですか。",
      a: "鐘",
      why: "「撞かずの鐘」の伝説がある鐘。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「報恩寺」",
      url: "https://www.mlit.go.jp/tagengo-db/R2-01450.html",
    },
    {
      label: "京都観光Navi「除夜の鐘」（2026年）",
      url: "https://ja.kyoto.travel/event/single.php?event_id=7062",
    },
    {
      label: "京都市の地域の資料（上京区）",
      url: "https://www.city.kyoto.lg.jp/bunshi/cmsfiles/contents/0000148/148088/19-03.pdf",
    },
  ],
  checkedAt: "2026-12-05",
};
