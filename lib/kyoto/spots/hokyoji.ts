import type { KyotoSpot } from "../types";

// 宝鏡寺（人形の寺。京都市上京区寺之内通堀川東入ル百々町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi「宝鏡寺」・「【秋の特別公開】宝鏡寺〈秋の人形展〉」・「人形供養祭【宝鏡寺】」、
// るるぶ&more.「宝鏡寺(人形の寺)」、きょうと修学旅行ナビ「宝鏡寺（人形の寺）」で確かめた（2026-12-05）。
// ふだんは非公開で、春と秋の人形展のときだけ拝観できるので、そのことを先に書く。
// 人形をおくった天皇は、資料によって孝明天皇・光格天皇とちがうので、出典名をつけて書く。
// 人形塚の像は新しい作品なので写真には使わない。料金・時間は書かない。

export const HOKYOJI: KyotoSpot = {
  id: "hokyoji",
  kind: "tera",
  name: "宝鏡寺",
  reading: "ほうきょうじ",
  hitokoto:
    "代々、天皇の皇女が住職をつとめた尼門跡寺院。「百々御所」ともよばれる。皇室から贈られた人形をたくさん持ち、「人形の寺」として知られる。ふだんは非公開で、春と秋の人形展のときに拝観できる。",
  data: [
    [
      "始まり",
      "1370年ごろ（南北朝時代）、光厳天皇の皇女・華林宮恵厳禅尼が開く",
    ],
    ["別の名前", "百々御所、人形の寺"],
    ["拝観", "ふだんは非公開（春と秋の人形展のときのみ）"],
    ["場所", "京都市上京区寺之内通堀川東入ル百々町"],
  ],
  image: {
    src: "/media/kyoto/hokyoji.jpg",
    width: 1280,
    height: 960,
    alt: "大きな瓦屋根の門と、寺の名をきざんだ石柱",
    credit: {
      via: "Wikimedia Commons",
      author: "Brakeet",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:H%C5%8Dky%C5%8D-ji_Kyoto_001.jpg",
    },
  },
  official: {
    label: "京都観光Navi「宝鏡寺」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=458",
  },
  tour: [
    {
      src: "/media/kyoto/hokyoji-t1.jpg",
      width: 960,
      height: 1280,
      alt: "「寶鏡寺門跡」ときざまれた石柱",
      caption: "石柱",
      credit: {
        via: "Wikimedia Commons",
        author: "Brakeet",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:H%C5%8Dky%C5%8D-ji_Kyoto_004.jpg",
      },
    },
    {
      src: "/media/kyoto/hokyoji-t2.jpg",
      width: 1280,
      height: 960,
      alt: "反った屋根の建物と、植えこみ",
      caption: "建物",
      credit: {
        via: "Wikimedia Commons",
        author: "Brakeet",
        license: "CC0",
        licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:H%C5%8Dky%C5%8D-ji_Kyoto_008.jpg",
      },
    },
  ],
  points: [
    {
      title: "皇室から贈られた人形",
      body: "京都観光Naviときょうと修学旅行ナビによると、孝明天皇が大切にしていた人形をはじめ、皇室ゆかりの御所人形をたくさん持っています。るるぶ&more.では、光格天皇からさずかった人形や、盤双六・投扇・貝覆などの遊び道具も紹介されています。",
      kata: ["sakuhin"],
    },
    {
      title: "春と秋の人形展",
      body: "京都観光Naviによると、宝鏡寺はふだんは非公開ですが、春と秋に人形展が開かれ、そのときだけ拝観できます。秋の人形展では、ふだん閉じている本堂の「上段の間」も公開され、狩野探幽の筆と伝わる「秋草図」の襖絵が見られます。",
      kata: ["kurashi"],
      image: {
        src: "/media/kyoto/hokyoji-p1.jpg",
        width: 1280,
        height: 960,
        alt: "白いかべと瓦屋根の建物がならぶ境内",
        caption: "境内の建物",
        credit: {
          via: "Wikimedia Commons",
          author: "Brakeet",
          license: "CC0",
          licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:H%C5%8Dky%C5%8D-ji_Kyoto_007.jpg",
        },
      },
    },
    {
      title: "鶴亀の庭",
      body: "京都観光Naviによると、庭には、皇女和宮が幼いころに遊んだという「鶴亀の庭」があります。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "海から来た観音さま",
      body: "京都観光Naviによると、光厳天皇の皇女・華林宮恵厳禅尼が、伊勢の二見浦で漁の網にかかった聖観世音菩薩をまつって、この寺を開きました。",
    },
    {
      title: "人形供養祭",
      body: "京都観光Naviとるるぶ&more.によると、境内には人形塚があり、毎年10月14日に人形供養祭が行われます。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "南北朝時代に始まる" },
    { key: "文化財", score: 4, why: "皇室ゆかりの御所人形" },
    { key: "歴史の舞台", score: 5, why: "代々、皇女が住職をつとめた尼門跡" },
    { key: "技", score: 3, why: "鶴亀の庭と本堂の襖絵" },
    { key: "影響", score: 4, why: "「人形の寺」として知られる" },
  ],
  compare: [
    {
      id: "honpoji",
      text: "本法寺も、寺之内のあたりにある寺です。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "read",
      task: "宝鏡寺の別の名前は？",
      choices: ["百々御所", "竹の御所", "花の御所", "梅の御所"],
      answer: 0,
      reveal: "百々御所。このあたりの地名からよばれました。",
    },
    {
      id: "m2",
      kind: "read",
      task: "宝鏡寺で住職をつとめたのは、代々どんな人？",
      choices: ["天皇の皇女", "将軍の娘", "大名の妻", "商人の娘"],
      answer: 0,
      reveal: "天皇の皇女。尼門跡寺院です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "人形供養祭が行われるのは、毎年何月何日？",
      choices: ["10月14日", "3月3日", "5月5日", "12月31日"],
      answer: 0,
      reveal: "10月14日。毎年この日に行われます。",
    },
  ],
  quiz: [
    {
      q: "宝鏡寺を開いたのはだれですか。",
      a: "華林宮恵厳禅尼（光厳天皇の皇女）",
      why: "京都観光Naviによる。",
    },
    {
      q: "宝鏡寺は、ふだんはいつ拝観できますか。",
      a: "春と秋の人形展のときだけ",
      why: "ふだんは非公開。",
    },
    {
      q: "皇女和宮が幼いころに遊んだという庭の名前は何ですか。",
      a: "鶴亀の庭",
      why: "京都観光Naviによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「宝鏡寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=458",
    },
    {
      label: "京都観光Navi「【秋の特別公開】宝鏡寺〈秋の人形展〉」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=10472",
    },
    {
      label: "京都観光Navi「人形供養祭【宝鏡寺】」",
      url: "https://ja.kyoto.travel/event/single.php?event_id=5057",
    },
    {
      label: "るるぶ&more.「宝鏡寺(人形の寺)」",
      url: "https://rurubu.jp/andmore/spot/80026066",
    },
    {
      label: "きょうと修学旅行ナビ「宝鏡寺（人形の寺）」",
      url: "https://shugakuryoko.kyoto.travel/spot/457/",
    },
  ],
  checkedAt: "2026-12-05",
};
