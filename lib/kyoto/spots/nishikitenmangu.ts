import type { KyotoSpot } from "../types";

// 錦天満宮（京都市中京区新京極通四条上ル中之町）。世界遺産「古都京都の文化財」の17か所には入っていない。
// 事実は、錦天満宮 公式サイト（「歴史」「境内」）とニッポン旅マガジン（錦天満宮・錦の水・菅原院天満宮神社）で確かめた（2026-12-05）。
// 菅原院は、公式「是善の旧邸」、旅マガジン「道真の邸宅」で言い方がちがうので、公式の言い方で書く。
// 錦の水は「湧き出る」（くみ上げる、とは書かない）。水温17.8度・阪急の工事で枯れた話は旅マガジンなので出典名をつける。
// 鳥居がとなりの建物にくいこむ話は旅マガジンだけなので、出典名をつけて書く。「京都人の密かな愉しみ」番外編のロケ地一覧からリンクする。

export const NISHIKITENMANGU: KyotoSpot = {
  id: "nishikitenmangu",
  kind: "jinja",
  name: "錦天満宮",
  reading: "にしきてんまんぐう",
  hitokoto:
    "錦市場の東のはし、新京極通のまん中にある、繁華街ただひとつの鎮守社。菅原道真をまつり、境内には京の名水「錦の水」がわき出る。",
  data: [
    ["まつる神", "菅原道真"],
    ["始まり", "1003年（長保5年）、歓喜寺の鎮守社として"],
    ["いまの場所へ", "1587年（天正15年）、豊臣秀吉の都市計画で"],
    ["錦の水", "地下およそ35mからわく京の名水"],
    ["場所", "京都市中京区中之町（新京極通四条上ル。錦市場の東のはし）"],
  ],
  image: {
    src: "/media/kyoto/nishikitenmangu.jpg",
    width: 1280,
    height: 960,
    alt: "金のかざりと、ちょうちんがならぶ拝殿",
    credit: {
      via: "Wikimedia Commons",
      author: "Naokijp",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Nishiki_Tenman-gu,_Worship_hall_01.jpg",
    },
  },
  official: {
    label: "錦天満宮 公式サイト",
    url: "https://nishikitenmangu.or.jp/",
  },
  tour: [
    {
      src: "/media/kyoto/nishikitenmangu-t1.jpg",
      width: 1280,
      height: 960,
      alt: "木々の中の小さな社。両わきにちょうちん",
      caption: "境内の塩竈神社",
      credit: {
        via: "Wikimedia Commons",
        author: "Naokijp",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Nishiki_Tenman-gu,_Auxiliary_Shiogama_Shrine_01.jpg",
      },
    },
    {
      src: "/media/kyoto/nishikitenmangu-t2.jpg",
      width: 1280,
      height: 853,
      alt: "朱色の鳥居に、しめなわと白い紙垂、赤いちょうちん",
      caption: "境内の小さな社の鳥居",
      credit: {
        via: "Wikimedia Commons",
        author: "Hyppolyte de Saint-Rambert",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source:
          "https://commons.wikimedia.org/wiki/File:Nishiki_Tenmang%C5%AB_sanctuaire.jpg",
      },
    },
  ],
  points: [
    {
      title: "京の名水「錦の水」",
      body: "境内の地下三十数mから、京の名水の1つ「錦の水」がわき出ています。朝早くから、お参りとあわせて水をくみに来る人がたくさんいます。旅マガジンによると、水温は1年中17.8度。一度は鉄道の工事でかれましたが、錦市場の人たちが井戸をほって、ふたたびわき出るようになりました。",
      kata: ["kurashi", "ricchi"],
    },
    {
      title: "建物にくいこむ鳥居",
      body: "旅マガジンによると、大きな鳥居「一の大鳥居」は、両はしがとなりの建物にくいこんでいます。せまい町なかに立つ神社ならではの姿です。",
      kata: ["ricchi", "tatemono"],
    },
    {
      title: "繁華街の鎮守社",
      body: "公式サイトは、錦天満宮を、京の台所・錦市場を真正面にして新京極通のまん中にある、繁華街ただひとつの鎮守社と紹介しています。学問と商売繁盛のご利益があるとされます。",
      kata: ["kurashi"],
    },
  ],
  stories: [
    {
      title: "菅原家の屋敷から",
      body: "公式サイトによると、始まりは、菅原道真の父・菅原是善の屋敷「菅原院」です。菅原院は道真が亡くなったあと歓喜寺となり、1003年に源融ゆかりの六条河原院に移って、天神（道真）をまつりました。",
    },
    {
      title: "錦小路へ",
      body: "1587年、豊臣秀吉の都市計画で寺が錦小路の金蓮寺の敷地に移ると、天満宮もいっしょに移り、それから「錦天満宮」とよばれるようになりました。",
    },
  ],
  values: [
    { key: "古さ", score: 4, why: "1003年に始まった" },
    { key: "文化財", score: 2, why: "指定文化財は資料で確かめられなかった" },
    { key: "歴史の舞台", score: 4, why: "菅原家の屋敷と、秀吉の都市計画" },
    { key: "技", score: 3, why: "地下からわく名水と、建物にくいこむ鳥居" },
    { key: "影響", score: 4, why: "錦市場と新京極をまもる鎮守社" },
  ],
  compare: [
    {
      id: "kitanotenmangu",
      text: "北野天満宮も菅原道真をまつります。まちなかの小さな天満宮と、大きな天満宮を比べましょう。",
    },
    {
      id: "nashinoki",
      text: "梨木神社の「染井の水」も京の名水です。2つの名水と、水をくみに来る人のようすを比べましょう。",
    },
  ],
  missions: [
    {
      id: "m1",
      kind: "find",
      task: "境内の名水を見つけよう。何という水？",
      choices: ["錦の水", "染井の水", "御霊水", "天之真名井"],
      answer: 0,
      reveal: "錦の水。地下三十数mからわき出ています。",
    },
    {
      id: "m2",
      kind: "find",
      task: "大きな鳥居「一の大鳥居」を見よう。両はしはどうなっている？",
      choices: [
        "となりの建物にくいこんでいる",
        "地面にうまっている",
        "木にささえられている",
        "とちゅうで切れている",
      ],
      answer: 0,
      reveal: "となりの建物にくいこんでいる。せまい町なかならではの姿です。",
    },
    {
      id: "m3",
      kind: "read",
      task: "この神社がまつる人はだれ？",
      choices: ["菅原道真", "源融", "豊臣秀吉", "藤原道長"],
      answer: 0,
      reveal: "菅原道真。学問と商売繁盛のご利益があるとされます。",
    },
  ],
  quiz: [
    {
      q: "錦天満宮の境内からわく名水は何ですか。",
      a: "錦の水",
      why: "京の名水の1つ。地下三十数mからわく。",
    },
    {
      q: "錦天満宮は、どの市場の東のはしにありますか。",
      a: "錦市場",
      why: "新京極通とまじわるところにある。",
    },
    {
      q: "錦天満宮が、いまの場所に移ったのは、だれの都市計画ですか。",
      a: "豊臣秀吉",
      why: "1587年。それから「錦天満宮」とよばれた。",
    },
  ],
  sources: [
    {
      label: "錦天満宮 公式サイト「歴史」",
      url: "https://nishikitenmangu.or.jp/about/",
    },
    {
      label: "錦天満宮 公式サイト「境内」",
      url: "https://nishikitenmangu.or.jp/grounds/",
    },
    {
      label: "ニッポン旅マガジン「錦天満宮」",
      url: "https://tabi-mag.jp/ky0074/",
    },
    {
      label: "ニッポン旅マガジン「錦の水」",
      url: "https://tabi-mag.jp/ky0448/",
    },
  ],
  checkedAt: "2026-12-05",
};
