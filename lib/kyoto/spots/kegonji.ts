import type { KyotoSpot } from "../types";

// 華厳寺（鈴虫寺、京都市西京区松室）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は観光庁 多言語解説文「華厳寺（鈴虫寺）」（2023年）「華厳寺の概要」（2020年）、ニッポン旅マガジンで確認（2026-12-03）。
// 公式サイトの URL は確かめられなかったので、official は観光庁の解説。鈴虫の数は観光庁の「数千匹」で書く（旅マガジンは5万匹）。
// 鳳潭の生年は資料で分かれるので書かない。いまの住職の名前は書かない。英語版・中国語版だけの記述は使わない。

export const KEGONJI: KyotoSpot = {
  id: "kegonji",
  kind: "tera",
  name: "華厳寺",
  reading: "けごんじ",
  formal: "鈴虫寺",
  hitokoto:
    "一年中、鈴虫の声が聞こえる寺。わらじをはいた「幸福地蔵」が、願いをかなえに家まで来てくれるといわれる。",
  data: [
    ["宗派", "臨済宗"],
    ["はじまり", "1723年（享保8年）、華厳宗の再興をめざした鳳潭が開いた"],
    ["本尊", "大日如来"],
    ["鈴虫", "客殿で数千匹を飼い、一年中鳴かせている"],
    ["幸福地蔵", "山門のわきの、わらじをはいた地蔵"],
    ["場所", "京都市西京区松室"],
  ],
  image: {
    src: "/media/kyoto/kegonji.jpg",
    width: 1280,
    height: 960,
    alt: "こけの上に木と花が植えられた、華厳寺の庭",
    credit: {
      via: "Wikimedia Commons",
      author: "Yanajin33",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Le_Temple_Bouddhiste_Kegon-ji_-_Le_jardin1.jpg",
    },
  },
  official: {
    label: "華厳寺（鈴虫寺）の紹介（観光庁 多言語解説文）",
    url: "https://www.mlit.go.jp/tagengo-db/R5-00187.html",
  },
  points: [
    {
      title: "一年中鳴く鈴虫",
      body: "鈴虫はふつう秋に鳴く虫ですが、この寺では温度・湿度・えさを28年かけて研究し、一年中鳴くように工夫しました。客殿で数千匹が飼われています。",
      kata: ["kurashi"],
    },
    {
      title: "鈴虫説法",
      body: "客殿では、鈴虫の声を聞きながら約30分の説法が行われます。寺の歴史や禅の考え方、仏教のたとえ話が日本語で語られ、お茶と茶菓子が出されます。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/kegonji-p1.jpg",
        width: 1280,
        height: 961,
        alt: "生け垣のむこうに広がる、京都の町と遠くの山",
        caption: "寺から見た京都の町",
        credit: {
          via: "Wikimedia Commons",
          author: "Hyppolyte de Saint-Rambert",
          license: "CC BY 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Kegonji_(Nishikyo_Kyoto)_hdsr_Temple_S5_143.jpg",
        },
      },
    },
    {
      title: "わらじの幸福地蔵",
      body: "山門のわきの幸福地蔵は、ふつうは裸足の地蔵とちがい、わらじをはいています。祈るときに自分の住所を伝えると、地蔵が家まで来て願いをかなえてくれるといわれます。",
      kata: ["butsuzo"],
    },
  ],
  stories: [
    {
      title: "鈴虫で悟った住職",
      body: "第8代住職の台巌は、秋の夜に鈴虫の声を聞いて悟りを開いたといわれます。これをきっかけに、20世紀の中ごろから鈴虫を飼いはじめました。",
    },
    {
      title: "華厳宗から臨済宗へ",
      body: "鳳潭は、奈良時代に中国から伝わった華厳宗をもう一度さかんにしようと、この寺を開きました。住職たちは禅を学びましたが、寺は1868年まで表向きは華厳宗の寺で、そのあと臨済宗の寺になりました。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "1723年に開かれた" },
    {
      key: "文化財",
      score: 2,
      why: "今回の出典では文化財の指定は確かめられなかった",
    },
    { key: "歴史の舞台", score: 2, why: "華厳宗の再興をめざした寺" },
    { key: "技", score: 4, why: "28年かけた、一年中鳴かせる鈴虫の飼育" },
    { key: "影響", score: 4, why: "鈴虫説法と幸福地蔵で知られる" },
  ],
  compare: [
    {
      id: "saihoji",
      text: "西芳寺（苔寺）と華厳寺（鈴虫寺）は、どちらも西京区の寺で、ニックネームで呼ばれます。苔と鈴虫、それぞれの寺の特徴を比べましょう。",
    },
    {
      id: "matsunoo",
      text: "松尾大社も華厳寺も西京区。神社と寺、それぞれの「神の使い」と「鈴虫」の話を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "山門のわきの幸福地蔵の足もとを見よう。何をはいている？",
      choices: ["わらじ", "げた", "くつ", "何もはいていない"],
      answer: 0,
      reveal: "わらじ。願いをかなえに、家まで歩いて来てくれるといわれます。",
    },
    {
      id: "m2",
      kind: "find",
      task: "客殿で耳をすまそう。一年中鳴いている虫は？",
      choices: ["鈴虫", "こおろぎ", "せみ", "まつむし"],
      answer: 0,
      reveal:
        "鈴虫。温度・湿度・えさを28年かけて研究し、一年中鳴くように工夫しました。",
    },
    {
      id: "m3",
      kind: "read",
      task: "幸福地蔵に祈るとき、伝えるとよいとされることは？",
      choices: ["自分の住所", "生まれた年", "好きな食べもの", "家族の人数"],
      answer: 0,
      reveal: "自分の住所。地蔵が家まで来て願いをかなえてくれるといわれます。",
    },
  ],
  quiz: [
    {
      q: "華厳寺が「鈴虫寺」とよばれるのは、どんな工夫をしているからですか。",
      a: "鈴虫を一年中鳴かせている",
      why: "温度・湿度・えさを28年かけて研究した。",
    },
    {
      q: "幸福地蔵が、ほかの多くの地蔵とちがうところは何ですか。",
      a: "わらじをはいている",
      why: "願いをかなえに家まで歩いて来るといわれる。",
    },
    {
      q: "幸福地蔵に祈るとき、伝えるとよいとされることは何ですか。",
      a: "自分の住所",
      why: "地蔵が家まで来て願いをかなえるといわれる。",
    },
  ],
  sources: [
    {
      label: "観光庁 多言語解説文データベース「華厳寺（鈴虫寺）」",
      url: "https://www.mlit.go.jp/tagengo-db/R5-00187.html",
    },
    {
      label: "観光庁 多言語解説文データベース「華厳寺の概要」",
      url: "https://www.mlit.go.jp/tagengo-db/R2-01460.html",
    },
    {
      label: "ニッポン旅マガジン「華厳寺（鈴虫寺）」",
      url: "https://tabi-mag.jp/ky0063/",
    },
  ],
  checkedAt: "2026-12-03",
};
