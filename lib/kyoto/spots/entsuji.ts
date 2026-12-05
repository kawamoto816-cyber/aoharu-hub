import type { KyotoSpot } from "../types";

// 圓通寺（京都市左京区岩倉幡枝町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi（京都市観光協会）の紅葉のページとニッポン旅マガジンで確かめた（2026-12-05）。
// 山号・名勝の指定・撮影の決まりは、読んだ資料にないので書かない。公式サイトは読んでいないので、公式リンクは京都観光Navi にする。
// 宗派・歴史（幡枝離宮、1678年の創建）は旅マガジンだけにあるので「旅マガジンによると」をつける。拝観料・時間・休みは書かない。

export const ENTSUJI: KyotoSpot = {
  id: "entsuji",
  kind: "tera",
  name: "圓通寺",
  reading: "えんつうじ",
  hitokoto:
    "後水尾上皇が比叡山のながめにほれこんで離宮をつくった場所に開かれた寺。杉と檜のあいだに比叡山を「借りる」借景の庭で知られる。",
  data: [
    ["宗派", "臨済宗妙心寺派"],
    ["もとは", "後水尾上皇の幡枝離宮"],
    ["始まり", "1678年（延宝6年）、霊元天皇の乳母・円光院文英尼が開いた"],
    ["庭", "比叡山を借景にした枯山水。苔の上に四十あまりの石"],
    ["紅葉", "例年11月中旬〜12月上旬"],
    ["場所", "京都市左京区岩倉幡枝町"],
  ],
  image: {
    src: "/media/kyoto/entsuji.jpg",
    width: 1280,
    height: 853,
    alt: "座敷の柱のあいだから、苔と石の庭、生け垣、木立、遠くの山が見える",
    credit: {
      via: "Wikimedia Commons",
      author: "663highland",
      license: "CC BY 2.5",
      licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
      source: "https://commons.wikimedia.org/wiki/File:Entsuji_Kyoto01s3.jpg",
    },
  },
  official: {
    label: "京都観光Navi「圓通寺」",
    url: "https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1180",
  },
  tour: [
    {
      src: "/media/kyoto/entsuji-t1.jpg",
      width: 1280,
      height: 853,
      alt: "白い土塀の前に、寺の名前をきざんだ石柱が立つ",
      caption: "寺の入り口の石柱",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:230603_Entsu-ji_Sakyo-ku_Kyoto_Japan01s3.jpg",
      },
    },
    {
      src: "/media/kyoto/entsuji-t2.jpg",
      width: 1280,
      height: 853,
      alt: "杉の木立のあいだを、石だたみの道がのびる",
      caption: "境内の道",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:230603_Entsu-ji_Sakyo-ku_Kyoto_Japan05s3.jpg",
      },
    },
  ],
  points: [
    {
      title: "山を「借りる」庭",
      body: "庭の向こうの杉と檜のあいだから、比叡山が見えます。遠くの景色を庭の一部としてとりこむことを「借景」といいます。旅マガジンによると、庭が真東を向いているのは、比叡山をいちばんよく借景にするためです。",
      kata: ["niwa", "ricchi"],
    },
    {
      title: "たて・よこの線",
      body: "京都観光Navi は、生け垣、竹やぶ、方丈の柱、木立がつくる「たてとよこの線」がみごとにととのっていると紹介しています。座敷に座って、柱を額縁のように見てみましょう。",
      kata: ["niwa", "tatemono"],
    },
    {
      title: "苔と石とツツジ",
      body: "旅マガジンによると、庭は400坪の平らな土地に杉苔が一面に生え、40あまりの石とツツジの刈り込みが置かれています。",
      kata: ["niwa"],
    },
  ],
  stories: [
    {
      title: "上皇の離宮さがし",
      body: "旅マガジンによると、後水尾天皇は1629年に位をしりぞいたあと、洛北で12年ほど隠居の場所をさがし、比叡山のながめがとくによいこの地に離宮をつくりました。",
    },
    {
      title: "修学院離宮へ",
      body: "この場所では、水を引いて大きな池の庭をつくることができませんでした。そこで上皇は1653年、比叡山のふもとに修学院離宮をつくった、と旅マガジンは書いています。",
    },
    {
      title: "離宮から寺へ",
      body: "1678年、霊元天皇の乳母・円光院文英尼が、離宮のあとの御殿と庭をたまわり、妙心寺の僧をまねいて寺を開きました。本堂と庭は、離宮のころの「下御茶屋」にあたるといわれます。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "1678年に寺になった。もとは上皇の離宮" },
    { key: "文化財", score: 2, why: "指定文化財は資料で確かめられなかった" },
    { key: "歴史の舞台", score: 4, why: "後水尾上皇の幡枝離宮のあと" },
    { key: "技", score: 5, why: "比叡山を借景にした庭" },
    { key: "影響", score: 3, why: "修学院離宮につながる上皇の離宮づくり" },
  ],
  compare: [
    {
      id: "jissoin",
      text: "実相院も同じ岩倉にある寺で、黒い床にうつる紅葉で知られます。庭の「見せ方」のちがいを比べましょう。",
    },
    {
      id: "rengeji",
      text: "上高野の蓮華寺は、池のある庭を書院から眺めます。山を借りる圓通寺の庭とのちがいを考えましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "庭の向こうに見える山を見よう。何という山？",
      choices: ["比叡山", "愛宕山", "大文字山", "鞍馬山"],
      answer: 0,
      reveal: "比叡山。遠くの景色を庭にとりこむことを「借景」といいます。",
    },
    {
      id: "m2",
      kind: "find",
      task: "庭の木々を見よう。比叡山は、何の木のあいだから見える？",
      choices: ["杉と檜", "松と梅", "桜と楓", "竹と柳"],
      answer: 0,
      reveal: "杉と檜。その間から比叡山がのぞきます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "この寺は、もとは何だった？",
      choices: ["上皇の離宮", "城", "大名屋敷", "神社"],
      answer: 0,
      reveal: "後水尾上皇の幡枝離宮。1678年に寺になりました。",
    },
  ],
  quiz: [
    {
      q: "圓通寺の庭がとりこんでいる山はどこですか。",
      a: "比叡山",
      why: "遠くの景色を庭にとりこむ「借景」。",
    },
    {
      q: "圓通寺は、もとはだれの離宮でしたか。",
      a: "後水尾上皇",
      why: "比叡山のながめがよいので、この地をえらんだ。",
    },
    {
      q: "遠くの山などを庭の景色の一部にすることを、何といいますか。",
      a: "借景",
      why: "圓通寺は、杉と檜のあいだから比叡山を見せる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「圓通寺」（紅葉）",
      url: "https://ja.kyoto.travel/flower/momiji/single.php?flower_id=1180",
    },
    {
      label: "ニッポン旅マガジン「圓通寺」",
      url: "https://tabi-mag.jp/ky0257/",
    },
  ],
  checkedAt: "2026-12-05",
};
