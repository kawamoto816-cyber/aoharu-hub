import type { KyotoSpot } from "../types";

// 梨木神社（京都市上京区染殿町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都市「景観重要建造物 梨木神社」（景072）とニッポン旅マガジンで確かめた（2026-12-05）。京都観光Navi の花のページは読めなかった。
// まつる人は、京都市の資料は三条実万だけ、旅マガジンは実万と実美。本文は「三条実万と、その子・実美」とし、実美は旅マガジンによる、と書く。
// 「萩の宮」のよび名、マンション建設、湯川秀樹の歌碑は、読んだ資料にないので書かない。染井の水を飲めるのは旅マガジンの記述。
// 「京都人の密かな愉しみ」番外編のロケ地一覧からリンクする。拝観料・時間は書かない。

export const NASHINOKI: KyotoSpot = {
  id: "nashinoki",
  kind: "jinja",
  name: "梨木神社",
  reading: "なしのきじんじゃ",
  hitokoto:
    "京都御苑のとなり、公家の三条家の屋敷のあとにまつられた神社。京の三名水「染井の水」と、秋の萩で知られる。",
  data: [
    ["まつる人", "三条実万（旅マガジンは、その子・実美も）"],
    ["始まり", "1885年（明治18年）、三条家の屋敷のあとに社殿がつくられた"],
    ["染井の水", "京の三名水の1つ"],
    ["萩", "約500株。萩まつりは例年9月中旬〜下旬"],
    ["場所", "京都市上京区染殿町（寺町通の西、京都御苑のとなり）"],
  ],
  image: {
    src: "/media/kyoto/nashinoki.jpg",
    width: 1280,
    height: 961,
    alt: "木々にかこまれた石の鳥居と、扁額",
    credit: {
      via: "Wikimedia Commons",
      author: "Hyppolyte de Saint-Rambert",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Nashinoki-jinja_(Kyoto_Gyoen)_Shrine_hdsr_S5_02.jpg",
    },
  },
  official: {
    label: "京都市「景観重要建造物 梨木神社」",
    url: "https://www.city.kyoto.lg.jp/tokei/cmsfiles/contents/0000305/305675/k11nashinoki.pdf",
  },
  tour: [
    {
      src: "/media/kyoto/nashinoki-t1.jpg",
      width: 1280,
      height: 961,
      alt: "木々のあいだを、まっすぐな参道がのびる",
      caption: "境内の参道",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Nashinoki-jinja_(Kyoto_Gyoen)_Shrine_hdsr_S5_06.jpg",
      },
    },
    {
      src: "/media/kyoto/nashinoki-t2.jpg",
      width: 1280,
      height: 961,
      alt: "苔むした屋根の小さな木の祠と、木々",
      caption: "境内の木々",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Nashinoki-jinja_(Kyoto_Gyoen)_Shrine_hdsr_S5_07.jpg",
      },
    },
  ],
  points: [
    {
      title: "京の三名水「染井の水」",
      body: "ここは、藤原良房の娘・明子（染殿皇后）の里御所のあとです。良房の屋敷が「染殿」とよばれたことから、宮中の染め物をする所の水として使われました。いまも「染井の水」として、京の三名水の1つにあげられます。旅マガジンによると、ほかの2つは「県井」と「醒ヶ井」で、いま飲めるのは染井の水だけです。",
      kata: ["ricchi", "kurashi"],
    },
    {
      title: "約500株の萩",
      body: "境内には約500株の萩が植えられ、萩の名所として知られます。例年9月中旬〜下旬には萩まつりが行われます。",
      kata: ["niwa"],
    },
    {
      title: "御所から来た茶室",
      body: "京都市の資料によると、境内には能舞台や茶室があり、もとの茶室は大正4年（1915年）に京都御所から移されたものです。",
      kata: ["tatemono"],
    },
  ],
  stories: [
    {
      title: "公家の参内道",
      body: "神社の西の梨木通は、明治のはじめまで、公家が朝夕に御所へ参内する道でした。神社の名前も、この土地の名からとられました。",
    },
    {
      title: "今天神さま",
      body: "旅マガジンによると、三条実万は菅原道真の生まれかわりとあがめられ、「今天神さま」とよばれました。子の実美は、1863年の八月十八日の政変で都を追われた「七卿落ち」の1人です。",
    },
  ],
  values: [
    { key: "古さ", score: 2, why: "1885年に創建" },
    { key: "文化財", score: 3, why: "京都市の景観重要建造物" },
    { key: "歴史の舞台", score: 4, why: "三条家の屋敷あと。幕末の三条実美" },
    { key: "技", score: 3, why: "宮中の染め物に使われた井戸" },
    { key: "影響", score: 3, why: "京の三名水の1つ「染井の水」" },
  ],
  compare: [
    {
      id: "uhoin",
      text: "雨宝院の「染殿井」も、染め物によく染まる水として信仰されました。2つの「染め」の井戸を比べましょう。",
    },
    {
      id: "kitanotenmangu",
      text: "北野天満宮は菅原道真をまつります。道真の生まれかわりとあがめられ「今天神さま」とよばれた三条実万と、つなげて考えましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "境内の井戸「染井の水」を見つけよう。京の三名水のうち、いま飲めるのは？",
      choices: ["染井の水", "県井", "醒ヶ井"],
      answer: 0,
      reveal: "染井の水。宮中の染め物に使われた水です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。この神社がまつる三条実万は、何とよばれた？",
      choices: ["今天神さま", "今弁慶", "今清明", "今義経"],
      answer: 0,
      reveal: "今天神さま。菅原道真の生まれかわりとあがめられました。",
    },
    {
      id: "m3",
      kind: "find",
      task: "境内に植えられた、秋に小さな花をつける木をさがそう。何の花？",
      choices: ["萩", "梅", "桜", "椿"],
      answer: 0,
      reveal: "萩。約500株あり、9月に萩まつりが行われます。",
    },
  ],
  quiz: [
    {
      q: "梨木神社の「染井の水」は、何の1つに数えられますか。",
      a: "京の三名水",
      why: "ほかの2つは県井と醒ヶ井。",
    },
    {
      q: "梨木神社は、だれの屋敷のあとにつくられましたか。",
      a: "公家の三条家",
      why: "1885年に三条実万をまつる社殿がつくられた。",
    },
    {
      q: "梨木神社が名所として知られる秋の花は何ですか。",
      a: "萩",
      why: "約500株。9月中旬〜下旬に萩まつり。",
    },
  ],
  sources: [
    {
      label: "京都市「景観重要建造物 梨木神社」（景072）",
      url: "https://www.city.kyoto.lg.jp/tokei/cmsfiles/contents/0000305/305675/k11nashinoki.pdf",
    },
    {
      label: "ニッポン旅マガジン「梨木神社」",
      url: "https://tabi-mag.jp/ky0483/",
    },
  ],
  checkedAt: "2026-12-05",
};
