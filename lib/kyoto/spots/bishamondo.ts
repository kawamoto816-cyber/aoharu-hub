import type { KyotoSpot } from "../types";

// 毘沙門堂門跡（京都市山科区）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は GOOD LUCK TRIP（監修：毘沙門堂門跡）、るるぶ&more.、京都観光Navi（桜情報）で確認（2026-12-03）。
// 公式サイトは GLT と京都観光Navi に載る bishamon.or.jp。1665年の復興（るるぶ）と1666年の本殿（GLT）は別の出来事として書く。

export const BISHAMONDO: KyotoSpot = {
  id: "bishamondo",
  kind: "tera",
  name: "毘沙門堂",
  reading: "びしゃもんどう",
  formal: "毘沙門堂門跡",
  hitokoto:
    "山科にある天台宗の門跡寺院。見る角度で動いて見える「動く襖絵」と、樹齢150年をこえるしだれ桜で知られる。",
  data: [
    ["宗派", "天台宗。京都五ケ室門跡の1つ"],
    ["はじまり", "703年（大宝3年）、行基が開いた出雲寺がルーツ"],
    ["いまの場所", "1665年（寛文5年）、公海大僧正が山科に復興"],
    ["本尊", "毘沙門天（京の七福神の1つ）"],
    ["桜", "樹齢150年をこえるしだれ桜など約80本"],
    ["場所", "京都市山科区"],
  ],
  image: {
    src: "/media/kyoto/bishamondo.jpg",
    width: 1280,
    height: 961,
    alt: "毘沙門堂の本堂。朱塗りの柱と大きな瓦屋根",
    credit: {
      via: "Wikimedia Commons",
      author: "Shigeru-a24",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source: "https://commons.wikimedia.org/wiki/File:Bishamondō_Hondo.JPG",
    },
  },
  official: {
    label: "毘沙門堂 公式サイト（拝観の案内はこちら）",
    url: "https://www.bishamon.or.jp/",
  },
  points: [
    {
      title: "動く襖絵",
      body: "宸殿の襖絵は、狩野探幽の養子・狩野益信の作品です。ふつうの遠近法とは逆の「逆遠近法」を使い、見る角度によって絵が動いているように見えます。部屋の中を歩きながら確かめてみましょう。",
      kata: ["sakuhin"],
    },
    {
      title: "日光東照宮の様式",
      body: "本尊の毘沙門天をまつる本殿は1666年の建物で、徳川家の寄進により、日光東照宮の建築様式が取り入れられています。霊殿の天井には「八方睨みの龍」が描かれています。",
      kata: ["tatemono"],
    },
    {
      title: "春の桜と秋の坂道",
      body: "宸殿の前には樹齢150年をこえるしだれ桜があり、境内には約80本の桜が咲きます。秋には、勅使門へ続く坂道が紅葉で染まります。江戸時代はじめの池の庭「晩翠園」もあります。",
      kata: ["niwa"],
      image: {
        src: "/media/kyoto/bishamondo-p2.jpg",
        width: 1280,
        height: 853,
        alt: "池のまわりに、丸くかりこんだ赤い木と紅葉がならぶ庭",
        caption: "秋の池の庭",
        credit: {
          via: "Wikimedia Commons",
          author: "Suicasmo",
          license: "CC BY-SA 4.0",
          licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
          source:
            "https://commons.wikimedia.org/wiki/File:Bishamond%C5%8D_20161113-2.jpg",
        },
      },
    },
  ],
  stories: [
    {
      title: "出雲路から山科へ",
      body: "毘沙門堂は、かつて上京区の出雲路にありましたが、応仁の乱で途絶えました。1665年に公海大僧正がいまの山科の地に復興し、後西天皇の皇子が入って門跡寺院になりました。",
    },
    {
      title: "応挙の鯉",
      body: "寺には、円山応挙が描いた鯉の絵も伝わります。",
    },
  ],
  values: [
    { key: "古さ", score: 5, why: "703年の出雲寺がルーツ" },
    { key: "文化財", score: 3, why: "狩野益信の襖絵、応挙の鯉の絵など" },
    {
      key: "歴史の舞台",
      score: 4,
      why: "応仁の乱で途絶え、徳川家の寄進で復興",
    },
    { key: "技", score: 5, why: "逆遠近法の「動く襖絵」" },
    { key: "影響", score: 3, why: "天台宗の門跡寺院。京の七福神の1つ" },
  ],
  compare: [
    {
      id: "myoshinji",
      text: "妙心寺の法堂にも、毘沙門堂の霊殿にも「八方睨みの龍」がいます。2つの龍を比べましょう。",
    },
    {
      id: "sanzenin",
      text: "三千院と毘沙門堂は、どちらも皇族が住職をつとめた天台宗の門跡寺院。御所とつながる寺のつくりを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "宸殿の襖絵を、歩きながら見よう。どう見える？",
      choices: [
        "絵が動いているように見える",
        "色が変わって見える",
        "絵が消えて見える",
        "絵が二重に見える",
      ],
      answer: 0,
      reveal:
        "絵が動いているように見える。「逆遠近法」という描き方で、狩野益信の作品です。",
    },
    {
      id: "m2",
      kind: "find",
      task: "霊殿の天井を見上げよう。えがかれている動物は？",
      choices: ["龍", "虎", "鶴", "鯉"],
      answer: 0,
      reveal: "龍。「八方睨みの龍」とよばれます。",
    },
    {
      id: "m3",
      kind: "read",
      task: "案内を読もう。本殿は、どこの建物の様式を取り入れている？",
      choices: ["金閣", "日光東照宮", "伊勢神宮", "清水寺"],
      answer: 1,
      reveal: "日光東照宮。1666年の建物で、徳川家の寄進によるものです。",
    },
  ],
  quiz: [
    {
      q: "宸殿の襖絵が「動いて見える」のは、どんな描き方をしているからですか。",
      a: "逆遠近法",
      why: "狩野益信の作品。見る角度で絵が動いて見える。",
    },
    {
      q: "本殿の建築様式は、どこの建物の様式を取り入れていますか。",
      a: "日光東照宮",
      why: "徳川家の寄進で建てられた。",
    },
    {
      q: "1665年に毘沙門堂をいまの山科に復興した僧はだれですか。",
      a: "公海大僧正",
      why: "かつては上京区の出雲路にあった。",
    },
  ],
  sources: [
    {
      label: "GOOD LUCK TRIP「毘沙門堂門跡」（監修：毘沙門堂門跡）",
      url: "https://www.gltjp.com/ja/directory/item/15404/",
    },
    {
      label: "るるぶ&more.「毘沙門堂門跡」",
      url: "https://rurubu.jp/andmore/spot/80027350",
    },
    {
      label: "京都観光Navi（京都市観光協会）桜情報「毘沙門堂」",
      url: "https://ja.kyoto.travel/flower/sakura/single.php?flower_id=1129",
    },
  ],
  checkedAt: "2026-12-03",
};
