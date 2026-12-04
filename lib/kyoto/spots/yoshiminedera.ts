import type { KyotoSpot } from "../types";

// 善峯寺（京都市西京区大原野）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は観光庁 多言語解説文「善峯寺」、るるぶ&more.（紅葉）、じゃらんで確認（2026-12-03）。
// 公式サイトは今回の資料で確かめられなかったので、official は観光庁の解説にする。多宝塔の指定は資料にないので書かない。

export const YOSHIMINEDERA: KyotoSpot = {
  id: "yoshiminedera",
  kind: "tera",
  name: "善峯寺",
  reading: "よしみねでら",
  hitokoto:
    "西山の中腹、標高350mから京都盆地を見わたす寺。長さ約37mの「遊龍の松」は国の天然記念物。",
  data: [
    ["宗派", "天台宗"],
    ["はじまり", "1029年（長元2年）、比叡山の僧・源算が開いた"],
    ["本尊", "千手観音（11世紀の作とされる）"],
    ["札所", "西国三十三所の第20番"],
    ["遊龍の松", "樹齢600年以上の五葉松。全長約37m。国の天然記念物"],
    ["場所", "京都市西京区大原野"],
  ],
  image: {
    src: "/media/kyoto/yoshiminedera.jpg",
    width: 1280,
    height: 853,
    alt: "善峯寺から見た紅葉の山と、遠くの京都盆地",
    credit: {
      via: "Wikimedia Commons",
      author: "KimonBerlin",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Yoshimine-dera_(8256328292).jpg",
    },
  },
  official: {
    label: "善峯寺の紹介（観光庁 多言語解説文）",
    url: "https://www.mlit.go.jp/tagengo-db/R5-00174.html",
  },
  tour: [
    {
      src: "/media/kyoto/yoshiminedera-t1.jpg",
      width: 1280,
      height: 960,
      alt: "屋根の広がった、六角形の小さなお堂",
      caption: "けいしょう殿",
      credit: {
        via: "Wikimedia Commons",
        author: "Yanajin33",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Yoshimine-dera_Temple_-_Keish%C3%B4-den.jpg",
      },
    },
    {
      src: "/media/kyoto/yoshiminedera-t2.jpg",
      width: 1280,
      height: 960,
      alt: "石垣の上から細く水が落ち、下に池がある",
      caption: "青蓮の滝",
      credit: {
        via: "Wikimedia Commons",
        author: "Yanajin33",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Yoshimine-dera_Temple_-_Waterfall_of_Sh%C3%B4ren.jpg",
      },
    },
    {
      src: "/media/kyoto/yoshiminedera-t3.jpg",
      width: 1280,
      height: 960,
      alt: "境内の小さな稲荷の社",
      caption: "稲荷大明神",
      credit: {
        via: "Wikimedia Commons",
        author: "Yanajin33",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Yoshimine-dera_Temple_-_Inari.jpg",
      },
    },
  ],
  points: [
    {
      title: "地をはう龍の松",
      body: "遊龍の松は樹齢600年以上の五葉松で、木の支えにそって横に長くのび、石段の上を通ります。全長は約37mで、国の天然記念物です。",
      kata: ["niwa"],
    },
    {
      title: "京都盆地を見わたす",
      body: "善峯寺は西山の中腹、標高350mのあたりにあり、寺の中のいくつもの場所から京都の町を見わたせます。境内は約10ヘクタール（約3万坪）あります。",
      kata: ["ricchi"],
    },
    {
      title: "桂昌院の寄進",
      body: "応仁の乱で多くの建物が焼けましたが、徳川5代将軍綱吉の母・桂昌院が、お堂の建立のための資金や調度品を寄進し、復興に力をつくしました。いまの建物の多くは、このころの再建とされます。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "イノシシが平らにした土地",
      body: "言い伝えでは、源算が神のお告げを受け、イノシシが岩をくだいて土地を平らにしたといいます。源算は千手観音像を彫り、小さなお堂にまつりました。",
    },
    {
      title: "花の寺",
      body: "春は約100本の桜（最も古いしだれ桜は桂昌院が植えたと伝わる）、初夏は数千株のあじさい、秋は紅葉と、季節ごとに花が見られます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "1029年に開かれた" },
    { key: "文化財", score: 3, why: "遊龍の松が国の天然記念物" },
    { key: "歴史の舞台", score: 3, why: "応仁の乱で焼け、桂昌院が復興" },
    { key: "技", score: 4, why: "横に37mのびる松と、山の上の伽藍" },
    { key: "影響", score: 4, why: "西国三十三所の第20番札所" },
  ],
  compare: [
    {
      id: "imamiya",
      text: "今宮神社も善峯寺も、桂昌院が復興に力をつくしました。将軍の母が支えた寺社を比べましょう。",
    },
    {
      id: "mimurotoji",
      text: "三室戸寺は西国三十三所の第10番、善峯寺は第20番。どちらも季節の花で知られる観音の寺です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "「遊龍の松」を、はしからはしまで歩いて見よう。全長はおよそ何m？",
      choices: ["約7m", "約17m", "約37m", "約100m"],
      answer: 2,
      reveal: "約37m。横に長くのびる五葉松で、国の天然記念物です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。遊龍の松の樹齢は？",
      choices: ["100年以上", "300年以上", "600年以上", "2000年以上"],
      answer: 2,
      reveal: "600年以上。木の支えにそって横にのび、石段の上を通ります。",
    },
    {
      id: "m3",
      kind: "read",
      task: "応仁の乱のあと、復興を助けた徳川綱吉の母はだれ？",
      choices: ["桂昌院", "北政所", "春日局", "天璋院"],
      answer: 0,
      reveal: "桂昌院。お堂を建てるための資金や調度品を寄進しました。",
    },
  ],
  quiz: [
    {
      q: "国の天然記念物の「遊龍の松」は、全長が約何mありますか。",
      a: "約37m",
      why: "樹齢600年以上の五葉松が横にのびる。",
    },
    {
      q: "応仁の乱のあと、善峯寺の復興を助けた徳川綱吉の母はだれですか。",
      a: "桂昌院",
      why: "いまの建物の多くは、このころの再建。",
    },
    {
      q: "善峯寺は西国三十三所の第何番の札所ですか。",
      a: "第20番",
      why: "本尊は千手観音。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「善峯寺」",
      url: "https://www.mlit.go.jp/tagengo-db/R5-00174.html",
    },
    {
      label: "るるぶ&more.「善峯寺」紅葉",
      url: "https://rurubu.jp/andmore/spot/80027378/koyo",
    },
    {
      label: "じゃらん「善峯寺」周辺スポット",
      url: "https://www.jalan.net/kankou/spt_guide000000203472/spot/",
    },
  ],
  checkedAt: "2026-12-03",
};
