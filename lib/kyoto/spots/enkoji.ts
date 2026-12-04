import type { KyotoSpot } from "../types";

// 圓光寺（京都市左京区一乗寺）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は文化遺産オンライン（伏見版木活字）、ニッポン旅マガジン、るるぶ&more.、京都観光Navi（紅葉情報）で確認（2026-12-03）。公式サイトの URL は京都観光Navi の掲載による。
// 木活字の数は文化遺産オンラインの「5万2千個余」で書く（ほかの資料は5万・5万4千）。「日本最古」は文化遺産オンラインにないので書かない。
// 1667年の移転と家康の墓はニッポン旅マガジンだけなので「とされる／伝わる」で書く。テレビ番組の名前は書かない。

export const ENKOJI: KyotoSpot = {
  id: "enkoji",
  kind: "tera",
  name: "圓光寺",
  reading: "えんこうじ",
  hitokoto:
    "徳川家康の命で、学校の役割をもつ寺として伏見に開かれた。家康から授かった木の活字5万個あまりが、重要文化財として残る。",
  data: [
    ["宗派", "臨済宗南禅寺派"],
    ["はじまり", "1601年（慶長6年）、家康の命で閑室元佶が伏見に開いた"],
    ["いまの場所へ", "1667年（寛文7年）に移ったとされる"],
    [
      "伏見版木活字",
      "サクラ材の木活字5万2千個あまり。重要文化財（1992年指定）",
    ],
    ["庭", "十牛之庭（池泉回遊式）と奔龍庭（枯山水）"],
    ["場所", "京都市左京区一乗寺"],
  ],
  image: {
    src: "/media/kyoto/enkoji.jpg",
    width: 1280,
    height: 960,
    alt: "圓光寺の門へ続く石だたみの参道と苔の庭",
    credit: {
      via: "Wikimedia Commons",
      author: "Naokijp",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Enkō-ji,_Main_Gate_01.jpg",
    },
  },
  official: {
    label: "圓光寺 公式サイト（拝観の案内はこちら）",
    url: "https://www.enkouji.jp/",
  },
  points: [
    {
      title: "木でつくった活字",
      body: "家康から授かった木活字で、『孔子家語』『貞観政要』などの中国の書物が印刷され、「伏見版」とよばれました。活字はサクラ材に文字を彫ったもので、本文用・注用・カタカナ・記号があり、5万2千個あまりが残っています。",
      kata: ["sakuhin", "kurashi"],
    },
    {
      title: "牛をさがす庭",
      body: "十牛之庭は、禅の修行の道のりを牛にたとえた『十牛図』をもとにした池泉回遊式の庭で、苔と紅葉で知られます。書院に座ってながめます。水琴窟の澄んだ音も聞けます。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/enkoji-p1.jpg",
        width: 1280,
        height: 853,
        alt: "書院の中から見た庭。柱のむこうに、赤やオレンジのもみじが広がる",
        caption: "書院から見た十牛之庭",
        credit: {
          via: "Wikimedia Commons",
          author: "lumoplank",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Enko-ji,_Kyoto_-_Enkoji7725.jpg",
        },
      },
    },
    {
      title: "白砂の雲海と龍",
      body: "奔龍庭は2013年につくられた枯山水で、白砂を雲海に見立て、石組で龍を表しています。龍の頭や背中の石柱には、寺の井戸の部材が使われています。",
      kata: ["niwa", "sakuhin"],
    },
  ],
  stories: [
    {
      title: "学校だった寺",
      body: "開山の閑室元佶は、足利学校の第九代の庠主（学校の長）をつとめた人です。のちに徳川家康に仕え、1601年、家康の命で、学校の役割をもつ寺を伏見に開きました。",
    },
    {
      title: "家康をまつる東照宮",
      body: "境内には家康をまつる東照宮があり、家康の歯をうめたと伝わる墓もあります。ここから京都の町を見わたせるとされます。",
      image: {
        src: "/media/kyoto/enkoji-s1.jpg",
        width: 1280,
        height: 853,
        alt: "しだれ桜のむこうに、京都の町と遠くの山が見える",
        caption: "境内から見た京都の町",
        credit: {
          via: "Wikimedia Commons",
          author: "Ita140188",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Enk%C5%8D-ji,_Kyoto_Gardens_12.jpg",
        },
      },
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1601年に開かれた" },
    {
      key: "文化財",
      score: 4,
      why: "伏見版木活字が重要文化財",
    },
    { key: "歴史の舞台", score: 4, why: "家康の命で開かれた学校の寺" },
    { key: "技", score: 4, why: "サクラ材に彫った5万個あまりの活字" },
    { key: "影響", score: 4, why: "伏見版の書物を出版した" },
  ],
  compare: [
    {
      id: "shisendo",
      text: "詩仙堂と圓光寺は、どちらも一乗寺にあります。石川丈山も閑室元佶も家康に仕えた人。2人の寺を比べましょう。",
    },
    {
      id: "manshuin",
      text: "曼殊院と圓光寺は、どちらも一乗寺の寺。白砂の枯山水を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "書院にすわって「十牛之庭」をながめよう。庭の名前のもとになった動物は？",
      choices: ["牛", "馬", "鹿", "虎"],
      answer: 0,
      reveal:
        "牛。禅の修行の道のりを牛にたとえた『十牛図』をもとにした庭です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。木活字は何の木でできている？",
      choices: ["サクラ", "ヒノキ", "スギ", "ケヤキ"],
      answer: 0,
      reveal: "サクラ。家康から授かった木活字で、中国の書物が印刷されました。",
    },
    {
      id: "m3",
      kind: "read",
      task: "残っている木活字は、およそ何個？",
      choices: ["約520個", "約5200個", "約5万2千個", "約52万個"],
      answer: 2,
      reveal: "5万2千個あまり。本文用・注用・カタカナ・記号があります。",
    },
  ],
  quiz: [
    {
      q: "家康から授かった木活字で印刷された書物は、何とよばれますか。",
      a: "伏見版",
      why: "『孔子家語』『貞観政要』などが出版された。",
    },
    {
      q: "伏見版の木活字は、何の木でできていますか。",
      a: "サクラ",
      why: "サクラ材に文字を彫っている。",
    },
    {
      q: "十牛之庭は、禅の修行の道のりを何にたとえていますか。",
      a: "牛",
      why: "『十牛図』をもとにした庭。",
    },
  ],
  sources: [
    {
      label: "文化遺産オンライン（文化庁）「伏見版木活字」",
      url: "https://online.bunka.go.jp/db/heritages/detail/198666",
    },
    {
      label: "ニッポン旅マガジン「圓光寺」",
      url: "https://tabi-mag.jp/ky0034/",
    },
    {
      label: "るるぶ&more.「圓光寺」",
      url: "https://rurubu.jp/andmore/spot/80026157/",
    },
    {
      label: "京都観光Navi（京都市観光協会）紅葉情報「圓光寺」",
      url: "https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1179",
    },
  ],
  checkedAt: "2026-12-03",
};
