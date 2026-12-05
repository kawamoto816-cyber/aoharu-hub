import type { KyotoSpot } from "../types";

// 霊鑑寺（京都市左京区鹿ヶ谷御所ノ段町。哲学の道ぞい）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、京都観光Navi（京都市観光協会）の霊鑑寺のページ・「京の冬の旅」霊鑑寺のページ、ニッポン旅マガジンで確かめた（2026-12-05）。
// 書院・本堂の来歴、襖絵（狩野永徳・円山応挙と伝わる）、寺名の由来は旅マガジンだけなので「〜と伝わる」「旅マガジンによると」で書く。
// 椿の見ごろの時期は資料にないので書かない。ふだんは非公開で、春・秋などの特別公開のときに入れる。今年の日程は書かない。拝観料・時間は書かない。
// 「京都人の密かな愉しみ」番外編のロケ地一覧からリンクする（Rouge）。

export const REIKANJI: KyotoSpot = {
  id: "reikanji",
  kind: "tera",
  name: "霊鑑寺",
  reading: "れいかんじ",
  hitokoto:
    "後水尾天皇の皇女がはじめに住職となった尼門跡の寺で、「谷の御所」とよばれる。100種以上の椿がさく「椿の寺」。ふだんは門を閉ざし、特別公開のときだけ入れる。",
  data: [
    ["よび名", "谷の御所・鹿ヶ谷比丘尼御所"],
    ["宗派", "臨済宗南禅寺派の門跡尼寺"],
    ["始まり", "1654年（承応3年）、後水尾天皇が皇女・多利宮を開基として創建"],
    ["椿", "100種以上。後水尾天皇遺愛の「日光椿」は京都市の天然記念物"],
    ["公開", "ふだんは非公開。春・秋などに特別公開"],
    ["場所", "京都市左京区鹿ヶ谷御所ノ段町（哲学の道ぞい）"],
  ],
  image: {
    src: "/media/kyoto/reikanji.jpg",
    width: 1280,
    height: 960,
    alt: "松の木のあいだの石段の上に、門と白い塀",
    credit: {
      via: "Wikimedia Commons",
      author: "運動会プロテインパワー",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source: "https://commons.wikimedia.org/wiki/File:Reikan-ji,_Kyoto.jpg",
    },
  },
  official: {
    label: "京都観光Navi「霊鑑寺」",
    url: "https://ja.kyoto.travel/tourism/single01.php?tourism_id=487",
  },
  tour: [
    {
      src: "/media/kyoto/reikanji-t1.jpg",
      width: 855,
      height: 1280,
      alt: "雨にぬれた石段の上の門と、うしろの山",
      caption: "石段の上の門",
      credit: {
        via: "Wikimedia Commons",
        author: "Jakub Hałun",
        license: "CC BY 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Gate_of_Reikan-ji_Temple,_Kyoto,_20240820_1028_4974.jpg",
      },
    },
  ],
  points: [
    {
      title: "後水尾天皇の日光椿",
      body: "庭の南西のすみに、後水尾天皇が愛したと伝わる椿「日光」があります。京都市の天然記念物です。境内には、白牡丹・獅子頭・散椿など、100種以上の椿があり、「椿の寺」として知られます。",
      kata: ["niwa"],
    },
    {
      title: "立石をつかった庭",
      body: "庭は、杉苔が地面をおおい、立てた石を多く使った大胆な石組みが特ちょうです。江戸時代中期の作庭の手法を使った、池を眺める庭です。般若寺形の灯籠もあります。",
      kata: ["niwa"],
    },
    {
      title: "御所の人形",
      body: "寺には、歴代の天皇が愛した御所人形が200点ほど伝わっています。双六や、花や鳥をえがいたカルタもあり、特別公開のときに見られることがあります。",
      kata: ["sakuhin", "kurashi"],
    },
  ],
  stories: [
    {
      title: "谷の御所",
      body: "旅マガジンによると、明治維新まで、5人の皇女・皇孫がこの寺に入って住職をつとめたことから、「谷の御所」とよばれました。",
    },
    {
      title: "上皇の御所から来た書院",
      body: "旅マガジンによると、書院は、後西天皇の院御所の建物を移したものです。狩野派の作と伝わる『四季花鳥図』のふすま絵や、円山応挙の作と伝わる水墨のふすま絵があります。",
    },
  ],
  values: [
    { key: "古さ", score: 3, why: "1654年に創建" },
    { key: "文化財", score: 3, why: "日光椿は京都市の天然記念物" },
    { key: "歴史の舞台", score: 4, why: "皇女が住職をつとめた尼門跡" },
    { key: "技", score: 4, why: "立石の石組みの庭と、狩野派と伝わるふすま絵" },
    { key: "影響", score: 3, why: "100種以上の椿の「椿の寺」" },
  ],
  compare: [
    {
      id: "jissoin",
      text: "実相院も、皇族などが住職をつとめた門跡寺院です。尼門跡の霊鑑寺と、くらしのちがいを考えましょう。",
    },
    {
      id: "entsuji",
      text: "圓通寺は、後水尾上皇の離宮のあとに開かれた寺です。後水尾天皇ゆかりの2つの寺の庭を比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "庭の南西のすみの椿を見よう（特別公開のとき）。後水尾天皇が愛したと伝わる、この椿の名前は？",
      choices: ["日光", "月光", "白玉", "舞鶴"],
      answer: 0,
      reveal: "日光。京都市の天然記念物です。",
    },
    {
      id: "m2",
      kind: "read",
      task: "案内を読もう。霊鑑寺は、何とよばれる？",
      choices: ["谷の御所", "山の御所", "川の御所", "森の御所"],
      answer: 0,
      reveal: "谷の御所。皇女が住職をつとめた尼門跡の寺です。",
    },
    {
      id: "m3",
      kind: "find",
      task: "庭の石組みを見よう。どんな石の使い方が目立つ？",
      choices: [
        "石を立てて使う",
        "石を平らにならべる",
        "石を積み上げる",
        "石を使わない",
      ],
      answer: 0,
      reveal: "石を立てて使う。立石を多く用いた大胆な石組みです。",
    },
  ],
  quiz: [
    {
      q: "霊鑑寺は、何の寺として知られますか。",
      a: "椿の寺",
      why: "100種以上の椿がある。",
    },
    {
      q: "霊鑑寺をひらいたのは、どの天皇の皇女ですか。",
      a: "後水尾天皇",
      why: "皇女・多利宮を開基として1654年に創建。",
    },
    {
      q: "霊鑑寺の「日光椿」は、何に指定されていますか。",
      a: "京都市の天然記念物",
      why: "後水尾天皇が愛したと伝わる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「霊鑑寺」",
      url: "https://ja.kyoto.travel/tourism/single01.php?tourism_id=487",
    },
    {
      label: "京都観光Navi「京の冬の旅」霊鑑寺",
      url: "https://ja.kyoto.travel/event/single.php?event_id=15848",
    },
    {
      label: "ニッポン旅マガジン「霊鑑寺」",
      url: "https://tabi-mag.jp/ky0446/",
    },
  ],
  checkedAt: "2026-12-05",
};
