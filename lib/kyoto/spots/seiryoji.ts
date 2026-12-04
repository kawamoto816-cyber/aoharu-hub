import type { KyotoSpot } from "../types";

// 清凉寺（嵯峨釈迦堂、京都市右京区嵯峨）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実はニッポン旅マガジン、Discover Japan（2024年の記事）、京都観光Navi（霊宝館の公開）で確認（2026-12-03）。公式サイトの URL は京都観光Navi の掲載による。
// 奝然の帰国年（986／987年）と寺の成立の書き方は資料で分かれるので、年は「10世紀の末」にとどめる。
// 観光庁の PDF は別の寺の内容だったので使わない。お松明式は資料になく書かない。

export const SEIRYOJI: KyotoSpot = {
  id: "seiryoji",
  kind: "tera",
  name: "清凉寺",
  reading: "せいりょうじ",
  formal: "嵯峨釈迦堂",
  hitokoto:
    "インド・中国・日本と伝わったとされる「三国伝来」の釈迦如来像をまつる寺。像の中からは絹でつくった五臓六腑が見つかった。",
  data: [
    ["宗派", "浄土宗"],
    ["もとの地", "源融の山荘「棲霞観」。896年に棲霞寺となる"],
    ["本尊", "釈迦如来立像（国宝）。奝然が宋から持ち帰った"],
    ["本堂", "1701年の再建。京都府の文化財"],
    ["霊宝館", "春（4〜5月）と秋（10〜11月）に特別公開"],
    ["場所", "京都市右京区嵯峨"],
  ],
  image: {
    src: "/media/kyoto/seiryoji.jpg",
    width: 1280,
    height: 711,
    alt: "青空の下に立つ、清凉寺の二階建ての大きな門",
    credit: {
      via: "Wikimedia Commons",
      author: "Zairon",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Kyoto_Seiryo-ji_3.jpg",
    },
  },
  official: {
    label: "清凉寺 公式サイト（拝観の案内はこちら）",
    url: "http://seiryoji.or.jp/precincts.html",
  },
  points: [
    {
      title: "三国伝来の釈迦像",
      body: "本尊の釈迦如来立像は国宝です。インドの優填王が、生きている釈迦の37歳の姿を栴檀の木で彫らせたとされる像を、奝然が宋で写させて持ち帰りました。インド・中国・日本と伝わったことから「三国伝来の釈迦像」とよばれ、この像をまねた「清凉寺式釈迦像」が約100体あるとされます。",
      kata: ["butsuzo", "sakuhin"],
    },
    {
      title: "像の中の五臓六腑",
      body: "1953年、釈迦如来像の中から、絹でつくった五臓六腑が見つかりました。ほかにも経典や版画などが納められていました。この像は「生身の釈迦如来」ともよばれます。",
      kata: ["butsuzo"],
    },
    {
      title: "光源氏の顔の阿弥陀",
      body: "霊宝館には、もとの棲霞寺の本尊だった国宝の阿弥陀三尊像があります。源融がモデルとされ、「光源氏うつし顔」と伝えられます。霊宝館は春と秋に特別公開されます。",
      kata: ["butsuzo"],
    },
  ],
  stories: [
    {
      title: "源融の山荘から",
      body: "この地は、嵯峨天皇の皇子で、光源氏のモデルとされる源融の山荘「棲霞観」でした。源融の死後、896年に阿弥陀三尊像がまつられ、棲霞寺となりました。10世紀の末、宋から帰った奝然の釈迦像がこの寺に安置され、のちに清凉寺が建てられました。",
    },
    {
      title: "桂昌院の復興",
      body: "応仁の乱や嵯峨の大火で建物を失いましたが、徳川綱吉の母・桂昌院の願いで復興しました。いまの本堂は1701年の再建です。",
      image: {
        src: "/media/kyoto/seiryoji-s1.jpg",
        width: 1280,
        height: 960,
        alt: "青空の下、松の木と瓦屋根のお堂がならぶ境内",
        caption: "境内のお堂",
        credit: {
          via: "Wikimedia Commons",
          author: "Mti",
          license: "CC BY-SA 3.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Seiry%C5%8Dji_No,1.JPG",
        },
      },
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "896年に棲霞寺となった" },
    {
      key: "文化財",
      score: 5,
      why: "釈迦如来立像と阿弥陀三尊像が国宝",
    },
    { key: "歴史の舞台", score: 4, why: "源融の山荘と奝然の宋への旅" },
    { key: "技", score: 5, why: "宋で造られた釈迦像と、中の絹の五臓六腑" },
    { key: "影響", score: 5, why: "清凉寺式釈迦像が約100体あるとされる" },
  ],
  compare: [
    {
      id: "daikakuji",
      text: "大覚寺も清凉寺も嵯峨の寺。嵯峨天皇とのつながりを比べましょう。",
    },
    {
      id: "yoshiminedera",
      text: "善峯寺も清凉寺も、桂昌院が復興に力をつくした寺。将軍の母が支えた寺を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "案内を読もう。本尊の釈迦如来像が「三国伝来」とよばれる、3つの国は？",
      choices: [
        "インド・中国・日本",
        "中国・朝鮮・日本",
        "インド・タイ・日本",
        "ペルシャ・中国・日本",
      ],
      answer: 0,
      reveal: "インド・中国・日本。奝然が宋で写させて持ち帰りました。",
    },
    {
      id: "m2",
      kind: "read",
      task: "1953年、釈迦如来像の中から見つかったものは？",
      choices: ["絹でつくった五臓六腑", "金の小判", "古い刀", "木の実"],
      answer: 0,
      reveal: "絹でつくった五臓六腑。経典や版画なども納められていました。",
    },
    {
      id: "m3",
      kind: "read",
      task: "いまの本堂が再建されたのは何年？",
      choices: ["896年", "1467年", "1701年", "1953年"],
      answer: 2,
      reveal: "1701年。徳川綱吉の母・桂昌院の願いで復興しました。",
    },
  ],
  quiz: [
    {
      q: "清凉寺の釈迦如来像が「三国伝来」とよばれるのは、どの3つの国を伝わったからですか。",
      a: "インド・中国（宋）・日本",
      why: "奝然が宋で写させて持ち帰った。",
    },
    {
      q: "1953年、釈迦如来像の中から見つかった、絹でつくったものは何ですか。",
      a: "五臓六腑",
      why: "目には黒水晶なども納められている。",
    },
    {
      q: "清凉寺のもとになった山荘「棲霞観」の持ち主はだれですか。",
      a: "源融",
      why: "光源氏のモデルとされる人物。",
    },
  ],
  sources: [
    {
      label: "ニッポン旅マガジン「清凉寺」",
      url: "https://tabi-mag.jp/ky0288/",
    },
    {
      label: "Discover Japan「清凉寺」の記事（2024年）",
      url: "https://discoverjapan-web.com/article/135934",
    },
    {
      label: "京都観光Navi（京都市観光協会）「霊宝館 秋期特別公開【清凉寺】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=3700",
    },
  ],
  checkedAt: "2026-12-03",
};
