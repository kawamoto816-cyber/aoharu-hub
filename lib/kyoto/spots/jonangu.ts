import type { KyotoSpot } from "../types";

// 城南宮。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は城南宮 公式サイト（由緒・神苑・曲水の宴）、るるぶ&more.、京都観光Navi（曲水の宴）で確認（2026-12-03）。
// 神苑の庭は昭和の作庭家・中根金作の作品なので写真は使わない（建物の外観にする）。創建は「伝えられる」。

export const JONANGU: KyotoSpot = {
  id: "jonangu",
  kind: "jinja",
  name: "城南宮",
  reading: "じょうなんぐう",
  hitokoto:
    "平安京の南を守るためにまつられたと伝わる「方除の大社」。上皇たちが離宮を造り、院政の舞台になった。",
  data: [
    ["まつる神", "城南大神（国常立尊・八千矛神・息長帯日売尊）"],
    [
      "はじまり",
      "794年の平安遷都のとき、都と国の守りを願ってまつられたと伝わる",
    ],
    ["名前", "「平安城の南にしずまるお宮」の意味"],
    ["ご利益", "方除（引越し・工事・旅行の安全）・厄除"],
    ["曲水の宴", "4月29日、神苑の平安の庭で"],
    ["場所", "京都市伏見区"],
  ],
  image: {
    src: "/media/kyoto/jonangu.jpg",
    width: 1280,
    height: 960,
    alt: "城南宮の参道。朱色の鳥居の奥に社殿が見える",
    credit: {
      via: "Wikimedia Commons",
      author: "Wikiwikiyarou",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Jonangu_shrine.jpg",
    },
  },
  official: {
    label: "城南宮 公式サイト（参拝の案内はこちら）",
    url: "https://www.jonangu.com/",
  },
  tour: [
    {
      src: "/media/kyoto/jonangu-t1.jpg",
      width: 1280,
      height: 853,
      alt: "朱色の鳥居と、「城南宮」ときざまれた大きな石の柱",
      caption: "鳥居と社号標",
      credit: {
        via: "Wikimedia Commons",
        author: "foooomio",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:J%C5%8Dnan_Torii,_J%C5%8Dnan-g%C5%AB,_Fushimi,_Kyoto_-_Apr_27,_2014.jpg",
      },
    },
    {
      src: "/media/kyoto/jonangu-t2.jpg",
      width: 1280,
      height: 960,
      alt: "道をまたぐ石の鳥居",
      caption: "石の鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "Wikiwikiyarou",
        license: "CC BY-SA 3.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Jonangu_shrine_Torii.jpg",
      },
    },
    {
      src: "/media/kyoto/jonangu-t3.jpg",
      width: 1280,
      height: 853,
      alt: "木々にかこまれた、屋根のある小さな建物",
      caption: "境内の一角",
      credit: {
        via: "Wikimedia Commons",
        author: "663highland",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source:
          "https://commons.wikimedia.org/wiki/File:Jonangu_Kyoto27n4272.jpg",
      },
    },
  ],
  points: [
    {
      title: "方角の災いをよける",
      body: "城南宮は「方除の大社」とよばれ、引越しや工事、旅行の安全を願う人が全国から訪れます。平安時代、離宮の御殿は、方角の災いを避ける「方違」の宿や、熊野詣の前に身を清める所にも使われました。",
      kata: ["kurashi", "ricchi"],
    },
    {
      title: "上皇の離宮のまんなか",
      body: "平安時代の後半、白河上皇や鳥羽上皇が城南宮を囲むように「城南離宮（鳥羽離宮）」を造り、院政の拠点にしました。離宮は約2平方キロメートルあり、城南宮はその守りの神とされました。",
      kata: ["ricchi"],
    },
    {
      title: "源氏物語の草木の庭",
      body: "本殿を囲む神苑は「源氏物語花の庭」とよばれ、『源氏物語』にゆかりのある草木80種あまりが植えられています。春の山・平安の庭・室町の庭・桃山の庭・城南離宮の庭の5つに分かれ、時代ごとの庭の形を歩いて見くらべられます。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/jonangu-p2.jpg",
        width: 1280,
        height: 853,
        alt: "草花と松の木のあいだをぬける、庭の小道",
        caption: "神苑の小道",
        credit: {
          via: "Wikimedia Commons",
          author: "663highland",
          license: "CC BY 2.5",
          licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
          source:
            "https://commons.wikimedia.org/wiki/File:Jonangu_Kyoto47n4272.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "曲水の宴",
      body: "毎年4月29日、平安装束の歌人7人が、流れてくる盃の酒をいただきながら和歌を詠む「曲水の宴」が、平安の庭で行われます。『日本書紀』には485年の記録があるとされる、古い遊びです。",
    },
    {
      title: "承久の乱のはじまり",
      body: "1221年、後鳥羽上皇は城南宮の流鏑馬の武者揃えだと言って兵を集め、承久の乱が起こりました。",
    },
    {
      title: "太陽・月・星の紋",
      body: "城南宮の神紋は、太陽・月・星を表す「三光」です。神功皇后の船の旗印に由来すると伝えられます。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "794年の平安遷都のときに始まったと伝わる" },
    {
      key: "文化財",
      score: 2,
      why: "今回の出典では、建物の文化財指定は確かめられなかった",
    },
    { key: "歴史の舞台", score: 5, why: "上皇の離宮と院政、承久の乱" },
    { key: "技", score: 3, why: "時代ごとの5つの庭" },
    { key: "影響", score: 4, why: "方除の大社として全国から参拝がある" },
  ],
  compare: [
    {
      id: "heianjingu",
      text: "平安神宮は平安遷都1100年に建てられ、城南宮は平安遷都のときに始まったと伝わります。平安京を守る神社の、古さとねらいを比べましょう。",
    },
    {
      id: "toji",
      text: "東寺は平安京の南の入口に建てられた寺。城南宮は平安城の南にしずまる宮。都の南の守りを地図で確かめましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "count",
      task: "神苑を歩こう。庭はいくつに分かれている？",
      choices: ["3つ", "4つ", "5つ", "7つ"],
      answer: 2,
      reveal: "5つ。春の山・平安の庭・室町の庭・桃山の庭・城南離宮の庭です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "城南宮の神紋を見つけよう。あらわしている3つは？",
      choices: ["太陽・月・星", "松・竹・梅", "天・地・人", "山・川・海"],
      answer: 0,
      reveal: "太陽・月・星。「三光」とよばれる神紋です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "4月29日の「曲水の宴」で、和歌を詠む歌人は何人？",
      choices: ["3人", "5人", "7人", "12人"],
      answer: 2,
      reveal: "7人。平安装束で、流れてくる盃の酒をいただきながら詠みます。",
    },
  ],
  quiz: [
    {
      q: "城南宮が「方除の大社」とよばれるのは、どんなことを願う人が多いからですか。",
      a: "引越し・工事・旅行の安全（方角の災いをよける）",
      why: "平安時代には、方角の災いを避ける「方違」の宿にも使われた。",
    },
    {
      q: "城南宮を囲むように造られた、上皇の離宮の名前は何ですか。",
      a: "城南離宮（鳥羽離宮）",
      why: "白河上皇・鳥羽上皇が院政の拠点にした。",
    },
    {
      q: "4月29日に、流れてくる盃で酒をいただきながら和歌を詠む行事を何といいますか。",
      a: "曲水の宴",
      why: "神苑の平安の庭で行われる。",
    },
  ],
  sources: [
    {
      label: "城南宮 公式サイト「由緒」",
      url: "https://www.jonangu.com/history.html",
    },
    {
      label: "城南宮 公式サイト「神苑」",
      url: "https://www.jonangu.com/garden1.html",
    },
    {
      label: "城南宮 公式サイト「曲水の宴」",
      url: "https://www.jonangu.com/kyokusuinoutage.html",
    },
    {
      label: "るるぶ&more.「城南宮」",
      url: "https://rurubu.jp/andmore/spot/80027329",
    },
  ],
  checkedAt: "2026-12-03",
};
