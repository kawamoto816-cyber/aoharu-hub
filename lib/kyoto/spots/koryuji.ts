import type { KyotoSpot } from "../types";

// 広隆寺（京都市右京区太秦蜂岡町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は京都観光Navi（京都市）、京都市の文化財マップ「太秦・双ヶ岡」、嵐電の学習ガイド（2024年12月）、るるぶ&more.、まっぷる、ベルトラYOKKA、プレジデントオンラインの記事で確かめた（2026-12-04）。
// 公式サイトの URL は確かめられなかったので、official は京都観光Navi のエリア紹介。
// 本尊は資料で分かれる（聖徳太子＝まっぷる・ベルトラ／弥勒菩薩＝プレジデント・京都観光Navi）ので、両方を書く。
// 「うずまさ」の漢字は資料でちがう（禹豆麻佐／兎豆麻佐）ので、ひらがなで書く。由来の話も2通りあるので両方を書く。
// 「京都最古」は、京都観光Navi は言い切り、嵐電は「最古の寺院の1つ」。「紹介される」と書く。
// 講堂（赤堂）は るるぶ だけ、桂宮院本堂のくわしい説明は ベルトラ だけなので、そのことがわかる書き方にする。
// 牛祭・火災の年・楼門や太子殿の建てられた年・像の高さや材は、読めた資料にないので書かない。拝観料・時間は書かない。

