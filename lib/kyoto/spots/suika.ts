import type { KyotoSpot } from "../types";

// 水火天満宮（京都市上京区堀川通上御霊前上る扇町722-10）。水難・火難よけの天満宮。
// 事実は、京都観光Navi「水火天満宮」、上京区役所「上京区の史蹟百選／水火天満宮」、
// 京都市「京都を彩る建物や庭園」、るるぶ&more（紹介文の部分だけ）で確かめた（2026-12-06）。クチコミは使わない。
// 今の場所に移った年は、京都観光Navi・京都を彩る建物や庭園が1950年（昭和25年）、上京区の史蹟百選が1952年（昭和27年）で合わないので、出典名をつけて書く。
// たたり・雷の災いのことは書かない。料金・時間は書かない。

const CREDIT = {
  via: "Wikimedia Commons",
  author: "Brakeet",
  license: "CC0",
  licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
};

export const SUIKA: KyotoSpot = {
  id: "suika",
  kind: "jinja",
  name: "水火天満宮",
  reading: "すいかてんまんぐう",
  hitokoto:
    "上京区の堀川通ぞいにある天満宮。923年、醍醐天皇の願いで、菅原道真をまつったと伝わる。水の災い・火の災いをよける神として知られる。",
  data: [
    ["始まり", "923年（延長元年）、醍醐天皇の願いで建てられたと伝わる"],
    ["まつる神", "菅原道真"],
    ["場所", "京都市上京区堀川通上御霊前上る扇町722-10"],
  ],
  image: {
    src: "/media/kyoto/suika.jpg",
    width: 1280,
    height: 960,
    alt: "ちょうちんが下がる、木々にかこまれた社殿",
    credit: {
      ...CREDIT,
      source:
        "https://commons.wikimedia.org/wiki/File:Suika_Tenman-g%C5%AB_003.jpg",
    },
  },
  official: {
    label: "京都観光Navi「水火天満宮」",
    url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=632",
  },
  tour: [
    {
      src: "/media/kyoto/suika-t1.jpg",
      width: 1280,
      height: 960,
      alt: "石の鳥居と、左右の石灯籠、赤いのぼり",
      caption: "入口の鳥居",
      credit: {
        ...CREDIT,
        source:
          "https://commons.wikimedia.org/wiki/File:Suika_Tenman-g%C5%AB_001.jpg",
      },
    },
    {
      src: "/media/kyoto/suika-t2.jpg",
      width: 1280,
      height: 960,
      alt: "石の柵にかこまれた、積み上げた石の上の岩と、「登天石」と彫られた石の柱",
      caption: "登天石",
      credit: {
        ...CREDIT,
        source:
          "https://commons.wikimedia.org/wiki/File:Suika_Tenman-g%C5%AB_004.jpg",
      },
    },
    {
      src: "/media/kyoto/suika-t3.jpg",
      width: 1280,
      height: 960,
      alt: "瓦屋根の下にある、石の手水鉢",
      caption: "手水舎",
      credit: {
        ...CREDIT,
        source:
          "https://commons.wikimedia.org/wiki/File:Suika_Tenman-g%C5%AB_006.jpg",
      },
    },
  ],
  points: [
    {
      title: "水と火の災いをよける",
      body: "京都観光Naviと上京区の史蹟百選によると、水難・火難よけの神として知られています。京都を彩る建物や庭園の案内では、都の水害と火事をしずめるために建てられたとされています。",
      kata: ["kurashi"],
    },
    {
      title: "登天石",
      body: "上京区の史蹟百選によると、尊意というお坊さんが宮中へ向かうとき、鴨川の水が急にふえて渡れませんでした。いのると水が二つに分かれ、まんなかの岩の上から道真の神霊が天にのぼったと伝わります。その岩を「登天石」とよび、今ある石はその一部と伝えられています。",
      kata: ["ricchi"],
    },
    {
      title: "出世石",
      body: "京都観光Naviによると、登天石の横には「出世石」という石があり、願いがかない、世に出る石として信仰されています。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "堀川通が広がって今の場所へ",
      body: "堀川通を広げる工事のとき、今の場所に移りました。京都観光Naviと京都を彩る建物や庭園では1950年（昭和25年）、上京区の史蹟百選では1952年（昭和27年）とされています。",
    },
    {
      title: "江戸時代の交通標識",
      body: "上京区の史蹟百選によると、「是より洛中荷馬口付のもの乗へからす」と彫られた石標もあります。ここから先の都の中では、荷物を運ぶ馬に乗らず、口を取って引いて歩きなさい、という意味です。",
    },
    {
      title: "京都を彩る建物や庭園",
      body: "京都市の「京都を彩る建物や庭園」に選ばれています。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "923年の始まりと伝わる" },
    { key: "文化財", score: 2, why: "京都を彩る建物や庭園に選定" },
    { key: "歴史の舞台", score: 3, why: "登天石の言い伝え" },
    { key: "技", score: 2, why: "江戸時代の石標" },
    { key: "影響", score: 3, why: "水難・火難よけの信仰" },
  ],
  compare: [
    {
      id: "kitanotenmangu",
      text: "北野天満宮も、菅原道真をまつる神社です。2つの天満宮をくらべてみましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "「登天石」は、何にかこまれている？",
      choices: ["石の柵", "金網", "竹垣", "池"],
      answer: 0,
      reveal: "石の柱と柵にかこまれています。",
    },
    {
      id: "m2",
      kind: "read",
      task: "水火天満宮は、何の災いをよける神として知られる？",
      choices: ["水と火", "風と雪", "病気", "地震"],
      answer: 0,
      reveal: "水難・火難です（京都観光Navi・上京区の史蹟百選）。",
    },
    {
      id: "m3",
      kind: "read",
      task: "水火天満宮が移ったのは、何の工事のとき？",
      choices: ["堀川通を広げる工事", "鉄道の工事", "御所の工事", "川の工事"],
      answer: 0,
      reveal: "堀川通を広げる工事です（京都観光Navi・上京区の史蹟百選）。",
    },
  ],
  quiz: [
    {
      q: "水火天満宮が建てられたのは何年と伝わりますか。",
      a: "923年（延長元年）",
      why: "京都観光Navi、上京区の史蹟百選、京都を彩る建物や庭園による。",
    },
    {
      q: "水火天満宮を建てるよう願った天皇はだれですか。",
      a: "醍醐天皇",
      why: "京都観光Navi、京都を彩る建物や庭園による。",
    },
    {
      q: "登天石の横にある、願いがかなうとされる石の名前は何ですか。",
      a: "出世石",
      why: "京都観光Naviによる。",
    },
  ],
  sources: [
    {
      label: "京都観光Navi「水火天満宮」",
      url: "https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=632",
    },
    {
      label: "上京区役所「上京区の史蹟百選／水火天満宮」",
      url: "https://www.city.kyoto.lg.jp/kamigyo/page/0000012486.html",
    },
    {
      label: "京都市「京都を彩る建物や庭園　水火天満宮」",
      url: "https://kyoto-irodoru.city.kyoto.lg.jp/mobile/kamigyo/suika-tenmangu.html",
    },
    {
      label: "るるぶ&more「水火天満宮」",
      url: "https://rurubu.jp/andmore/spot/80026091",
    },
  ],
  checkedAt: "2026-12-06",
};