export const KORYUJI: KyotoSpot = {
  id: "koryuji",
  kind: "tera",
  name: "広隆寺",
  reading: "こうりゅうじ",
  hitokoto:
    "飛鳥時代、秦河勝が聖徳太子から仏像をさずかって建てたと伝わる寺。ほおに指をそえて考える弥勒菩薩の像で知られる。",
  data: [
    [
      "はじまり",
      "603年（推古天皇11年）、秦河勝が聖徳太子から仏像をさずかり、蜂岡寺を建てたのが始まりとされる（『日本書紀』）",
    ],
    ["古い名前", "蜂岡寺。秦寺・秦公寺・葛野寺・太秦寺などともよばれた"],
    ["本尊", "資料によって、聖徳太子（像）とも、弥勒菩薩とも書かれる"],
    [
      "国宝の弥勒菩薩",
      "宝冠弥勒と宝髻弥勒（泣き弥勒）の2体の弥勒菩薩半跏思惟像。霊宝殿にある",
    ],
    ["宗派・山号", "真言宗系の単立、蜂岡山"],
    ["場所", "京都市右京区太秦蜂岡町。嵐電「太秦広隆寺」駅のすぐそば"],
  ],
  image: {
    src: "/media/kyoto/koryuji.jpg",
    width: 1280,
    height: 960,
    alt: "石段の上に立つ、2階建ての大きな木の門。門の前に寺の名をきざんだ石の柱",
    credit: {
      via: "Wikimedia Commons",
      author: "KishujiRapid",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Koryuji_Temple_Romon_Gate.JPG",
    },
  },
  official: {
    label: "京都観光Navi「金閣寺・御室・太秦」エリア",
    url: "https://ja.kyoto.travel/area/area12.php",
  },
  tour: [
    {
      src: "/media/kyoto/koryuji-t1.jpg",
      width: 1280,
      height: 960,
      alt: "松と紅葉の木のむこうに見える、白い壁と赤い柱のお堂。手前にまっすぐな石だたみ",
      caption: "講堂（赤堂）",
      credit: {
        via: "Wikimedia Commons",
        author: "Yanajin33",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:K%C3%B4ry%C3%BB-ji_Temple_-_K%C3%B4d%C3%B4.jpg",
      },
    },
    {
      src: "/media/kyoto/koryuji-t2.jpg",
      width: 1280,
      height: 853,
      alt: "広い境内のおくに、大きな屋根のお堂。石だたみの道がまっすぐのびる",
      caption: "太子殿",
      credit: {
        via: "Wikimedia Commons",
        author: "Alexkom000",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:2024-10-30_Kyoto,_K%C5%8Dry%C5%AB-ji,_Joguou-in_Taishiden.jpg",
      },
    },
    {
      src: "/media/kyoto/koryuji-t3.jpg",
      width: 1280,
      height: 853,
      alt: "八角形の屋根をもつ小さなお堂の白黒写真。まわりを縁がぐるりとかこむ",
      caption: "桂宮院本堂（古い白黒写真）",
      credit: {
        via: "Wikimedia Commons",
        author: "文化財保護委員会",
        license: "Public domain",
        source:
          "https://commons.wikimedia.org/wiki/File:K%C5%8Dry%C5%AB-ji_Keikyu-in.jpg",
      },
    },
  ],
  points: [
    {
      title: "考える弥勒菩薩",
      body: "霊宝殿の「宝冠弥勒」は、国宝の弥勒菩薩半跏思惟像です。右の足を左のひざにのせ、右手の指をほおに近づけて、じっと考える姿をしています。「国宝第1号」と紹介されることが多く、嵐電の学習ガイドは「彫刻の第1号として登録された」と書いています。",
      kata: ["butsuzo"],
    },
    {
      title: "もう1体の「泣き弥勒」",
      body: "霊宝殿には、もう1体、国宝の弥勒菩薩半跏思惟像があります。「宝髻弥勒」といい、泣いているような表情に見えることから「泣き弥勒」ともよばれます。2体の顔つきや手の形を見くらべてみましょう。",
      kata: ["butsuzo"],
    },
    {
      title: "赤堂とよばれる講堂",
      body: "境内の講堂は「赤堂」ともよばれます。るるぶは、藤原時代の末のものと伝わる重要文化財と紹介しています。",
      kata: ["tatemono"],
    },
    {
      title: "八角形の桂宮院本堂",
      body: "境内の奥にある桂宮院本堂は、国宝の八角形のお堂です。ベルトラの記事は、鎌倉時代の前期に建てられ、法隆寺の夢殿にならった形だと紹介しています。見られる日がかぎられています。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "秦氏と「うずまさ」",
      body: "太秦は、古代に朝鮮半島からわたってきた秦氏の本拠地でした。「太秦」という地名は、秦氏が朝廷から「うずまさ」という姓をあたえられたことに由来する、という言い伝えがあります。絹をうずたかく積んで天皇に献上したことから、という話も伝わります。",
    },
    {
      title: "どこで作られた像？",
      body: "宝冠弥勒がどこで作られたのかには、いくつかの説があります。7世紀に朝鮮半島からわたってきたともいわれ、プレジデントオンラインの記事は、新羅からのおくり物とする説と、わたってきた仏師がふるさとの像にならって作ったとする説を紹介しています。韓国ソウルの国立中央博物館には、よく似た半跏思惟像があります。",
    },
    {
      title: "京都でいちばん古い寺？",
      body: "広隆寺は、京都観光Navi で「京都最古の寺」と紹介されています。平安京ができる（794年）より、ずっと前からここにあったことになります。嵐電の学習ガイドは「京都でも最古の寺院の1つ」と書いています。聖徳太子が建てたと伝わる7つの大きな寺の1つにも数えられます。",
    },
    {
      title: "何度も火事にあった寺",
      body: "プレジデントオンラインの記事によると、広隆寺はこれまで、たびたび火事にあっています。それでも、たくさんの仏像がいまに伝えられています。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "603年に建てられたのが始まりとされる" },
    {
      key: "文化財",
      score: 5,
      why: "国宝の弥勒菩薩半跏思惟像が2体。国宝の桂宮院本堂",
    },
    {
      key: "歴史の舞台",
      score: 4,
      why: "秦氏の氏寺。聖徳太子と秦河勝の言い伝え",
    },
    { key: "技", score: 5, why: "指をほおにそえて考える弥勒菩薩の姿" },
    { key: "影響", score: 4, why: "「国宝第1号」として広く知られる" },
  ],
  compare: [
    {
      id: "sanjusangendo",
      text: "三十三間堂も広隆寺も、仏像で知られる寺。たくさんの像がならぶ三十三間堂と、1体をじっくり見る広隆寺を比べましょう。",
    },
    {
      id: "kurumazaki",
      text: "車折神社も広隆寺も、嵐電の駅の名前になっています。駅をおりてから門までの近さを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "霊宝殿の宝冠弥勒を見よう。右手の指はどこにある？",
      choices: ["ほおの近く", "ひざの上", "胸の前で合わせている", "頭の上"],
      answer: 0,
      reveal: "右手の指をほおに近づけて、考える姿をしています。",
    },
    {
      id: "m2",
      kind: "find",
      task: "宝冠弥勒の足を見よう。どうなっている？",
      choices: [
        "右の足を左のひざにのせている",
        "両足をそろえて立っている",
        "あぐらをかいている",
        "正座している",
      ],
      answer: 0,
      reveal: "片方の足をもう片方のひざにのせる「半跏」のすわり方です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "「赤堂」ともよばれる建物は、どれ？",
      choices: ["講堂", "霊宝殿", "楼門", "桂宮院本堂"],
      answer: 0,
      reveal: "講堂が「赤堂」とよばれます。",
    },
  ],
  quiz: [
    {
      q: "広隆寺を建てたと伝わるのはだれですか。",
      a: "秦河勝",
      why: "603年、聖徳太子から仏像をさずかって蜂岡寺を建てたとされる。",
    },
    {
      q: "泣いているように見えることから「泣き弥勒」とよばれる像の、もう1つの名前は何ですか。",
      a: "宝髻弥勒",
      why: "宝冠弥勒とならぶ、国宝の弥勒菩薩半跏思惟像。",
    },
    {
      q: "桂宮院本堂は、どんな形のお堂ですか。",
      a: "八角形",
      why: "国宝。法隆寺の夢殿にならった形と紹介されている。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「金閣寺・御室・太秦」エリア",
      url: "https://ja.kyoto.travel/area/area12.php",
    },
    {
      label: "京都市 文化財マップ「太秦・双ヶ岡」",
      url: "https://www.city.kyoto.lg.jp/bunshi/cmsfiles/contents/0000120/120267/03.pdf",
    },
    {
      label: "嵐電の学習ガイド（2024年12月）",
      url: "https://www.keifuku.co.jp/cms/wp-content/uploads/a127ddb400d27d6ddee79639c08870c4.pdf",
    },
    {
      label: "るるぶ&more.「広隆寺」",
      url: "https://rurubu.jp/andmore/spot/80027253",
    },
    {
      label: "まっぷる「太秦」のスポット",
      url: "https://www.mapple.net/region/a0502010304/spot/",
    },
    {
      label: "ベルトラYOKKA「広隆寺」の記事（2022年）",
      url: "https://www.veltra.com/jp/yokka/article/kyoto-koryuji-butuzo/",
    },
    {
      label: "プレジデントオンラインの記事",
      url: "https://president.jp/articles/-/106834",
    },
  ],
  checkedAt: "2026-12-04",
};
